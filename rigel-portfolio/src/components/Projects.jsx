import { useEffect, useMemo, useState } from "react";
import "./Projects.css";

const STORAGE_KEY = "rigel_portfolio_projects_v1";

const SAFE_INITIAL_PROJECTS = [
  {
    num: "01",
    icon: "🤖",
    title: "Machine Learning Analisa Preferensi",
    desc: "Program machine learning yang dibangun untuk menganalisis pola preferensi pengguna menggunakan pendekatan data-driven.",
    tech: ["Python", "ML", "Data Analysis"],
  },
  {
    num: "02",
    icon: "🎨",
    title: "3D Modeling",
    desc: "Eksplorasi desain tiga dimensi menggunakan perangkat lunak modeling untuk menciptakan objek dan karakter digital.",
    tech: ["Blender", "3D Design", "Rendering"],
  },
  {
    num: "03",
    icon: "🎵",
    title: "Beat FL Studio",
    desc: "Produksi musik menggunakan FL Studio — merancang beat dari nol dan mengeksplorasi berbagai genre dan elemen suara.",
    tech: ["FL Studio", "Music Production", "Audio"],
  },
];

function normalizeTech(input) {
  if (Array.isArray(input)) return input;
  return String(input)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function makeNum(projects) {
  const nums = projects
    .map((p) => Number(String(p.num).replace(/[^0-9]/g, "")))
    .filter((n) => Number.isFinite(n));

  const next = (nums.length ? Math.max(...nums) : 0) + 1;
  return String(next).padStart(2, "0");
}

export default function Projects() {
  const [projects, setProjects] = useState(SAFE_INITIAL_PROJECTS);

  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedNum, setSelectedNum] = useState(null);

  const [form, setForm] = useState({
    num: "",
    icon: "",
    title: "",
    desc: "",
    techInput: "",
  });

  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      const an = Number(String(a.num).replace(/[^0-9]/g, ""));
      const bn = Number(String(b.num).replace(/[^0-9]/g, ""));
      return (Number.isFinite(an) ? an : 0) - (Number.isFinite(bn) ? bn : 0);
    });
  }, [projects]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) return;

      setProjects(parsed);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // ignore
    }
  }, [projects]);

  const resetForm = () => {
    setIsOpen(false);
    setIsEditing(false);
    setSelectedNum(null);
    setForm({
      num: "",
      icon: "",
      title: "",
      desc: "",
      techInput: "",
    });
  };

  const startCreate = () => {
    setIsEditing(false);
    setSelectedNum(null);
    setIsOpen(true);

    setForm({
      num: makeNum(projects),
      icon: "",
      title: "",
      desc: "",
      techInput: "",
    });
  };

  const startEdit = (p) => {
    setIsEditing(true);
    setSelectedNum(p.num);
    setIsOpen(true);

    setForm({
      num: p.num,
      icon: p.icon ?? "",
      title: p.title ?? "",
      desc: p.desc ?? "",
      techInput: (p.tech ?? []).join(", "),
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const validate = () => {
    if (!form.title.trim()) return "Judul wajib diisi.";
    if (!form.desc.trim()) return "Deskripsi wajib diisi.";

    const tech = normalizeTech(form.techInput);
    if (tech.length === 0) {
      return "Teknologi wajib diisi minimal 1 item (pisahkan dengan koma).";
    }

    return null;
  };

  const handleSubmit = () => {
    const err = validate();
    if (err) {
      alert(err);
      return;
    }

    const cleanedNumRaw = String(form.num || "").trim();
    const cleanedNum = cleanedNumRaw || makeNum(projects);

    const payload = {
      num: cleanedNum,
      icon: String(form.icon || "").trim(),
      title: form.title.trim(),
      desc: form.desc.trim(),
      tech: normalizeTech(form.techInput),
    };

    if (isEditing) {
      setProjects((prev) =>
        prev.map((p) => (p.num === selectedNum ? { ...payload, num: selectedNum } : p))
      );
    } else {
      setProjects((prev) => {
        const exists = prev.some((p) => p.num === payload.num);
        if (!exists) return [...prev, payload];

        const fixedNum = makeNum(prev);
        return [...prev, { ...payload, num: fixedNum }];
      });
    }

    resetForm();
  };

  const handleDelete = (num) => {
    const ok = confirm(`Hapus Project ${num}?`);
    if (!ok) return;

    setProjects((prev) => prev.filter((p) => p.num !== num));

    if (selectedNum === num) {
      resetForm();
    }
  };

  return (
    <main className="page-projects" style={{ paddingTop: 60 }}>
      <div className="section">
        <p className="section-eyebrow fade-in">Karya</p>
        <h2 className="section-title fade-in-2">Projects</h2>
        <div className="section-line fade-in-2" />

        <div className="projects-toolbar fade-in-2">
          <button className="crud-add" onClick={startCreate}>
            + Tambah Project
          </button>
        </div>

        <div className={`crud-panel ${isOpen ? "open" : ""} fade-in-3`}>
          <div className="crud-panel-inner">
            <div className="crud-panel-header">
              <h3 className="crud-title">{isEditing ? "Edit Project" : "Tambah Project"}</h3>

              {(isOpen && (isEditing || form.title || form.desc || form.techInput || form.icon)) && (
                <button className="crud-cancel" onClick={resetForm}>
                  Batal
                </button>
              )}
            </div>

            <div className="crud-grid">
              <div className="crud-field">
                <label>Icon</label>
                <input
                  name="icon"
                  type="text"
                  value={form.icon}
                  onChange={handleChange}
                  placeholder="contoh: 🤖"
                />
              </div>

              <div className="crud-field">
                <label>Nomor (01, 02, ...)</label>
                <input name="num" type="text" value={form.num} onChange={handleChange} />
              </div>

              <div className="crud-field" style={{ gridColumn: "1 / -1" }}>
                <label>Judul</label>
                <input
                  name="title"
                  type="text"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Masukkan judul project"
                />
              </div>

              <div className="crud-field" style={{ gridColumn: "1 / -1" }}>
                <label>Deskripsi</label>
                <textarea
                  name="desc"
                  value={form.desc}
                  onChange={handleChange}
                  placeholder="Tulis deskripsi project"
                />
              </div>

              <div className="crud-field" style={{ gridColumn: "1 / -1" }}>
                <label>Teknologi (pisahkan dengan koma)</label>
                <input
                  name="techInput"
                  type="text"
                  value={form.techInput}
                  onChange={handleChange}
                  placeholder="contoh: Python, ML, Data Analysis"
                />
              </div>

              <div className="crud-actions" style={{ gridColumn: "1 / -1" }}>
                <button className="crud-submit" onClick={handleSubmit}>
                  {isEditing ? "Simpan Perubahan" : "Tambah"}
                </button>
              </div>
            </div>

            {isEditing && (
              <p className="crud-hint">
                Tip: Nomor project tetap sama. Teknologi dipisahkan dengan koma.
              </p>
            )}
          </div>
        </div>

        <div className="projects-grid">
          {sortedProjects.map((p, i) => (
            <div key={p.num} className={`project-card fade-in-${i + 2}`}>
              <div className="project-card-top">
                <div className="project-num">Project {p.num}</div>

                <div className="project-actions">
                  <button className="crud-mini" onClick={() => startEdit(p)}>
                    Edit
                  </button>
                  <button className="crud-mini danger" onClick={() => handleDelete(p.num)}>
                    Hapus
                  </button>
                </div>
              </div>

              <div className="project-icon">{p.icon}</div>
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tech">
                {(p.tech ?? []).map((t) => (
                  <span key={t} className="tech-badge">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}