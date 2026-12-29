import { useEffect, useState } from 'react';
import { ArrowRight, Check, FlaskConical, Users } from 'lucide-react';

interface IntiEksperimenViewProps {
  onOpenLab: (logFreq?: number, medium?: 'vacuum' | 'water' | 'glass') => void;
  onGoToIcebreaking: () => void;
}

interface GroupNotes {
  exp1: string;
  exp2: string;
  exp3: string;
  conclusion: string;
  completed: Record<string, boolean>;
}

const STORAGE_KEY = 'spektra_duel_inti_lab_notes_v1';

const GROUP_IDS = ['kelompok-1', 'kelompok-2', 'kelompok-3', 'kelompok-4'] as const;
const GROUP_LABELS: Record<(typeof GROUP_IDS)[number], string> = {
  'kelompok-1': 'Kelompok 1',
  'kelompok-2': 'Kelompok 2',
  'kelompok-3': 'Kelompok 3',
  'kelompok-4': 'Kelompok 4',
};

const EMPTY_NOTE: GroupNotes = {
  exp1: '',
  exp2: '',
  exp3: '',
  conclusion: '',
  completed: {},
};

const VARIABLES = [
  {
    symbol: 'f',
    name: 'Frekuensi (Hz)',
    role: 'Variabel bebas — jumlah getaran tiap detik. Geser untuk berpindah dari gelombang radio hingga sinar gamma.',
  },
  {
    symbol: 'E₀',
    name: 'Medan Listrik Puncak (N/C)',
    role: 'Variabel bebas — kekuatan osilasi gelombang. Makin besar E₀, makin besar energi yang dibawa.',
  },
  {
    symbol: 'n',
    name: 'Medium (Vakum / Air / Kaca)',
    role: 'Variabel bebas — tempat merambatnya gelombang (udara/vakum n = 1,00; air n = 1,33; kaca n = 1,50).',
  },
  {
    symbol: 'λ, v, S̄',
    name: 'Hasil Pengamatan',
    role: 'Variabel terikat — panjang gelombang (λ), laju rambat (v), medan magnet (B₀), dan intensitas (S̄).',
  },
];

const EXPERIMENTS = [
  {
    id: 'exp1',
    num: 1,
    title: 'Ubah Frekuensi: Radio → Cahaya → Gamma',
    instruction:
      'Buka Lab Gelombang lalu klik beberapa pita spektrum dari kiri (Radio) ke kanan (Gamma). Bandingkan panjang gelombang (λ) dan bentuk gelombangnya.',
    question: 'Apa yang terjadi pada panjang gelombang (λ) saat frekuensi (f) dinaikkan?',
    placeholder: 'Tuliskan pengamatan kelompok tentang hubungan f dan λ...',
    labLogFreq: 8.0,
    labMedium: 'vacuum' as const,
    btnLabel: 'Buka Eksperimen 1 di Lab',
  },
  {
    id: 'exp2',
    num: 2,
    title: 'Bandingkan Medium: Vakum, Air, & Kaca',
    instruction:
      'Biarkan slider frekuensi tetap (misalnya di cahaya tampak), lalu ganti pilihan Medium dari Vakum → Air → Kaca. Amati angka v, λ, dan f.',
    question: 'Besaran mana yang mengecil, dan besaran mana yang nilainya TETAP?',
    placeholder: 'Tuliskan apa yang berubah dan apa yang tetap saat medium diganti...',
    labLogFreq: 14.7,
    labMedium: 'water' as const,
    btnLabel: 'Buka Eksperimen 2 di Lab',
  },
  {
    id: 'exp3',
    num: 3,
    title: 'Ubah Kuat Medan Listrik (E₀)',
    instruction:
      'Geser slider Medan Listrik Puncak (E₀) dari 500 N/C menjadi 1000 N/C (2× lipat). Perhatikan perubahan pada B₀, rapat energi (ū), dan intensitas (S̄).',
    question: 'Jika E₀ digandakan 2×, kira-kira berapa kali lipat kenaikan energi dan intensitasnya?',
    placeholder: 'Tuliskan perubahan B₀, ū, dan S̄ yang diamati kelompok...',
    labLogFreq: 14.7,
    labMedium: 'vacuum' as const,
    btnLabel: 'Buka Eksperimen 3 di Lab',
  },
];

function loadAllNotes(): Record<string, GroupNotes> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function IntiEksperimenView({ onOpenLab, onGoToIcebreaking }: IntiEksperimenViewProps) {
  const [activeGroup, setActiveGroup] = useState<(typeof GROUP_IDS)[number]>('kelompok-1');
  const [allNotes, setAllNotes] = useState<Record<string, GroupNotes>>(() => loadAllNotes());

  const currentNote: GroupNotes = allNotes[activeGroup] ?? EMPTY_NOTE;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(allNotes));
    } catch {
      // ignore quota errors
    }
  }, [allNotes]);

  const updateField = (field: 'exp1' | 'exp2' | 'exp3' | 'conclusion', value: string) => {
    setAllNotes((prev) => ({
      ...prev,
      [activeGroup]: {
        ...(prev[activeGroup] ?? EMPTY_NOTE),
        [field]: value,
      },
    }));
  };

  const toggleDone = (expId: string) => {
    setAllNotes((prev) => {
      const existing = prev[activeGroup] ?? EMPTY_NOTE;
      return {
        ...prev,
        [activeGroup]: {
          ...existing,
          completed: {
            ...existing.completed,
            [expId]: !existing.completed[expId],
          },
        },
      };
    });
  };

  const doneCount = EXPERIMENTS.filter((e) => currentNote.completed[e.id]).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9 space-y-8">
      {/* Stage Breadcrumb */}
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-500">
        <span>1. Pendahuluan</span>
        <span aria-hidden="true">→</span>
        <span className="font-semibold text-slate-900">2. Inti (Eksperimen Kelompok)</span>
        <span aria-hidden="true">→</span>
        <span>3. Icebreaking</span>
        <span aria-hidden="true">→</span>
        <span>4. Turnamen Kartu</span>
        <span aria-hidden="true">→</span>
        <span>5. Penutupan</span>
      </div>

      {/* Hero Header */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-sky-700">
              Kegiatan Inti · Penyelidikan Mandiri Kelompok
            </p>
            <h1
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Eksperimen Variabel di Lab Gelombang
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Sebelum turnamen dimulai, setiap kelompok wajib mengeksplorasi Lab Gelombang, memahami fungsi tiap variabel, melakukan 3 eksperimen singkat, dan merumuskan kesimpulan bersama.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenLab(14.7, 'vacuum')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer whitespace-nowrap shrink-0"
          >
            <FlaskConical className="w-4 h-4" />
            Buka Lab Gelombang
          </button>
        </div>

        {/* Variable Guide */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
          {VARIABLES.map((v) => (
            <div key={v.symbol} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="font-mono text-sm font-bold text-sky-800">{v.symbol}</div>
              <div className="text-xs font-bold text-slate-900">{v.name}</div>
              <p className="text-xs text-slate-600 leading-relaxed">{v.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Group Selector + Worksheet Progress */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-700" />
            <span className="text-sm font-bold text-slate-900">Lembar Kerja Kelompok</span>
            <span className="text-xs text-slate-500 font-mono tabular-nums">
              ({doneCount}/{EXPERIMENTS.length} eksperimen selesai)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
            {GROUP_IDS.map((gid) => (
              <button
                key={gid}
                type="button"
                onClick={() => setActiveGroup(gid)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeGroup === gid
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {GROUP_LABELS[gid]}
              </button>
            ))}
          </div>
        </div>

        {/* 3 Guided Experiments */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {EXPERIMENTS.map((exp) => {
            const checked = Boolean(currentNote.completed[exp.id]);
            const value = currentNote[exp.id as 'exp1' | 'exp2' | 'exp3'];
            return (
              <div
                key={exp.id}
                className={`bg-white rounded-2xl border p-5 flex flex-col justify-between gap-4 shadow-sm transition-colors ${
                  checked ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      Eksperimen {exp.num}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleDone(exp.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold border cursor-pointer ${
                        checked
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <Check className="w-3 h-3" />
                      {checked ? 'Selesai' : 'Tandai'}
                    </button>
                  </div>

                  <h2 className="text-base font-bold text-slate-900 leading-snug">{exp.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {exp.instruction}
                  </p>
                  <p className="text-xs font-semibold text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                    Pertanyaan: {exp.question}
                  </p>

                  <textarea
                    rows={3}
                    value={value}
                    onChange={(e) =>
                      updateField(exp.id as 'exp1' | 'exp2' | 'exp3', e.target.value)
                    }
                    placeholder={exp.placeholder}
                    aria-label={`Catatan ${GROUP_LABELS[activeGroup]} untuk ${exp.title}`}
                    className="w-full px-3 py-2 text-xs sm:text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-900 resize-y"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => onOpenLab(exp.labLogFreq, exp.labMedium)}
                  className="w-full py-2.5 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5" />
                  {exp.btnLabel}
                </button>
              </div>
            );
          })}
        </div>

        {/* Group Conclusion Box */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Kesimpulan {GROUP_LABELS[activeGroup]}
              </h2>
              <p className="text-xs text-slate-500">
                Tulis 2–3 kalimat kesimpulan dari ketiga eksperimen sebagai bekal saat turnamen kartu nanti. Catatan tersimpan otomatis di perangkat ini.
              </p>
            </div>
          </div>
          <textarea
            rows={3}
            value={currentNote.conclusion}
            onChange={(e) => updateField('conclusion', e.target.value)}
            placeholder="Contoh: Semakin besar frekuensi gelombang maka panjang gelombangnya makin pendek..."
            aria-label={`Kesimpulan ${GROUP_LABELS[activeGroup]}`}
            className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/15 focus:border-slate-900 resize-y"
          />
        </div>
      </section>

      {/* Transition CTA to Icebreaking */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <p className="text-sm text-slate-600">
          Semua kelompok sudah mencatat hasil eksperimen dan kesimpulan? Cairkan suasana dengan game tebak gelombang.
        </p>
        <button
          type="button"
          onClick={onGoToIcebreaking}
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-sm sm:text-base font-semibold hover:bg-slate-800 transition-colors cursor-pointer shadow-sm"
        >
          Lanjut ke Icebreaking (Tebak Gelombang)
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
