# StudySmart

StudySmart helps university students organize their courses and distribute daily study time based on exam dates, course difficulty and current knowledge level.

![StudySmart dashboard](docs/screenshots/dashboard.png)

## Features

- User registration and login with JWT authentication.
- Add, view, edit and delete courses.
- Generate and save a daily study plan using a priority algorithm.
- Mark study sessions as completed.
- View daily progress on the dashboard and saved sessions in a weekly calendar.

## Technology Stack

| Part | Technology |
| --- | --- |
| Frontend | React, Vite, React Router |
| Backend | Go, Gin, GORM |
| Database | PostgreSQL 17 |
| Authentication | JWT, bcrypt |
| Tools | Docker Compose, Git, GitHub, Postman |

## Installation and Running Locally

### Prerequisites

- Git
- Go 1.27.4 (see `backend/go.mod`)
- Node.js 22.12 or a compatible newer version, with npm
- Docker Desktop or Docker Engine with Docker Compose

Docker runs PostgreSQL. The backend and frontend run locally. Start Docker Desktop before continuing.

### 1. Clone the repository

```sh
git clone https://github.com/EnesPala0/StudySmart.git
cd StudySmart
```

### 2. Configure environment variables

From the project root, create the two local environment files. If they already exist, do not overwrite them.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
Copy-Item frontend/.env.example frontend/.env
```

**macOS / Linux:**

```sh
cp .env.example .env
cp frontend/.env.example frontend/.env
```

In the root `.env`, set your own database password and JWT secret. Generate a random secret using Node.js:

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Copy the output into `JWT_SECRET` in the root `.env`. Keep the default local configuration below:

| Variable | Value |
| --- | --- |
| APP_PORT | 8080 |
| APP_ENV | development |
| DB_HOST | localhost |
| DB_PORT | 5433 |
| DB_USER | studysmart |
| DB_PASSWORD | Your chosen password |
| DB_NAME | studysmart |
| JWT_SECRET | Your generated secret |

The `frontend/.env` file should contain:

```dotenv
VITE_API_URL=http://localhost:8080/api
```

Never commit actual passwords, JWT secrets or local environment files. Only the example files should be tracked.

### 3. Start PostgreSQL

From the project root:

```sh
docker compose up -d
docker compose ps
```

PostgreSQL is exposed on local port 5433. The named Docker volume preserves records between restarts.

### 4. Start the backend

Open a terminal in the project root:

```sh
cd backend
go mod download
go run ./cmd/api
```

GORM automatically creates or updates the database tables. Keep this terminal running.

Check the API at [http://localhost:8080/api/health](http://localhost:8080/api/health).

### 5. Start the frontend

Open another terminal in the project root:

```sh
cd frontend
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

If Windows PowerShell blocks npm scripts, use `npm.cmd ci` and `npm.cmd run dev` instead. Restart Vite after changing its environment file.

### 6. Use StudySmart

1. Create an account and sign in.
2. Add courses with upcoming exam dates, difficulty and knowledge levels.
3. Enter your available study time in hours (for example, 3 hours).
4. Generate today's plan. Each user can create one plan per date.
5. Mark completed sessions on the dashboard and view the weekly calendar.

### Stop the application

Stop the frontend and backend with Ctrl+C, then run from the project root:

```sh
docker compose down
```

Do not add `-v` unless you intend to delete the database data.

## Screenshots

### Study Planner

![Study Planner](docs/screenshots/studyplanner.png)

### Weekly Calendar

![Weekly Calendar](docs/screenshots/weeklycalendar.png)

Other screens: [My Courses](docs/screenshots/mycourses.png) · [Login](docs/screenshots/login.png) · [Register](docs/screenshots/register.png).

## Project Structure

```text
StudySmart/
├── backend/          # Go REST API
├── frontend/         # React interface
├── docs/
│   ├── images/       # Architecture and database diagrams
│   └── screenshots/  # Application screenshots
├── postman/          # API requests
├── .env.example
├── docker-compose.yml
├── README.md
└── Report.md
```

## Documentation

- [API documentation](docs/api.md)
- [Requirements](docs/requirements.md)
- [Project report](Report.md)

## Troubleshooting

- Database connection error: check Docker, port 5433 and the root environment values. Existing volumes retain the original database credentials.
- API connection error: ensure the backend is running on port 8080 and the frontend environment URL is correct.
- CORS error: use the frontend address http://localhost:5173.
- Plan already exists: only one plan per user per date is allowed.

## Team

- Enes Pala — Backend, database and API development
- Hasan — Frontend development and API integration
