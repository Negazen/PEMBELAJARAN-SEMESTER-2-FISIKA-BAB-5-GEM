import { Clock, Shuffle, UserCheck, Zap } from 'lucide-react';

interface GuideStep {
  num: number;
  title: string;
  desc: string;
  icon: typeof UserCheck;
}

export const SIMPLE_TOURNAMENT_STEPS: GuideStep[] = [
  {
    num: 1,
    title: 'Kapten = Pembimbing',
    desc: 'Kapten bukan juru bicara. Ia mendapat waktu 1 menit briefing untuk mengajari anggota yang akan maju menjawab.',
    icon: Clock,
  },
  {
    num: 2,
    title: '1 Siswa = 1× Jawab',
    desc: 'Setiap siswa hanya boleh menjawab 1 kali agar seluruh anggota kelompok teruji pemahamannya.',
    icon: UserCheck,
  },
  {
    num: 3,
    title: 'Salah? REBUT Poin!',
    desc: 'Jika jawaban kurang tepat, tim lawan langsung mendapat 1 kesempatan mencuri poin (ala cerdas cermat).',
    icon: Shuffle,
  },
  {
    num: 4,
    title: '2 Kartu Aksi di Papan Tim',
    desc: 'Setiap tim punya ×2 Poin (gandakan nilai kartu) dan Oper Soal (lempar ke lawan). Keduanya selalu tampil di papan skor & dalam soal.',
    icon: Zap,
  },
];

interface GameGuideProps {
  compact?: boolean;
}

export function GameGuide({ compact = false }: GameGuideProps) {
  return (
    <div className={compact ? 'space-y-3' : 'space-y-4'}>
      <div className="space-y-1">
        <p className="text-xs font-semibold text-sky-700">
          Format Rekomendasi · Cerdas Cermat “Rebut & ×2”
        </p>
        <h2
          className={`${compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'} font-bold text-slate-900 tracking-tight`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Aturan Singkat (4 Poin Saja)
        </h2>
      </div>

      <ol className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2 gap-2.5' : 'sm:grid-cols-2 lg:grid-cols-4 gap-3.5'}`}>
        {SIMPLE_TOURNAMENT_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <li
              key={step.num}
              className={`bg-white rounded-xl border border-slate-200 flex flex-col gap-2 ${
                compact ? 'p-3.5' : 'p-4'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="w-7 h-7 rounded-lg bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {step.num}
                </span>
                <Icon className="w-4 h-4 text-slate-400 shrink-0" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{step.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
