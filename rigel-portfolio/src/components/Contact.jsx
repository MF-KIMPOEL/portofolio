import { useState } from "react";
import "./Contact.css";

const LINKS = [
  {
    icon: "✉️",
    label: "Email",
    value: "igelvolker93@gmail.com",
    href: "mailto:igelvolker93@gmail.com",
  },
  {
    icon: "📸",
    label: "Instagram",
    value: "@igel.volker",
    href: "https://instagram.com/igel.volker",
  },
  {
    icon: "🎤",
    label: "StarMaker",
    value: "igel_amadeus",
    href: "#",
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) {
      alert("Mohon isi semua field terlebih dahulu.");
      return;
    }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <main className="page-contact" style={{ paddingTop: 60 }}>
      <div className="section">
        <p className="section-eyebrow fade-in">Hubungi</p>
        <h2 className="section-title fade-in-2">Contact</h2>
        <div className="section-line fade-in-2" />

        <div className="contact-layout">
          <div className="fade-in-2">
            <p className="contact-intro">
              Jangan ragu untuk menghubungi saya melalui platform di bawah
              ini, atau langsung kirimkan pesan melalui formulir kontak.
            </p>
            <div className="contact-links">
              {LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  className="contact-link-item"
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <div className="contact-link-icon">{l.icon}</div>
                  <div className="contact-link-text">
                    <small>{l.label}</small>
                    <strong>{l.value}</strong>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="contact-form fade-in-3">
            <div className="form-group">
              <label htmlFor="cf-name">Nama</label>
              <input
                id="cf-name"
                name="name"
                type="text"
                placeholder="Masukkan nama Anda"
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="cf-email">Email</label>
              <input
                id="cf-email"
                name="email"
                type="email"
                placeholder="email@contoh.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="cf-msg">Pesan</label>
              <textarea
                id="cf-msg"
                name="message"
                placeholder="Tulis pesan Anda di sini..."
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button className="form-send" onClick={handleSubmit}>
              Kirim Pesan →
            </button>
            {sent && (
              <p className="form-success">
                ✓ Pesan berhasil terkirim! Terima kasih.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
