# Assignment 1 — Tasks API

- Full name: YOUR FULL NAME
- Group: YOUR GROUP
- Last digit of student ID: 0
- Variant: 0 (Tasks)

A REST-style JSON API built with pure Node.js (CommonJS).
Data is persisted in data/tasks.json.

## Install and run
Requires Node.js 22 or newer.

```bash
npm install
npm start
npm run dev
```

Run only one start command at a time. Default port: 3000.
Use Ctrl+C to stop.

## Endpoints

Set ID to a real task id from GET /api/tasks. Examples below use POSIX shell syntax. In Windows CMD use double quotes and escape inner JSON quotes.

| Method | Endpoint | curl example |
|---|---|---|
| GET | / | `curl http://localhost:3000/` |
| GET | /api/tasks | `curl http://localhost:3000/api/tasks` |
| GET | /api/tasks/:id | `curl http://localhost:3000/api/tasks/ID` |
| POST | /api/tasks | `curl -X POST http://localhost:3000/api/tasks -H 'Content-Type: application/json' -d '{"title":"Study","status":"todo"}'` |
| PUT | /api/tasks/:id | `curl -X PUT http://localhost:3000/api/tasks/ID -H 'Content-Type: application/json' -d '{"title":"Study","status":"in-progress"}'` |
| PATCH | /api/tasks/:id | `curl -X PATCH http://localhost:3000/api/tasks/ID -H 'Content-Type: application/json' -d '{"status":"done"}'` |
| DELETE | /api/tasks/:id | `curl -X DELETE http://localhost:3000/api/tasks/ID` |

Filter: `curl 'http://localhost:3000/api/tasks?status=done'`.

## Testing
Import postman/assignment1.postman_collection.json into Postman.
Run the requests in order from 1 to 12. The create request saves the new task ID used by PUT, PATCH, and DELETE. The collection includes four error cases and one filter request.

## AI usage
ChatGPT was used to generate an initial implementation, sample data, Postman collection, documentation, and explain the code. The student should review, run, and understand the project before submission.
