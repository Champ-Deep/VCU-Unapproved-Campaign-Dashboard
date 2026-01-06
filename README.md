# VCU Unapproved Campaign Dashboard

A Next.js application for managing unapproved marketing campaigns across VCU's Enrollment, Alumni, and Continuing Education divisions.

## Features

- **Role-based Authentication** - Admin, SDR, and Dashboard Viewer roles
- **Lead Queue Management** - Review, approve, or reject leads with bulk actions
- **Campaign Management** - Create and track marketing campaigns
- **Analytics Dashboard** - Funnel visualization and performance metrics
- **Monthly Reports** - Generate and download campaign reports

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

## Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Champ-Deep/VCU-Unapproved-Campaign-Dashboard.git
   cd VCU-Unapproved-Campaign-Dashboard/limitless-reach-mvp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | greg@lakeb2b.com | admin123 |
| SDR | sdr@lakeb2b.com | sdr123 |
| Dashboard Viewer | jennifer.sisane@vcu.edu | jennifer123 |

## Demo Walkthrough

### 1. Login
Navigate to the login page and use one of the demo credentials above.

### 2. Dashboard Overview
After login, you'll see the main dashboard with:
- Quick stats (total leads, pending approvals, conversion rate)
- Performance metrics across divisions
- Trending charts

### 3. Division Dashboards
Navigate to each division (Enrollment, Alumni, CE) to see:
- Division-specific metrics
- Lead performance tables
- Campaign analytics

### 4. Command Center
Access the Command Center for each division to:
- Review pending leads in the queue
- Approve or reject leads individually or in bulk
- View lead details and contact information
- Create new campaigns
- Track campaign performance with funnel visualization

### 5. Reports
Generate monthly reports from the dashboard to export campaign data.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Tech Stack

- **Framework**: Next.js 16
- **UI**: React 19, Tailwind CSS, shadcn/ui
- **Charts**: Recharts
- **State**: Zustand
- **Icons**: Lucide React
