# Portfolio Management System

A full-stack portfolio management system with Admin Panel, Portfolio Website, and Spring Boot REST API.

## 🏗️ Project Structure

```
rajdeo-portfolio/
├── portfolio-backend/     ← Spring Boot REST API (Port 8080)
├── portfolio-admin/       ← React Admin Panel (Port 5173)
└── portfolio-website/     ← React Portfolio Site (Port 5174)
```

---

## 📋 Prerequisites

- Java 17+
- Maven 3.8+
- Node.js 18+
- PostgreSQL 14+

---

## 🗄️ Database Setup

1. Create PostgreSQL database:
```sql
CREATE DATABASE portfolio_db;
```

2. Update `portfolio-backend/src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/portfolio_db
spring.datasource.username=postgres
spring.datasource.password=your_password
```

Tables are auto-created by Hibernate on first startup.

---

## 🚀 Running the Application

### 1. Start Backend (Spring Boot)
```bash
cd portfolio-backend
mvn spring-boot:run
```
API runs at: http://localhost:8080

### 2. Start Admin Panel
```bash
cd portfolio-admin
npm run dev
```
Admin runs at: http://localhost:5173
Login page: http://localhost:5173/login
Signup page: http://localhost:5173/signup

### 3. Start Portfolio Website
```bash
cd portfolio-website
npm run dev
```
Portfolio runs at: http://localhost:5174

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST/PUT/DELETE | `/api/profile` | Profile management |
| POST | `/api/profile/{id}/resume` | Upload profile resume |
| GET | `/uploads/**` | Access uploaded resume files |
| POST | `/api/auth/register` | Create admin account (name, mobile, password) |
| POST | `/api/auth/login` | Admin login with mobile and password |
| GET/POST/PUT/DELETE | `/api/skills` | Skills management |
| GET/POST/PUT/DELETE | `/api/projects` | Projects management |
| GET | `/api/projects/featured` | Get featured projects |
| GET/POST/PUT/DELETE | `/api/experience` | Experience management |
| GET/POST/PUT/DELETE | `/api/education` | Education management |
| GET/POST/PUT/DELETE | `/api/certifications` | Certifications management |
| GET/POST | `/api/contact` | Contact messages |
| PATCH | `/api/contact/{id}/read` | Mark message as read |
| GET | `/api/dashboard/stats` | Dashboard statistics |

---

## 🎨 Admin Panel Features

- **Dashboard** – Stats overview (skills, projects, experiences, messages)
- **Mobile Login Authentication** – Register/login using mobile number + password
- **Signup + Logout** – Dedicated signup mode and logout actions from header/sidebar
- **Profile Management** – CRUD for personal info, social links, bio
- **Skills** – Grouped by category with proficiency bars
- **Projects** – Featured/non-featured, tech tags, GitHub/Live links
- **Experience** – Timeline view with company, role, technologies
- **Education** – Degree, institution, grade tracking
- **Certifications** – With credential verification links
- **Messages** – Email inbox from contact form with read/unread tracking

---

## 🌐 Portfolio Website Sections

- **Hero** – Animated intro with profile image, CTAs
- **About** – Bio, contact info, stats
- **Skills** – Filterable by category with progress bars
- **Projects** – Grid with featured filter, GitHub/Live links
- **Experience** – Vertical timeline
- **Education** – Academic history
- **Certifications** – Grid with verify links
- **Contact** – Form that saves to database
- **Admin Button** – Redirects to Admin login page

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS |
| Admin UI | Lucide React, React Hook Form, React Hot Toast |
| HTTP | Axios |
| Backend | Spring Boot 3.2, Spring Data JPA |
| Database | PostgreSQL |
| ORM | Hibernate |
| Build | Maven |

Porftolio

<img width="940" height="448" alt="image" src="https://github.com/user-attachments/assets/2918391b-50c8-4500-96fb-13c0be1aa12c" />
<img width="940" height="447" alt="image" src="https://github.com/user-attachments/assets/eb93452d-3850-4484-b145-a4af03b9fa8f" />

Admin Pannel

<img width="940" height="441" alt="image" src="https://github.com/user-attachments/assets/ecacc023-cd84-4e81-98f5-921bada95b5e" />
<img width="940" height="435" alt="image" src="https://github.com/user-attachments/assets/e59beae0-c0a1-407f-892e-0bbdb0053270" />
<img width="940" height="336" alt="image" src="https://github.com/user-attachments/assets/3e3d5fbf-23fa-4b12-92cd-fcc2dd811ac5" />
<img width="940" height="448" alt="image" src="https://github.com/user-attachments/assets/a5032fbc-2405-4250-b7d5-7b74b6f5b50c" />
<img width="940" height="443" alt="image" src="https://github.com/user-attachments/assets/2d318eb1-82e2-4077-bf96-b922b73845db" />






