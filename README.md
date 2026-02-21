# Aerosense — AI Powered Industrial Emission Monitoring System

Aerosense is a production-ready Full-Stack Platform designed for Pollution Control Boards. It monitors industrial pollution using sensor-equipped drones, streams real-time environmental data, compares emissions with official safety limits, and enables authorities to take immediate bureaucratic action.

This application is built for the BIS IDEATHON 2 and features a premium government-grade data aesthetic.

## Architecture & Technology Stack

**Frontend:**

- Next.js 14 (React, TypeScript, App Router)
- TailwindCSS, ShadCN UI styling (Custom Glassmorphism & Cybernetic UI)
- Recharts (Real-time telemetry charting)
- `@react-three/fiber` & `@react-three/drei` (3D Interactive Drone Visualization)
- Zustand (Global Auth State)
- Socket.io Client
- Framer Motion (Micro-animations)

**Backend:**

- Node.js & Express.js (TypeScript)
- Prisma ORM
- PostgreSQL
- Redis
- Socket.io (WebSocket Engine)
- Nodemailer (Automated enforcement emails)
- JWT Authentication

## Running the Application Locally

### Prerequisites

- Node.js v18+
- PostgreSQL
- Redis (Optional, used for cache/streaming optimization in production)
- Docker (Optional, see docker-compose.yml)

### Setup Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update `.env` file in the `backend` folder with your PostgreSQL connection URL.
4. Run Prisma Migrations and Generate Client:
   ```bash
   npx prisma db push
   npx prisma generate
   ```
5. Seed Database with initial Industries and Auth Roles:
   ```bash
   npx tsx prisma/seed.ts
   ```
6. Start the Backend API Server:
   ```bash
   npm run dev
   # OR
   npx tsx src/index.ts
   ```

### Setup Frontend

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the Next.js Dev Server:
   ```bash
   npm run dev
   ```

### Run IoT Drone Simulator

To populate the real-time Recharts dashboard, you must run the simulator. Open a separate terminal:

```bash
cd backend
npx tsx src/simulator.ts
```

## System Workflow & Demo

1. **Homepage:** Explore the 3D interactive Drone Viewer featuring spatial sensor hotspots.
2. **Login:** Access the Government Control Center using demo credentials provided on the login page.
3. **Global Dashboard:** Watch live JSON payloads stream via WebSockets directly into the Recharts components. Colors shift based on safety thresholds.
4. **Issue Action:** The PCB Head (Admin) assigns a compliance task to a subordinate via the action panel.
5. **NodeMailer Trigger:** This dispatches an automated email to the assigned Subordinate Officer.
6. **Subordinate View:** Login as a Subordinate to accept directives and upload PDF compliance reports digitally.

_Designed and Generated for high-impact hackathon presentation._
