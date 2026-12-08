# Day 06 – Asynchronous JavaScript & Fetch API

## Overview

Day 06 focuses on understanding asynchronous JavaScript and working with external APIs using the Fetch API.

Asynchronous programming allows JavaScript to perform operations such as API requests without blocking the main execution thread.

**Project:** API-Powered User Directory

**API:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/users)

## Learning Objectives

- Understand synchronous and asynchronous JavaScript.
- Understand the Call Stack and Event Loop.
- Learn Promise states and Promise chaining.
- Work with `then()`, `catch()`, and `finally()`.
- Understand `async` and `await`.
- Fetch data from external APIs.
- Handle HTTP errors using `response.ok`.
- Convert API responses into JSON.
- Implement loading, success, and error states.
- Handle failed API requests gracefully.

## Concepts Covered

| Concept | Description |
|---|---|
| Call Stack | Executes JavaScript functions |
| Event Loop | Coordinates asynchronous callbacks |
| Promise | Represents an eventual asynchronous result |
| async/await | Simplifies asynchronous code |
| Fetch API | Makes HTTP requests |
| response.ok | Checks HTTP success status |
| response.json() | Parses the response body as JSON |
| try/catch | Handles asynchronous errors |
| finally | Executes cleanup logic after settlement |

## Project Features

1. Fetch users from JSONPlaceholder API.
2. Display user information dynamically.
3. Show a loading message while fetching data.
4. Display user name, email, and company.
5. Handle API and network errors.
6. Provide a retry option when the request fails.
7. Display a message when no users are available.

## Project Structure

```text
day-06-user-directory/
│
├── index.html
├── style.css
├── userDirectory.js
└── README.md
```

## API Integration

**Endpoint:**

```text
https://jsonplaceholder.typicode.com/users
```

**HTTP Method:** GET

The application uses the Fetch API to retrieve user information from the external endpoint.

### API Execution Flow

1. User opens the application.
2. JavaScript initiates the API request.
3. Loading message is displayed.
4. Fetch receives the API response.
5. HTTP response status is validated.
6. Response data is converted into JSON.
7. User information is rendered dynamically.
8. Errors are handled using try/catch.

## Key JavaScript Implementation

```javascript
async function fetchUsers() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const users = await response.json();

        renderUsers(users);

    } catch (error) {
        console.error("Failed to fetch users:", error);
    }
}
```

## Important Learning Points

- `fetch()` returns a Promise.
- HTTP errors such as 404 and 500 do not normally reject the Fetch Promise.
- `response.ok` checks whether the HTTP status is between 200 and 299.
- `response.json()` also returns a Promise.
- `await` pauses the current async function's continuation, not the entire JavaScript thread.
- An `async` function always returns a Promise.
- Errors can be handled using try/catch.

## Testing Scenarios

- [ ] Successfully fetch and display users.
- [ ] Display loading state during API requests.
- [ ] Handle network failures.
- [ ] Handle non-success HTTP responses.
- [ ] Handle invalid JSON responses.
- [ ] Handle empty API responses.
- [ ] Verify retry functionality.
- [ ] Ensure there are no unhandled Promise rejections.

## Interview Preparation

Topics covered for a Frontend Developer with approximately 3 years of experience:

- Synchronous vs Asynchronous JavaScript.
- Call Stack and Event Loop.
- Microtask Queue and Task Queue.
- Promise lifecycle.
- Promise chaining.
- async/await execution flow.
- Fetch API and HTTP response handling.
- Promise.all() vs Promise.allSettled().
- Error handling and AbortController.
- Handling concurrent API requests.

## Day 06 Deliverable

**API-Powered User Directory**

A vanilla JavaScript application that retrieves external user data, renders it dynamically, and manages loading, success, and error states.

---

**Learning Path:** JavaScript Fundamentals → Arrays & Objects → Array Methods → DOM & Events → Asynchronous JavaScript & Fetch API