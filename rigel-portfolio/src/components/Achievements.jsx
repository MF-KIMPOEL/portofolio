import "./Achievements.css";

const ACHIEVEMENTS = [
  {
    icon: "🌶️",
    title: "Jago Ngulek",
    desc: "Kemampuan ngulek yang tidak perlu diragukan lagi — racikan sambal buatan sendiri selalu menjadi yang paling dicari.",
    span: 1,
  },
  {
    icon: "👑",
    title: "Clash Royale — 10K+ Trophies",
    desc: "Berhasil meraih lebih dari 10.000 trofi di Clash Royale — bukti nyata dari strategi, kesabaran, dan dedikasi di arena pertempuran.",
    span: 1,
  },
  {
    icon: "✨",
    title: "Clean Lifestyle",
    desc: "Konsisten menjalani gaya hidup bersih — tidak pernah sekalipun menyentuh minuman keras. Sebuah pilihan hidup yang dipegang teguh hingga hari ini.",
    span: 2,
  },
];

export default function Achievements() {
  return (
    <main className="page-achievements" style={{ paddingTop: 60 }}>
      <div className="section">
        <p className="section-eyebrow fade-in">Pencapaian</p>
        <h2 className="section-title fade-in-2">Achievements</h2>
        <div className="section-line fade-in-2" />

        <div className="ach-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <div
              key={a.title}
              className={`ach-card fade-in-${Math.min(i + 2, 4)} ${a.span === 2 ? "ach-card--full" : ""}`}
            >
              <div className="ach-icon">{a.icon}</div>
              <h3 className="ach-title">{a.title}</h3>
              <p className="ach-desc">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
