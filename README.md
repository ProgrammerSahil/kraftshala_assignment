Meeting Scheduler Backend
This is a small Express + TypeScript backend that lets a user create meetings on a calendar and makes sure no two meetings overlap for the same user.

the project uses
Runtime: Node.js + TypeScript
Framework: Express
ORM: Sequelize
Database: PostgreSQL or MySQL, controlled via .env

code organization: 
src/modules/meeting/index holds the user and meeting controllers and routers.
src/modules/meeting/interface contains the TypeScript types for users and meetings.
src/modules/meeting/dto is where request bodies and query params are parsed and validated.
src/modules/meeting/module defines the Sequelize models and associations.
src/modules/meeting/service contains the main business logic and database access.
src/routes wires feature routers into the Express app.
src/middlewares has the error‑handling middleware.
src/config handles environment and database configuration.
src/utils contains shared helpers such as custom error classes.


There are two tables: users and meetings.

A user has an id, name, email and timestamps.
A meeting belongs to a user and has a title, optional description, start_time, end_time and timestamps.
One user can have many meetings; each meeting belongs to exactly one user.
Rules for overlapping meetings
For a given user, a new or updated meeting is rejected if there is already a meeting where
existing.start_time < new.end_time and existing.end_time > new.start_time.
When that happens, the API responds with HTTP 409 and the message "Time slot is already booked for this user.".

Validation behaviour
The service checks that:

startTime is before endTime.
Required fields such as userId, title, startTime and endTime are present and well‑formed.
Errors come back as JSON with a clear message and, where relevant, extra details.
Getting the app running locally
Create a PostgreSQL or MySQL database.
Copy the example environment file and fill in your own values:
cp .env.example .env
In .env, set:

PORT for the HTTP port.
DB_DIALECT to postgres or mysql.
DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD.
On macOS with a local MySQL instance that only listens on a socket you can also set DB_SOCKET to something like /tmp/mysql.sock.
Install dependencies and start the development server:
npm install
npm run dev
On startup, Sequelize connects to the configured database and creates the users and meetings tables if they are not already present.

How to talk to the API
All endpoints return JSON. On error the format is:

{ "message": "Something went wrong", "details": null }
User endpoints
Create user – POST /users
Body: { "name": string, "email": string }
Returns 201 Created with the new user or a 4xx error if validation fails.

Get user – GET /users/:id
Returns 200 OK with the user, or 404 Not Found if the user does not exist.

Meeting endpoints
Create meeting – POST /meetings
Body:
{ "userId": number, "title": string, "description"?: string, "startTime": ISO string, "endTime": ISO string }
Returns 201 Created on success, 400 Bad Request for invalid input, 404 Not Found if the user does not exist, and 409 Conflict when the time slot is already taken.

List meetings – GET /meetings
Optional query parameters:
userId to filter by user, startDate and endDate (ISO strings) to filter by range.
Returns 200 OK with meetings ordered by startTime in ascending order.

Get meeting – GET /meetings/:id
Returns 200 OK with a meeting or 404 Not Found if it does not exist.

Update meeting – PUT /meetings/:id
Body: any subset of { "title", "description", "startTime", "endTime" }.
Returns 200 OK with the updated meeting or the same error codes as the create endpoint.

Delete meeting – DELETE /meetings/:id
Returns 204 No Content on success or 404 Not Found if the meeting does not exist.# kraftshala_assignment
