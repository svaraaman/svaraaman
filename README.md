# SvaraAman

SvaraAman is an anonymous cyber abuse reporting platform that helps victims report incidents safely while assisting administrators with AI-powered report analysis.

The platform focuses on protecting reporter identity through pseudonyms and authentication codes while providing administrators with AI-assisted triage and investigation tools.

---

# Features

## Anonymous Reporting

- Anonymous report submission
- Unique report code generation
- Random pseudonym generation
- Secure authentication code generation
- Reporter portal without account registration

---

## Admin Dashboard

- Secure administrator authentication
- Report management dashboard
- Report detail page
- Evidence management
- Activity timeline
- Report status management

---

## AI Features

The AI service provides:

- PII Redaction
- Smart Triage
- Urgency Classification
- Report Summarization

---

## Security

- Anonymous reporting
- Authentication code hashing using bcrypt
- NextAuth authentication
- Protected admin routes
- Server-side validation with Zod

---

# Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

---

## Backend

- Next.js Route Handlers
- Prisma ORM v6
- PostgreSQL
- NextAuth v5

---

# Project Structure

```text
src
│
├── app
│   ├── admin
│   ├── api
│   ├── report
│   └── status
│
├── components
│   ├── admin
│   ├── report
│   └── ui
│
├── lib
│   ├── api
│   ├── auth
│   ├── prisma
│   └── report
│
├── schemas
│
├── types
│
└── middleware (proxy)
```

---

# Prerequisites

- Node.js >= 22
- npm
- PostgreSQL
- Python 3.11 (AI Service)

---

# Installation

Clone the repository

```bash
git clone https://github.com/your-team/svaraaman.git
```

Go into the project

```bash
cd svaraaman
```

Install dependencies

```bash
npm install
```

---

# Environment Variables

Create

```text
.env
```

Example

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/svaraaman"

AUTH_URL=http://localhost:3000

AUTH_SECRET=your-secret-key

REPORT_SECRET=change-this-secret
GEMINI_API_KEY=
NEXT_PUBLIC_APP_URL=
```

---

# Database

Generate Prisma Client

```bash
npx prisma generate
```

Run migrations

```bash
npx prisma migrate dev
```

---

# Running Development Server

```bash
npm run dev
```

Application

```
http://localhost:3000
```

---

# Default Admin Account

```
Email

admin@svaraaman.com

Password

secret123
```

Change this immediately after deployment.

---

# Main User Flow

## Anonymous User

```
Landing Page

↓

Create Report

↓

Receive

- Report Code
- Pseudonym
- Authentication Code

↓

Save credentials

↓

Track report status

↓

Chat with admin

↓

(Optional)

Reveal identity when requested
```

---

## Administrator

```
Login

↓

Dashboard

↓

Reports

↓

Open report

↓

Review AI Analysis

↓

Review evidence

↓

Communicate with reporter

↓

Request identity (optional)

↓

Resolve report
```

---

# API Endpoints

## Authentication

```
POST /api/auth/signin
POST /api/auth/signout
```

---

## Anonymous Report

```
POST /api/report

GET /api/report/status

POST /api/report/chat
```

---

## Admin

```
GET /api/admin/reports

GET /api/admin/reports/:id

PATCH /api/admin/reports/:id/status

POST /api/admin/reports/:id/request-identity
```

---

## AI

```
POST /api/ai/analyze
```

Returns

- Redacted Text
- Urgency
- Urgency Score
- Summary

---

# Report Status

```
PENDING

IN_REVIEW

RESOLVED

CLOSED
```

---

# Urgency Levels

```
LOW

MEDIUM

HIGH

CRITICAL
```

---

# Report Categories

```
Cyberbullying

Harassment

Impersonation

Hate Speech

Threats

Privacy Violation

Scam

Other
```

---

# Development Workflow

1.

Start PostgreSQL

2.

Run migrations

3.

Generate Prisma Client

4.

Start AI Service

5.

Run Next.js

---

# Useful Commands

Install packages

```bash
npm install
```

Development

```bash
npm run dev
```

Lint

```bash
npm run lint
```

Build

```bash
npm run build
```

Start Production

```bash
npm run start
```

Generate Prisma Client

```bash
npx prisma generate
```

Create Migration

```bash
npx prisma migrate dev
```

Reset Database

```bash
npx prisma migrate reset
```

Open Prisma Studio

```bash
npx prisma studio
```

---

# Architecture

```
User

↓

Next.js

↓

Route Handler

↓

Service Layer

↓

Repository Layer

↓

Prisma

↓

PostgreSQL
```

AI Flow

```
Report

↓

AI Service

↓

PII Redaction

↓

Smart Triage

↓

Urgency Classification

↓

Summary

↓

Database
```

---

# Security

- Authentication codes are hashed using bcrypt.
- Reporter identity remains anonymous.
- Only administrators can access the dashboard.
- Route validation uses Zod.
- Sensitive information is processed by AI before review.

---

# Future Improvements

- End-to-end encrypted evidence storage
- WebSocket chat
- Email notifications
- Multi-admin roles
- Audit logs
- Dashboard analytics
- Full-text search
- Object storage integration
- OCR for screenshots
- Multi-language support

---

# License

This project was developed for a hackathon and is intended for educational and demonstration purposes.