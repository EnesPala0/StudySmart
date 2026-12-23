# StudySmart — Project Report

**Team:** Enes Pala and Hasan  
**Milestone:** First working version — 23 December 2026

## 1. Introduction

University students often struggle to decide how much time to spend on each course. StudySmart is a web application that generates personalized daily study plans based on exam dates, course difficulty, knowledge level and available study time. It aims to make study planning simple and organized.

## 2. Related Work

- [Google Calendar](https://support.google.com/calendar/answer/2465776?hl=en): provides calendar-based event and task scheduling.
- [MyStudyLife](https://mystudylife.com/): helps students organize academic schedules, exams and assignments.

StudySmart focuses specifically on distributing available study time across courses using a transparent priority algorithm.

## 3. Requirements and Scope

### Functional requirements

- User registration and login.
- Add, view, edit and delete courses.
- Set exam dates, difficulty and knowledge levels (1–5).
- Enter available daily study time.
- Generate and save daily study plans.
- Mark study sessions as completed.
- View saved plans in a weekly calendar.

### Non-functional requirements

- Secure authentication with bcrypt, JWT and user-specific data access.
- Simple, responsive interface.
- Input validation and maintainable code structure.
- Reproducible PostgreSQL environment using Docker Compose.

### Scope

The first version allows one study plan per user per date. Courses with exams before the selected date are excluded. Soft-deleted courses remain accessible in previous plans. Plan editing and recreation, progress charts, Pomodoro timers and dark mode are outside the required first-version scope.

The backend and frontend have been integrated. The team conducted manual API tests with Postman and tested the integrated application through its web interface. The first working version supports authentication, course management, daily plan generation, session completion and a weekly calendar.

## 4. Design

### 4.1 System Architecture

The React frontend communicates with a Go/Gin REST API. Routes and middleware handle request routing and authentication, handlers validate requests, and services implement business logic. GORM connects the backend to PostgreSQL.

![StudySmart system architecture](docs/images/architecture.png)

### 4.2 Database Design

The database contains four main entities: User, Course, StudyPlan and StudySession. Each user can own multiple courses and plans. Each plan can contain multiple study sessions, and each session belongs to one course.

![StudySmart database relationships](docs/images/database-design.png)

PK = Primary Key; FK = Foreign Key. A unique index on user ID and plan date prevents duplicate daily plans. A database transaction saves plans and their sessions together.

### 4.3 Priority Algorithm

The backend calculates each eligible course's priority and study duration:

    Priority = 30 / (days + 1) + 3 × difficulty + 2 × (5 − knowledge)
    Study Minutes = Daily Minutes × Course Priority / Total Priority

Courses with closer exams, higher difficulty or lower knowledge receive more weight. Fractional minutes are rounded down and leftover minutes are distributed by largest fractional remainder.

For example, the application's 180-minute plan on 23 December 2026 allocated 49 minutes to Software Engineering, 48 minutes to Computer Architecture and 83 minutes to Operating Systems. The allocated time sums to 180 minutes.

![Generated daily study plan](docs/screenshots/studyplanner.png)

The API endpoints and request formats are documented in [docs/api.md](docs/api.md).
