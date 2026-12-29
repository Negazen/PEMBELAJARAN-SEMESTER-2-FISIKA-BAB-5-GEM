import { useMemo, useState } from 'react';
import { ArrowLeft, Pause, Play, RotateCcw } from 'lucide-react';
import { WaveCanvas } from './WaveCanvas';

const C_LIGHT = 3e8;
const EPS_0 = 8.85e-12;
const MU_0 = 4 * Math.PI * 1e-7;

interface SpectrumBand {
  id: string;
  name: string;
  minLogF: number;
  maxLogF: number;
  centerLogF: number;
  color: string;
  source: string;
  uses: string;
  note: string;
}

const SPECTRUM_BANDS: SpectrumBand[] = [
  {
    id: 'radio',
    name: 'Gelombang Radio',
    minLogF: 5,
    maxLogF: 9,
    centerLogF: 8.0,
    color: '#38bdf8',
    source: 'Osilasi arus AC pada antena pemancar',
    uses: 'Radio FM (88–108 MHz), televisi, dan teleskop radio (Grote Reber, 1957)',
    note: 'Mampu menembus awan gas, debu, dan nebula antariksa.',
  },
  {
    id: 'micro',
    name: 'Gelombang Mikro',
    minLogF: 9,
    maxLogF: 11.5,
    centerLogF: 10.2,
    color: '#34d399',
    source: 'Tabung elektron khusus (magnetron / klystron)',
    uses: 'Telepon seluler (450–1800 MHz), radar pesawat, oven microwave, terapi tumor',
    note: 'Persamaan radar: s = ½ · v · t karena sinyal menempuh pulang-pergi.',
  },
  {
    id: 'ir',
    name: 'Inframerah (IR)',
    minLogF: 11.5,
    maxLogF: 14.2,
    centerLogF: 13.6,
    color: '#f97316',
    source: 'Vibrasi dan rotasi molekul benda bersuhu > 0 K',
    uses: 'Remote control, termometer tembak (thermopile), kamera termal',
    note: 'Ditemukan William Herschel (1800); berperan dalam efek rumah kaca.',
  },
  {
    id: 'visible',
    name: 'Cahaya Tampak',
    minLogF: 14.2,
    maxLogF: 14.88,
    centerLogF: 14.75,
    color: '#22c55e',
    source: 'Benda pijar panas seperti Matahari dan filamen lampu',
    uses: 'Penglihatan manusia, laser lasik mata, kecantikan, penghancur batu ginjal',
    note: 'Panjang gelombang ~400 nm (ungu) hingga ~750 nm (merah).',
  },
  {
    id: 'uv',
    name: 'Sinar Ultraviolet (UV)',
    minLogF: 14.88,
    maxLogF: 16.5,
    centerLogF: 15.2,
    color: '#818cf8',
    source: 'Matahari (~10% spektrum), lampu uap merkuri, lampu fluoresen',
    uses: 'UV-A (320–400 nm) vitamin D, sterilisasi alat medis & air minum, pendeteksi api',
    note: 'UV-B (280–320 nm) berlebih dapat merusak sel kulit dan menyebabkan katarak.',
  },
  {
    id: 'xray',
    name: 'Sinar X',
    minLogF: 16.5,
    maxLogF: 18.7,
    centerLogF: 17.5,
    color: '#a78bfa',
    source: 'Perlambatan elektron berkecepatan tinggi di tabung ruang hampa',
    uses: 'Pencitraan jaringan tubuh (rontgen tulang), pemeriksaan keamanan',
    note: 'Semakin padat jaringan (tulang), semakin besar intensitas sinar X yang diserap.',
  },
  {
    id: 'gamma',
    name: 'Sinar Gamma (γ)',
    minLogF: 18.7,
    maxLogF: 20,
    centerLogF: 19.4,
    color: '#f43f5e',
    source: 'Peluruhan inti zat radioaktif dan radiasi kosmik',
    uses: 'Membunuh sel kanker (radioterapi), sterilisasi alat bedah, bedah saraf',
    note: 'Frekuensi dan energi tertinggi; termasuk radiasi pengion (ionizing radiation).',
  },
];

const MEDIUMS = [
  { id: 'vacuum', label: 'Vakum / Udara', n: 1.0 },
  { id: 'water', label: 'Air (n = 1,33)', n: 1.33 },
  { id: 'glass', label: 'Kaca (n = 1,50)', n: 1.5 },
] as const;

type MediumId = (typeof MEDIUMS)[number]['id'];

function visibleWavelengthColor(lambdaNm: number): string {
  if (lambdaNm < 440) return '#8b5cf6';
  if (lambdaNm < 490) return '#3b82f6';
  if (lambdaNm < 560) return '#22c55e';
  if (lambdaNm < 590) return '#eab308';
  if (lambdaNm < 630) return '#f97316';
  return '#ef4444';
}

function formatSci(val: number, digits = 2): string {
  if (!Number.isFinite(val) || val === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(val)));
  const mant = val / Math.pow(10, exp);
  const mantStr = mant.toFixed(digits).replace('.', ',');
  if (exp === 0) return mantStr;
  return `${mantStr} × 10^${exp}`;
}

function formatWavelength(lambdaM: number): string {
  if (lambdaM >= 1) return `${lambdaM.toFixed(2).replace('.', ',')} m`;
  if (lambdaM >= 1e-3) return `${(lambdaM * 1e3).toFixed(2).replace('.', ',')} mm`;
  if (lambdaM >= 1e-6) return `${(lambdaM * 1e6).toFixed(2).replace('.', ',')} μm`;
  if (lambdaM >= 1e-9) return `${(lambdaM * 1e9).toFixed(1).replace('.', ',')} nm`;
  if (lambdaM >= 1e-12) return `${(lambdaM * 1e12).toFixed(2).replace('.', ',')} pm`;
  return `${formatSci(lambdaM)} m`;
}

interface SpectrumLabProps {
  initialLogFreq?: number;
  initialMedium?: MediumId;
  onBackToBoard?: () => void;
  backLabel?: string;
}

export function SpectrumLab({
  initialLogFreq = 14.7,
  initialMedium = 'vacuum',
  onBackToBoard,
  backLabel = 'Kembali ke Meja Kartu',
}: SpectrumLabProps) {
  const [logFreq, setLogFreq] = useState(initialLogFreq);
  const [e0, setE0] = useState(1008); // Solar constant default E0 from p. 105!
  const [mediumId, setMediumId] = useState<MediumId>(initialMedium);
  const [playing, setPlaying] = useState(true);

  const medium = MEDIUMS.find((m) => m.id === mediumId) ?? MEDIUMS[0];

  const physics = useMemo(() => {
    const freq = Math.pow(10, logFreq);
    const v = C_LIGHT / medium.n;
    const lambdaVacuum = C_LIGHT / freq;
    const lambdaMedium = v / freq;
    const b0 = e0 / C_LIGHT;
    const uAvg = 0.5 * EPS_0 * e0 * e0;
    const sAvg = 0.5 * C_LIGHT * EPS_0 * e0 * e0;
    const band =
      SPECTRUM_BANDS.find((b) => logFreq >= b.minLogF && logFreq <= b.maxLogF) ??
      SPECTRUM_BANDS[0];
    const waveColor =
      band.id === 'visible' ? visibleWavelengthColor(lambdaVacuum * 1e9) : band.color;

    return {
      freq,
      v,
      lambdaVacuum,
      lambdaMedium,
      b0,
      uAvg,
      sAvg,
      band,
      waveColor,
      eEf: e0 / Math.SQRT2,
      bEf: b0 / Math.SQRT2,
      mu0: MU_0,
    };
  }, [logFreq, e0, medium.n]);

  const handleReset = () => {
    setLogFreq(14.7);
    setE0(1008);
    setMediumId('vacuum');
    setPlaying(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          {onBackToBoard && (
            <button
              type="button"
              onClick={onBackToBoard}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {backLabel}
            </button>
          )}
          <h1
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Lab Gelombang & Spektrum Elektromagnetik
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-1 max-w-2xl">
            Peragakan hubungan frekuensi, panjang gelombang, medium rambat, serta energi gelombang di depan kelas secara langsung.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {playing ? 'Jeda Animasi' : 'Putar Animasi'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Interactive Stage (7 cols) */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-medium text-slate-500">
                Pita spektrum aktif · Persamaan (5-1) & (5-2)
              </p>
              <h2 className="text-lg font-bold text-slate-900">{physics.band.name}</h2>
            </div>
            <div className="text-right font-mono text-xs text-slate-600 tabular-nums">
              Medium: <strong className="text-slate-900">{medium.label}</strong>
            </div>
          </div>

          <WaveCanvas
            logFreq={logFreq}
            e0={e0}
            refractiveIndex={medium.n}
            waveColor={physics.waveColor}
            playing={playing}
          />

          {/* Interactive 7-Band Spectrum Selector Bar */}
          <div>
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>← λ panjang · f rendah</span>
              <span className="font-medium text-slate-700">Klik pita untuk melompat cepat</span>
              <span>λ pendek · f tinggi →</span>
            </div>
            <div className="grid grid-cols-7 gap-1">
              {SPECTRUM_BANDS.map((band) => {
                const active = physics.band.id === band.id;
                return (
                  <button
                    key={band.id}
                    type="button"
                    onClick={() => setLogFreq(band.centerLogF)}
                    className={`px-1 py-2.5 rounded-lg text-[11px] sm:text-xs font-semibold transition-all cursor-pointer border text-center leading-tight ${
                      active
                        ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span
                      className="block h-1.5 w-full rounded-sm mb-1.5"
                      style={{ backgroundColor: band.color }}
                    />
                    <span className="block truncate">
                      {band.name
                        .replace('Gelombang ', '')
                        .replace('Sinar ', '')
                        .replace(' (IR)', '')
                        .replace(' (UV)', '')
                        .replace(' (γ)', '')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Band Textbook Knowledge Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-200 text-sm">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Sumber Penghasil</p>
              <p className="text-slate-800 leading-relaxed">{physics.band.source}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Pemanfaatan Sehari-hari</p>
              <p className="text-slate-800 leading-relaxed">{physics.band.uses}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Catatan Fisika</p>
              <p className="text-slate-800 leading-relaxed">{physics.band.note}</p>
            </div>
          </div>
        </div>

        {/* Right Control & Live Readout Deck (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-6 shadow-sm">
          <div className="space-y-5">
            <h3 className="text-base font-bold text-slate-900">Kontrol Parameter</h3>

            {/* Frequency Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="freq-slider" className="text-sm font-medium text-slate-700">
                  Frekuensi (f)
                </label>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {formatSci(physics.freq, 2)} Hz
                </span>
              </div>
              <input
                id="freq-slider"
                type="range"
                min={5}
                max={20}
                step={0.05}
                value={logFreq}
                onChange={(e) => setLogFreq(parseFloat(e.target.value))}
                className="w-full lab-slider"
              />
              <div className="flex justify-between text-[11px] font-mono text-slate-500">
                <span>10⁵ Hz</span>
                <span>10¹⁴ Hz</span>
                <span>10²⁰ Hz</span>
              </div>
            </div>

            {/* E0 Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="e0-slider" className="text-sm font-medium text-slate-700">
                  Medan Listrik Puncak (E₀)
                </label>
                <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                  {e0} N/C
                </span>
              </div>
              <input
                id="e0-slider"
                type="range"
                min={100}
                max={2000}
                step={10}
                value={e0}
                onChange={(e) => setE0(parseInt(e.target.value, 10))}
                className="w-full lab-slider"
              />
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>100 N/C</span>
                <span>Matahari ≈ 1008 N/C</span>
                <span>2000 N/C</span>
              </div>
            </div>

            {/* Medium Selector */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-slate-700">Medium Perambatan</p>
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
                {MEDIUMS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMediumId(m.id)}
                    className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap truncate ${
                      mediumId === m.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {m.label.split(' ')[0]}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Saat masuk ke air atau kaca, <strong>laju (v)</strong> dan <strong>panjang gelombang (λ)</strong> mengecil, sedangkan <strong>frekuensi (f)</strong> tetap.
              </p>
            </div>
          </div>

          {/* Calculated Readout Grid */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <h4 className="text-xs font-semibold text-slate-500">Hasil Perhitungan Langsung</h4>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm tabular-nums">
              <div>
                <dt className="text-xs text-slate-500">Panjang Gelombang (λ)</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {formatWavelength(physics.lambdaMedium)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Laju Rambat (v)</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {formatSci(physics.v, 2)} m/s
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Medan Magnet (B₀)</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {formatSci(physics.b0, 2)} T
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Rapat Energi (ū)</dt>
                <dd className="font-mono font-semibold text-slate-900">
                  {formatSci(physics.uAvg, 2)} J/m³
                </dd>
              </div>
              <div className="col-span-2 pt-2 border-t border-slate-100 flex items-baseline justify-between">
                <dt className="text-xs text-slate-500">Intensitas Rata-rata (S̄ = ½cε₀E₀²)</dt>
                <dd className="font-mono text-base font-bold text-slate-900">
                  {physics.sAvg >= 100
                    ? `${Math.round(physics.sAvg).toLocaleString('id-ID')} W/m²`
                    : `${physics.sAvg.toFixed(1).replace('.', ',')} W/m²`}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
