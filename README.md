# NoobMusic 🎵

<p align="center">
  <img src="assets/noobmusic-logo.webp" alt="NoobMusic neon green logo" width="180" />
</p>

<p align="center">
  <strong>No ads. Just music.</strong><br />
  A personal music-streaming experience built with React, Vite and Supabase.
</p>

<p align="center">
  <a href="https://noobmusic.vercel.app/"><img src="https://img.shields.io/badge/Live%20Demo-noobmusic.vercel.app-39FF14?style=for-the-badge&logo=vercel&logoColor=black" alt="Live demo" /></a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Supabase-Backend-3FCF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Hosted%20on-Vercel-black?style=for-the-badge&logo=vercel" alt="Hosted on Vercel" />
</p>

---

## ✨ About

**NoobMusic** is a web-based music app project focused on giving listeners a clean place to discover music, manage a personal library and create playlists. It combines a React interface with Supabase authentication, database and storage services.

🌐 **Try it:** [https://noobmusic.vercel.app](https://noobmusic.vercel.app)  
💻 **Source code:** [github.com/aaquibumar/NoobMusic](https://github.com/aaquibumar/NoobMusic)

## 🎧 Features

- **Accounts** — sign up, email confirmation and sign in with Supabase Auth.
- **Music player** — playback interface with transport, shuffle, repeat and volume controls.
- **YouTube discovery** — search for music videos through a Supabase Edge Function.
- **Personal playlists** — create, rename, customise and delete playlists; add or remove tracks.
- **Liked songs** — keep a personal collection of favourites.
- **Recently played** — revisit listening history.
- **Personal uploads** — upload and organise audio in your private music library.
- **Playlist customisation** — add descriptions, choose cover colours and upload artwork.
- **Profile settings** — manage your in-app display name.
- **Responsive interface** — use the app on desktop and mobile-sized screens.

> NoobMusic is an independent learning project. Music availability and playback depend on the media source, its permissions and the relevant platform's terms.

## 🧰 Built with

| Technology | Purpose |
| --- | --- |
| [React](https://react.dev/) | User interface |
| [Vite](https://vite.dev/) | Development server and build tooling |
| [Supabase](https://supabase.com/) | Authentication, database and file storage |
| [YouTube Data API](https://developers.google.com/youtube/v3) | Music/video search via an Edge Function |
| [Lucide](https://lucide.dev/) | Interface icons |
| [Vercel](https://vercel.com/) | Hosting and automatic deployments |

## 🚀 Run locally

### 1. Prerequisites

- Node.js (current LTS recommended)
- npm
- A Supabase project configured with the database tables, storage buckets and access policies used by the app
- A deployed `youtube-search` Supabase Edge Function if you want YouTube search

### 2. Clone the repository

```bash
git clone https://github.com/aaquibumar/NoobMusic.git
cd NoobMusic
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_OR_PUBLISHABLE_KEY
```

Use your own Supabase project URL and **publishable/anon key**. Never put a Supabase `service_role` key or other server secret in a `VITE_*` variable: Vite exposes these values to the browser.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### 6. Check the production build

```bash
npm run lint
npm run build
npm run preview
```

## 🔐 Supabase configuration

NoobMusic uses Supabase for user authentication, user data and private audio storage. Configure the required tables, Row Level Security policies, storage buckets and the `youtube-search` Edge Function in your own Supabase project before expecting every feature to work.

The browser app uses only the public anon/publishable key. Keep the YouTube API key and all privileged Supabase secrets in Supabase Edge Function secrets—never commit them to this repository.

For email confirmation, set your Supabase Auth **Site URL** to your deployed app URL and add the production URL to the allowed redirect URLs. For local development, add your local Vite URL as an additional redirect URL.

## 🎨 Brand assets

NoobMusic uses a dark interface with neon-green accents.

- App logo: `assets/noobmusic-logo.webp`
- GitHub social preview: `assets/noobmusic-social-preview.webp`

## 📁 Project structure

```text
NoobMusic/
├── assets/              # Project branding and social preview
├── public/              # Static assets
├── src/
│   ├── lib/             # Supabase client
│   ├── App.jsx          # Main application
│   ├── App.css          # Application styles
│   ├── Auth.jsx         # Authentication UI
│   └── main.jsx         # React entry point
├── .env.local           # Local secrets (not committed)
├── index.html
├── package.json
└── vite.config.js
```

## 🗺️ Roadmap

The project is actively evolving. Planned improvements include:

- [ ] Add polished screenshots and a short product walkthrough
- [ ] Improve automated checks and test coverage
- [ ] Document the Supabase database schema and setup process
- [ ] Refine accessibility and mobile experience
- [ ] Expand music discovery and playback integrations
- [ ] Prepare the foundation for mobile apps

Have an idea? [Open a feature request](https://github.com/aaquibumar/NoobMusic/issues/new).

## 🤝 Contributing

Suggestions, bug reports and improvements are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## 🛡️ Security

Please **do not** publish API keys, passwords, access tokens, database credentials or private user data in issues or pull requests. See [SECURITY.md](SECURITY.md) for reporting guidance.

## 👨‍💻 Author

Built with care by **[Aaquib Umar](https://github.com/aaquibumar)**.

If you find NoobMusic interesting, consider giving the repository a ⭐ on GitHub.

---

<p align="center">
  <strong>NoobMusic</strong> · No ads. Just music.
</p>
