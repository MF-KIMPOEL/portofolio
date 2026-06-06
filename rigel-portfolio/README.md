# Rigel Amadeus Volker — Portfolio

Website portfolio pribadi untuk siswa SMKN 1 Purbalingga kelas 11 jurusan RPL.

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan di mode development
npm start

# Build untuk production
npm run build
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Struktur Folder

```
src/
├── App.jsx                  # Root app + routing state
├── index.js                 # Entry point
├── styles/
│   └── global.css           # CSS variables & shared utilities
└── components/
    ├── Navbar.jsx / .css    # Navigasi fixed + mobile menu
    ├── Home.jsx / .css      # Hero section
    ├── About.jsx / .css     # Profil & pengalaman
    ├── Projects.jsx / .css  # Kartu project
    ├── Achievements.jsx / .css # Pencapaian
    ├── Contact.jsx / .css   # Form kontak & social links
    └── Footer.jsx / .css    # Footer
```

## Kustomisasi

- **Warna aksen**: Ubah `--accent` di `src/styles/global.css`
- **Konten**: Edit data array di masing-masing komponen (Projects, Achievements, dll)
- **Social media**: Ubah `href` di `Contact.jsx`
