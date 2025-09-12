# Civic Reporting API Documentation

**Base URL:** http://localhost:5001 (This will change when you deploy)

---

### Authentication

| Method | Endpoint              | Description                      | Body                                              | Response                                |
| :----- | :-------------------- | :------------------------------- | :------------------------------------------------ | :-------------------------------------- |
| `POST` | `/api/auth/register`  | Register a new user.             | `{ "name", "email", "password" }`                 | `{ "success": true, "token": "..." }`   |
| `POST` | `/api/auth/login`     | Login an existing user.          | `{ "email", "password" }`                         | `{ "success": true, "token": "..." }`   |

---

### Issues

*All private routes require an `Authorization` header with a `Bearer Token`.*

| Method   | Endpoint                | Description                             | Auth?    | Body (form-data)                                       | Response                               |
| :------- | :---------------------- | :-------------------------------------- | :------- | :----------------------------------------------------- | :------------------------------------- |
| `GET`    | `/api/issues`           | Get all reported issues.                | Public   | -                                                      | `Array of issues`                      |
| `GET`    | `/api/issues/:id`       | Get a single issue by its ID.           | Public   | -                                                      | `Single issue object`                  |
| `GET`    | `/api/issues/myissues`  | Get issues for the logged-in user.      | Citizen  | -                                                      | `Array of user's issues`               |
| `POST`   | `/api/issues`           | Create a new issue.                     | Citizen  | `title`, `description`, `longitude`, `latitude`, `image` | `New issue object`                     |
| `PUT`    | `/api/issues/:id`       | Update an issue's status.               | Admin    | `{ "status": "in-progress" }` (JSON)                   | `Updated issue object`                 |
| `DELETE` | `/api/issues/:id`       | Delete an issue.                        | Admin    | -                                                      | `{ "success": true, "data": {} }`      |