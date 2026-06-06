import "./About.css";
import hafidz from "../img/hafidz.jpeg";

const EXPERIENCES = [
  {
    text: (
      <>
        Berhasil membangun sebuah program{" "}
        <em>machine learning</em> sebagai proyek pengembangan di bidang
        kecerdasan buatan.
      </>
    ),
  },
  {
    text: (
      <>
        Mendengarkan album <em>To Be Kind</em> karya Swans dari awal hingga
        akhir dalam satu sesi — sebuah perjalanan audio selama 2 jam penuh.
      </>
    ),
  },
  {
    text: (
      <>
        Membuat beberapa <em>model 3D</em> menggunakan perangkat lunak desain
        tiga dimensi sebagai bentuk eksplorasi seni digital.
      </>
    ),
  },
];

const TAGS = [
  "Machine Learning",
  "3D Modeling",
  "Music Production",
  "Film Enthusiast",
  "RPL",
];

export default function About() {
  return (
    <main className="page-about" style={{ paddingTop: 60 }}>
      <div className="section">
        <p className="section-eyebrow fade-in">Tentang</p>
        <h2 className="section-title fade-in-2">About Me</h2>
        <div className="section-line fade-in-2" />

        <div className="about-grid">
          <div className="about-avatar-wrap fade-in-3">
            <div className="about-avatar">
              <img
                src={hafidz}
                alt="Foto Profil"
                className="about-avatar-image"
              />
            </div>
          </div>

          <div className="about-text fade-in-3">
            <p>
              Halo! Nama saya{" "}
              <strong>Rigel Amadeus Volker</strong>, siswa kelas 11 jurusan{" "}
              <strong>Rekayasa Perangkat Lunak (RPL)</strong> di{" "}
              <strong>SMKN 1 Purbalingga</strong>.
            </p>
            <p>
              Saya memiliki ketertarikan yang tinggi terhadap teknologi, mulai
              dari pengembangan program hingga machine learning. Di luar dunia
              coding, saya juga menikmati mendengarkan musik, menonton film,
              dan terus belajar hal-hal baru yang menarik.
            </p>
            <p>
              Bagi saya, belajar bukan sekadar kewajiban — melainkan cara
              untuk terus berkembang dan menemukan hal-hal yang belum pernah
              saya bayangkan sebelumnya.
            </p>
            <div className="about-tags">
              {TAGS.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="exp-list fade-in-4">
          <p className="section-eyebrow" style={{ marginBottom: "1.25rem" }}>
            Pengalaman
          </p>
          {EXPERIENCES.map((exp, i) => (
            <div key={i} className="exp-item">
              <div className="exp-dot" />
              <p>{exp.text}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
