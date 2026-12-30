# JSONPlaceholder API Automation Testing

## Project Overview

This project contains API automation test scripts developed using **Playwright and JavaScript** to test JSONPlaceholder REST APIs.

The objective of this project is to practice API automation testing and understand different HTTP methods, API requests, response validation, and status-code verification.

## Technologies Used

- JavaScript
- Playwright
- Node.js
- JSONPlaceholder REST API
- Visual Studio Code

## API Test Scripts

| No. | Test File | HTTP Method |
|---|---|---|
| 1 | getApi.spec.js | GET |
| 2 | postApi.spec.js | POST |
| 3 | putApi.spec.js | PUT |
| 4 | deleteApi.spec.js | DELETE |

## API URL

https://jsonplaceholder.typicode.com/

## Installation and Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Run All JSONPlaceholder API Tests

```bash
npx playwright test tests/jsonplaceholder/ --workers=1
```

### 3. Run Tests in Chromium

```bash
npx playwright test tests/jsonplaceholder/ --project=chromium --workers=1
```

### 4. Run Individual Test Files

**GET API**

```bash
npx playwright test tests/jsonplaceholder/getApi.spec.js
```

**POST API**

```bash
npx playwright test tests/jsonplaceholder/postApi.spec.js
```

**PUT API**

```bash
npx playwright test tests/jsonplaceholder/putApi.spec.js
```

**DELETE API**

```bash
npx playwright test tests/jsonplaceholder/deleteApi.spec.js
```

## Concepts Practiced

- REST API Testing
- HTTP Methods (GET, POST, PUT, DELETE)
- Sending API requests using Playwright
- Validating response status codes
- Validating JSON response bodies
- API request and response handling
- Automated test execution

## Author

**Rohit Patil**

GitHub: https://github.com/Patilrohit21

LinkedIn: https://www.linkedin.com/in/rohit-patil-5a4080254/

## Conclusion

This project demonstrates my practical understanding of API Automation Testing using Playwright and JavaScript. It helped me gain hands-on experience with REST API requests and response validation.

