import "./Home.css";

export default function Home({ navigate }) {
  return (
    <main className="page-home">
      <section className="hero">
        <div className="hero-bg-glow hero-bg-glow--top" />
        <div className="hero-bg-glow hero-bg-glow--bottom" />

        <div className="hero-inner">
          <div className="hero-tag fade-in">
            <span className="hero-tag-line" />
            Siswa RPL · SMKN 1 Purbalingga
          </div>

          <h1 className="hero-name fade-in-2">
            <span className="hero-name-line1">Rigel Amadeus</span>
            <br />
            <span className="hero-name-line2">Volker</span>
          </h1>

          <p className="hero-desc fade-in-3">
            Pelajar kelas 11 jurusan{" "}
            <strong>Rekayasa Perangkat Lunak</strong> yang gemar
            mengeksplorasi dunia pemrograman, machine learning, dan seni
            digital.
          </p>

          <div className="hero-actions fade-in-4">
            <button className="btn-primary" onClick={() => navigate("projects")}>
              Lihat Projects
            </button>
            <button className="btn-outline" onClick={() => navigate("about")}>
              Tentang Saya
            </button>
          </div>
        </div>


      </section>
    </main>
  );
}
