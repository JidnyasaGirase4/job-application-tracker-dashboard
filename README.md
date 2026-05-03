# Job Application Tracker Dashboard

A modern, full-featured React dashboard to organize your job search — track applications, monitor progress, visualize analytics, and never lose sight of an opportunity again.

Built with **React 18**, **Firebase Authentication**, **Cloud Firestore**, **Tailwind CSS**, **Recharts**, and **Framer Motion**.

---

## Features

- **Secure authentication** — sign up and log in with Firebase Email/Password
- **Per-user data isolation** — every user only sees their own applications
- **Add, edit, delete** applications (company, role, status, source, date, notes)
- **Status pipeline** — Applied → Interview → Offer / Rejected
- **Analytics page** — interactive charts for status distribution, sources, and trends
- **Dashboard overview** — stat cards, recent activity feed, and quick filters
- **Two view modes** — card grid and sortable table
- **Search & filter** by company, role, or status
- **Light & dark theme** with smooth transitions
- **Polished UX** — animations, modals, skeleton loaders, and toast notifications
- **Fully responsive** — works seamlessly on desktop, tablet, and mobile

---

## Tech Stack

| Category       | Tools                                              |
| -------------- | -------------------------------------------------- |
| Framework      | React 18, React Router 6                           |
| Backend        | Firebase Authentication, Cloud Firestore           |
| Styling        | Tailwind CSS, custom CSS                           |
| Charts         | Recharts                                           |
| Animation      | Framer Motion                                      |
| Notifications  | react-hot-toast                                    |
| Icons          | react-icons                                        |

---

## Folder Structure

```
src/
├── components/
│   ├── Auth/             # Login, Signup, PrivateRoute
│   ├── Dashboard/        # Dashboard, AnalyticsPage, Charts, StatCards, RecentActivity, etc.
│   ├── Jobs/             # JobForm, JobList, JobCard, JobTable
│   ├── Layout/           # Navbar, Sidebar
│   └── UI/               # Modal, EmptyState, Skeleton
├── contexts/
│   ├── AuthContext.js    # Auth state and helpers
│   └── ThemeContext.js   # Light/dark theme state
├── firebase/
│   └── config.js         # Firebase initialization
├── styles/               # Component-level CSS
├── App.js                # App routes
├── index.js              # Entry point
└── index.css             # Global styles + Tailwind imports
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/JidnyasaGirase4/job-application-tracker-dashboard.git
cd job-application-tracker-dashboard
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Firebase (see detailed steps below)

### 4. Configure environment variables

Copy `.env.example` to `.env` and fill in your Firebase config:

```bash
cp .env.example .env
```

### 5. Start the dev server

```bash
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000).

---

## Firebase Setup

### 1. Create a Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**, name it (e.g., `job-tracker`), and create it

### 2. Enable Authentication

1. Go to **Authentication → Sign-in method**
2. Enable **Email/Password** and save

### 3. Create the Firestore Database

1. Go to **Firestore Database → Create database**
2. Start in **test mode** (for development)
3. Pick a region closest to you

### 4. Set Firestore Security Rules

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /jobs/{jobId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create:      if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 5. Create the Firestore Index

The app uses a compound query (`userId` + `createdAt`):

1. Go to **Firestore → Indexes → Composite**
2. Collection: `jobs`
   - `userId` — Ascending
   - `createdAt` — Descending

> Tip: just run the app — if the index is missing, Firebase will throw an error with a direct link to auto-create it.

### 6. Get Your Firebase Config

1. **Project Settings (gear icon) → Your apps → Web (`</>`)**
2. Register the app and copy the `firebaseConfig` values into your `.env`

---

## Environment Variables

Required in `.env` (also documented in `.env.example`):

```
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
```

> **Deploying to Netlify / Vercel?** Create-React-App embeds env vars at build time, so you must set these in your hosting provider's dashboard and redeploy after any change.

---

## Available Scripts

| Command         | Description                       |
| --------------- | --------------------------------- |
| `npm start`     | Run the dev server                |
| `npm run build` | Create an optimized production build |
| `npm test`      | Run tests                         |

---

## How It Works

1. **Sign up** with an email and password
2. **Add applications** with company, role, status, source, date, and notes
3. **Track progress** with the dashboard's stat cards and recent activity feed
4. **Visualize trends** on the analytics page (status distribution, sources, timeline)
5. **Switch views** between card grid and table layouts
6. **Search and filter** to find applications fast
7. **Toggle dark mode** for late-night job hunting

---

## Author

**Jidnyasa Girase** — [@JidnyasaGirase4](https://github.com/JidnyasaGirase4)

---

## License

This project is open source and available under the [MIT License](LICENSE).
