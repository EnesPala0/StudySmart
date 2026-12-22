# StudySmart API

Base URL: `http://localhost:8080/api`

This document describes the backend contract for the frontend integration. Examples are illustrative; IDs, dates and tokens will differ in real responses. Request and response bodies use JSON.

## General conventions

- For routes marked protected, send `Authorization: Bearer <token>`, using the token returned by login.

- For JSON requests, send `Content-Type: application/json`.

- Send dates as `YYYY-MM-DD`. Date fields in responses are serialized as Go timestamps, e.g. `2026-12-23T00:00:00Z`. For date-only display, preserve the calendar date instead of converting it to a different time zone.

- All durations in the API are integer minutes. If the UI accepts hours and minutes, send `hours * 60 + minutes`. Maximum daily time: 1440 minutes.

- The server derives the user ID from JWT. Do not send a user ID to choose the owner of a record.

- Login tokens expire after one hour under the current implementation.

- The current local backend CORS configuration allows `http://localhost:5173`.

## Endpoint overview

| Method | Path | Protected | Success |
| - | - | - | - |
| GET | /health | No | 200 |
| POST | /auth/register | No | 201 |
| POST | /auth/login | No | 200 |
| GET | /auth/check | Yes | 200 |
| POST | /courses | Yes | 201 |
| GET | /courses | Yes | 200 |
| GET | /courses/\:id | Yes | 200 |
| PUT | /courses/\:id | Yes | 200 |
| DELETE | /courses/\:id | Yes | 200 |
| POST | /plans/generate | Yes | 201 |
| GET | /plans | Yes | 200 |
| GET | /plans/\:id | Yes | 200 |
| PATCH | /sessions/\:id/complete | Yes | 200 |

All paths in the table are relative to the base URL.

## 1. Health

### GET /health

No request body.

```json
{
  "status": "ok",
  "app": "StudySmart"
}
```

## 2. Authentication

### POST /auth/register

Request:

```json
{
  "name": "Example Student",
  "email": "student@example.com",
  "password": "ExamplePassword123"
}
```

Required fields: name (maximum 100 characters), valid email, password (minimum 8 characters and maximum 72 bytes). Use test credentials only.

Success — 201 Created:

```json
{
  "id": 1,
  "name": "Example Student",
  "email": "student@example.com",
  "created_at": "2026-12-22T12:00:00Z"
}
```

Errors: 400 invalid registration data, 409 email already exists. Registration does not return a token; log in next. Password hashes are never included in the response.

### POST /auth/login

Request:

```json
{
  "email": "student@example.com",
  "password": "ExamplePassword123"
}
```

Success — 200 OK:

```json
{
  "token": "<JWT returned by backend>",
  "user": {
    "id": 1,
    "name": "Example Student",
    "email": "student@example.com",
    "created_at": "2026-12-22T12:00:00Z"
  }
}
```

Errors: 400 invalid login data, 401 invalid credentials. Use the returned token for subsequent protected requests.

### GET /auth/check

Protected; no body.

Success — 200 OK:

```json
{
  "userID": 1
}
```

Error: 401 missing, invalid or expired token.

## 3. Courses

All course routes are protected and scoped to the authenticated user.

### POST /courses

Request:

```json
{
  "name": "Operating Systems",
  "exam_date": "2027-01-15",
  "difficulty": 4,
  "knowledge_level": 2
}
```

All four fields are required. Name must be nonblank and at most 100 characters. Both levels must be integers from 1 through 5. The exam date must be valid.

Success — 201 Created:

```json
{
  "id": 5,
  "user_id": 1,
  "name": "Operating Systems",
  "exam_date": "2027-01-15T00:00:00Z",
  "difficulty": 4,
  "knowledge_level": 2,
  "created_at": "2026-12-22T12:00:00Z",
  "updated_at": "2026-12-22T12:00:00Z"
}
```

Error: 400 invalid course data or name.

### GET /courses

Returns an array of course objects, or `[]` if there are no active courses. Soft-deleted courses are excluded.

### GET /courses/\:id

Example: `GET /courses/5`.

Returns one course object. Errors: 400 invalid ID, 404 not found or belongs to another user.

### PUT /courses/\:id

Send the same four fields as the create request, with the new values. Returns the updated course object with status 200. Errors: 400 invalid ID/data, 404 not found or belongs to another user.

### DELETE /courses/\:id

No body. Courses are soft-deleted to keep previous study plan references.

Success — 200 OK:

```json
{
  "message": "Course deleted successfully"
}
```

Errors: 400 invalid ID, 404 not found or belongs to another user.

## 4. Study plans

All plan routes are protected.

### POST /plans/generate

Request:

```json
{
  "date": "2026-12-23",
  "total_minutes": 120
}
```

The backend retrieves the user's active courses and allocates the available time. The selected date is required and total_minutes must be an integer from 1 to 1440. Exams before the plan date are excluded; exams on the selected day are eligible.

Success — 201 Created (illustrative plan for one eligible course):

```json
{
  "id": 4,
  "user_id": 1,
  "date": "2026-12-23T00:00:00Z",
  "total_minutes": 120,
  "created_at": "2026-12-22T12:00:00Z",
  "updated_at": "2026-12-22T12:00:00Z",
  "sessions": [
    {
      "id": 1,
      "study_plan_id": 4,
      "course_id": 5,
      "planned_minutes": 120,
      "is_completed": false,
      "completed_at": null,
      "created_at": "2026-12-22T12:00:00Z",
      "updated_at": "2026-12-22T12:00:00Z",
      "course": {
        "id": 5,
        "user_id": 1,
        "name": "Operating Systems",
        "exam_date": "2027-01-15T00:00:00Z",
        "difficulty": 4,
        "knowledge_level": 2,
        "created_at": "2026-12-22T12:00:00Z",
        "updated_at": "2026-12-22T12:00:00Z"
      }
    }
  ]
}
```

Errors:

- 400: invalid input, no active courses, or no eligible courses.

- 409: a plan already exists for this user's selected date.

The UI should display the error and offer to view the existing plan instead of attempting to silently overwrite it.

### GET /plans

Returns an array of the authenticated user's plans, including sessions and their course objects. Results are ordered by date ascending. An empty result is `[]`.

Optional query parameters:

| Parameter | Format | Purpose |
| - | - | - |
| from | YYYY-MM-DD | Inclusive beginning of the range |
| to | YYYY-MM-DD | Inclusive end of the range |

Weekly calendar example:

```http
GET /api/plans?from=2026-12-21&to=2026-12-27
```

Both bounds are optional. Error: 400 for invalid date format or a beginning date later than the end date.

### GET /plans/\:id

Example: `GET /plans/4`.

Returns one complete plan object including its sessions and course information. Errors: 400 invalid ID, 404 not found or belongs to another user.

For historic plans, the nested course information may reference a soft-deleted course. If a course is renamed, the current name is returned rather than a historical snapshot.

## 5. Study sessions

### PATCH /sessions/\:id/complete

Example: `PATCH /sessions/1/complete`.

Protected; no request body. Marks the selected session as completed and records the completion timestamp. The ID is the session ID, not the plan ID or course ID.

Success — 200 OK (abbreviated response):

```json
{
  "id": 1,
  "study_plan_id": 4,
  "course_id": 5,
  "planned_minutes": 120,
  "is_completed": true,
  "completed_at": "2026-12-23T12:00:00Z",
  "course": {
    "id": 5,
    "name": "Operating Systems"
  }
}
```

A repeated completion request for an already completed session returns its existing record. Undoing completion is not supported by this version.

Errors: 400 invalid ID, 404 session not found or belongs to another user.

## 6. HTTP status and error handling

Errors are returned as JSON objects with an error message:

```json
{
  "error": "a study plan already exists for this date"
}
```

| Status | Meaning / frontend action |
| - | - |
| 200 | Read, update, delete or complete succeeded |
| 201 | Record created successfully |
| 400 | Invalid input or plan cannot be generated; show the message |
| 401 | Invalid credentials, missing/expired token; prompt login when applicable |
| 404 | Record not found or inaccessible |
| 409 | Duplicate email or duplicate daily plan; show the message |
| 500 | Unexpected backend error; display a generic error |

## 7. Example frontend request

```javascript
const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:8080/api";

const response = await fetch(baseUrl + "/courses", {
  headers: { Authorization: "Bearer " + token }
});

const data = await response.json();

if (!response.ok) {
  throw new Error(data.error || "Request failed");
}
```

The example assumes `token` contains the JWT already obtained from login. Never hard-code a real token in source or commit it to GitHub.

For the UI, display course names from `session.course.name` and derive completed planned minutes by summing the `planned_minutes` of completed sessions. Do not interpret planned minutes as measured time spent.
