# Sacrament Meeting Planner

A full-stack Next.js App Router web application for planning, managing, and sharing weekly sacrament meeting programs. Congregation leaders and clerks can sign in to create, edit, and organize agendas—including presiding/conducting leaders, hymns, prayers, speakers, business items, and announcements—while congregation members and visitors can browse and view live worship programs without creating an account.

---

## Team Members

* **Otu Godwin** — Full-Stack Architecture, Authentication (Auth.js v5), Database Integration & UI
* **Ssali Arafat** — Frontend Components, Styling & Collaborative Development
* **Luc Bamigbola** — Collaborative Development, Testing & Feature Implementation

---

## Tech Stack

* **Framework:** Next.js (App Router, Server Actions, Cache Components & Streaming `<Suspense>`)
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **Authentication:** Auth.js v5 (`next-auth@beta`) with Credentials provider & Edge middleware
* **Database:** Neon Serverless PostgreSQL (`@neondatabase/serverless`)
* **Validation & Security:** Zod & `bcryptjs`
* **Deployment:** Vercel(https://sacrament-meetings-one-phi.vercel.app/)

---

## Local Setup & Installation

### 1. Prerequisites
* Node.js 18.18+ (or 20+)
* npm
* A Neon PostgreSQL database instance

### 2. Clone the Repository & Install Dependencies
```bash
git clone <https://github.com/byui-ed/sacrament-meetings>
cd sacrament-meetings
npm install