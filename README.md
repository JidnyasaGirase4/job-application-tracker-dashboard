# Job Application Tracker Dashboard

A React.js web application to track job applications with Firebase Authentication and Firestore.

## Features

- User authentication (signup/login) with Firebase
- Add, edit, delete job applications
- Track status: Applied, Interview, Rejected, Offer
- Search by company name or role
- Filter by application status
- Dashboard with status counts
- Responsive design with Tailwind CSS
- Each user sees only their own data

## Folder Structure

```
src/
├── components/
│   ├── Auth/
│   │   ├── Login.js          # Login page
│   │   ├── Signup.js         # Signup page
│   │   └── PrivateRoute.js   # Route guard
│   ├── Dashboard/
│   │   ├── Dashboard.js      # Main dashboard page
│   │   ├── StatusCards.js     # Status count cards
│   │   └── SearchFilter.js   # Search and filter bar
│   ├── Jobs/
│   │   ├── JobForm.js        # Add/Edit form
│   │   ├── JobList.js        # Grid of job cards
│   │   └── JobCard.js        # Individual job card
│   └── Layout/
│       └── Navbar.js         # Navigation bar
├── contexts/
│   └── AuthContext.js        # Authentication context
├── firebase/
│   └── config.js             # Firebase configuration
├── App.js                    # Root component with routes
├── index.js                  # Entry point
└── index.css                 # Tailwind imports
```

## Firebase Setup (Step-by-Step)

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter a project name (e.g., "job-tracker")
4. Disable Google Analytics (optional) and click **Create Project**

### 2. Enable Authentication

1. In the Firebase console, go to **Authentication** (left sidebar)
2. Click **"Get started"**
3. Under **Sign-in method**, enable **Email/Password**
4. Click **Save**

### 3. Create Firestore Database

1. Go to **Firestore Database** (left sidebar)
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose a Cloud Firestore location closest to you
5. Click **Enable**

### 4. Set Up Firestore Security Rules

In the Firestore **Rules** tab, replace the default rules with:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /jobs/{jobId} {
      allow read, write: if request.auth != null && request.auth.uid == resource.data.userId;
      allow create: if request.auth != null && request.auth.uid == request.resource.data.userId;
    }
  }
}
```

### 5. Create Firestore Index

The app uses a compound query (`userId` + `createdAt`). You need to create an index:

1. Go to **Firestore > Indexes**
2. Click **"Add Index"** under Composite Indexes
3. Collection: `jobs`
4. Fields:
   - `userId` — Ascending
   - `createdAt` — Descending
5. Click **Create**

**Alternatively**, just run the app — Firebase will show an error with a direct link to create the needed index automatically.

### 6. Get Firebase Config

1. In Firebase console, go to **Project Settings** (gear icon)
2. Scroll down to **"Your apps"** and click the **Web** icon (`</>`)
3. Register your app with a nickname
4. Copy the `firebaseConfig` object

### 7. Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Fill in your Firebase config values in `.env`

## Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm start
```

The app will open at `http://localhost:3000`.

## How It Works

1. **Sign up** with an email and password
2. **Add applications** using the form (company, role, status, date, notes)
3. **View all applications** in a responsive card grid
4. **Update status** directly from each card's dropdown
5. **Edit or delete** applications using the card buttons
6. **Search** by company or role name
7. **Filter** by status (Applied, Interview, Rejected, Offer)
8. **Dashboard cards** show total and per-status counts
