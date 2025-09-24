# Property Listing Platform

A modern property listing application built with React, TypeScript, and Bootstrap.

## 📋 Prerequisites

- **Node.js**: `v22.14.0`
- **npm**: `v11.4.1`

### Check Your Versions

```bash
node -v    # Should output: v22.14.0
npm -v     # Should output: 11.4.1
```

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd property-listing
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📜 Available Scripts

- **`npm run dev`** - Start the development server

##  Project Structure

```
property-listing/
├── src/
│   ├── components/           # React components
│   │   ├── __tests__/       # Component tests
│   │   ├── Header.tsx       # Navigation header
│   │   ├── PropertyListing.tsx     # Property grid with search
│   │   ├── PropertyDetails.tsx     # Individual property view
│   │   └── AddPropertyForm.tsx     # Add new property form
│   ├── services/            # API services
│   │   └── propertyService.ts      # Mock property API
│   ├── App.tsx             # Main app component with routing
│   └── main.tsx            # App entry point
├── public/                 # Static assets
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── README.md              # This file
```

## 📍 Application Routes

- **`/`** - Home page with property listings and search
- **`/property/:id`** - Individual property details page
- **`/newProperty`** - Add new property form