# RESTful API Documentation

## Overview

This document provides complete API documentation for the Student Management System. All endpoints follow REST principles and implement proper HTTP methods for CRUD operations.

---

## Base URL

```
http://localhost:3000
```

## Authentication

Currently, the API does not require authentication. For production, implement JWT or OAuth2.

---

## HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Validation errors |
| 404 | Not Found - Resource doesn't exist |
| 500 | Internal Server Error - Server error |

---

## Endpoints

### 1. GET /students
**Description**: Retrieve all students

**Method**: GET  
**URL**: `/students`  
**Authentication**: None

**Response**:
```json
{
  "students": [
    {
      "_id": "63f7d1a2e4b0a1c2d3e4f5a1",
      "name": "John Doe",
      "email": "john@example.com",
      "rollNumber": "CS2024001",
      "course": "B.Tech Computer Science",
      "marks": 85,
      "phone": "9876543210",
      "address": "123 Main St",
      "city": "Mumbai",
      "state": "Maharashtra",
      "enrollmentDate": "2024-01-15T10:30:00.000Z",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    },
    {
      "_id": "63f7d1a2e4b0a1c2d3e4f5a2",
      "name": "Jane Smith",
      "email": "jane@example.com",
      "rollNumber": "CS2024002",
      "course": "B.Tech Electronics",
      "marks": 92,
      "phone": "9876543211",
      "address": "456 Oak Ave",
      "city": "Delhi",
      "state": "Delhi",
      "enrollmentDate": "2024-01-15T10:30:00.000Z",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

**Example Request**:
```bash
curl -X GET http://localhost:3000/students
```

---

### 2. GET /students/create
**Description**: Display form to create a new student

**Method**: GET  
**URL**: `/students/create`

**Response**: HTML form page

---

### 3. POST /students
**Description**: Create a new student record

**Method**: POST  
**URL**: `/students`  
**Content-Type**: `application/x-www-form-urlencoded` or `multipart/form-data`

**Request Body**:
```
name=John Doe
email=john@example.com
rollNumber=CS2024001
course=B.Tech Computer Science
marks=85
phone=9876543210
address=123 Main St
city=Mumbai
state=Maharashtra
```

**Required Fields**:
- `name` (string, min 2 characters)
- `email` (string, valid email format, unique)
- `rollNumber` (string, alphanumeric, unique)
- `course` (string)
- `phone` (string, 10 digits)
- `address` (string)
- `city` (string)
- `state` (string)

**Optional Fields**:
- `marks` (number, 0-100)

**Success Response** (302 Redirect):
```
Location: /students?message=Student added successfully
```

**Error Response** (400 Bad Request):
```html
<!-- Displays form with error messages -->
```

**Validation Rules**:
```
name: 
  - Required
  - Minimum 2 characters
  - Trimmed

email:
  - Required
  - Valid email format
  - Unique in database
  - Case-insensitive

rollNumber:
  - Required
  - Unique in database
  - Alphanumeric only (A-Z, 0-9)

course:
  - Required
  - Options: B.Tech Computer Science, B.Tech Electronics, etc.

marks:
  - Optional
  - Range: 0-100

phone:
  - Required
  - Exactly 10 digits
  - No special characters

address, city, state:
  - Required
  - Non-empty strings
```

**Example Request**:
```bash
curl -X POST http://localhost:3000/students \
  -d "name=John Doe" \
  -d "email=john@example.com" \
  -d "rollNumber=CS2024001" \
  -d "course=B.Tech Computer Science" \
  -d "marks=85" \
  -d "phone=9876543210" \
  -d "address=123 Main St" \
  -d "city=Mumbai" \
  -d "state=Maharashtra"
```

---

### 4. GET /students/:id
**Description**: Retrieve a specific student's details

**Method**: GET  
**URL**: `/students/:id`

**Parameters**:
- `id` (path, required): Student MongoDB ObjectId

**Response** (200 OK):
```json
{
  "student": {
    "_id": "63f7d1a2e4b0a1c2d3e4f5a1",
    "name": "John Doe",
    "email": "john@example.com",
    "rollNumber": "CS2024001",
    "course": "B.Tech Computer Science",
    "marks": 85,
    "phone": "9876543210",
    "address": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "enrollmentDate": "2024-01-15T10:30:00.000Z",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response** (404 Not Found):
```html
<!-- Student not found page -->
```

**Example Request**:
```bash
curl -X GET http://localhost:3000/students/63f7d1a2e4b0a1c2d3e4f5a1
```

---

### 5. GET /students/:id/edit
**Description**: Display form to edit a student

**Method**: GET  
**URL**: `/students/:id/edit`

**Parameters**:
- `id` (path, required): Student MongoDB ObjectId

**Response**: HTML form page with student data pre-filled

---

### 6. PUT /students/:id
**Description**: Update an existing student record

**Method**: PUT  
**URL**: `/students/:id`  
**Content-Type**: `application/x-www-form-urlencoded`

**Parameters**:
- `id` (path, required): Student MongoDB ObjectId

**Request Body**:
```
name=John Updated
email=john.updated@example.com
rollNumber=CS2024001
course=B.Tech Electronics
marks=90
phone=9876543210
address=789 New St
city=Bangalore
state=Karnataka
```

**Validation**: Same as POST /students

**Success Response** (302 Redirect):
```
Location: /students/:id?message=Student updated successfully
```

**Error Response** (400 Bad Request):
```html
<!-- Displays form with error messages -->
```

**Example Request**:
```bash
curl -X PUT http://localhost:3000/students/63f7d1a2e4b0a1c2d3e4f5a1 \
  -d "name=John Updated" \
  -d "marks=90" \
  -d "email=john.updated@example.com"
  # ... other fields
```

**Using Method Override (HTML Forms)**:
```html
<form action="/students/63f7d1a2e4b0a1c2d3e4f5a1?_method=PUT" method="POST">
  <input type="text" name="name" value="John Updated">
  <!-- other fields -->
  <button type="submit">Update</button>
</form>
```

---

### 7. DELETE /students/:id
**Description**: Delete a student record

**Method**: DELETE  
**URL**: `/students/:id`

**Parameters**:
- `id` (path, required): Student MongoDB ObjectId

**Success Response** (302 Redirect):
```
Location: /students?message=Student deleted successfully
```

**Error Response** (404 Not Found):
```html
<!-- Student not found page -->
```

**Example Request**:
```bash
curl -X DELETE http://localhost:3000/students/63f7d1a2e4b0a1c2d3e4f5a1
```

**Using Method Override (HTML Forms)**:
```html
<form action="/students/63f7d1a2e4b0a1c2d3e4f5a1?_method=DELETE" method="POST">
  <button type="submit" onclick="return confirm('Are you sure?')">Delete</button>
</form>
```

---

### 8. GET /students/search?query=
**Description**: Search students by name, email, or roll number

**Method**: GET  
**URL**: `/students/search`

**Query Parameters**:
- `query` (query, required): Search term (case-insensitive)

**Response** (200 OK):
```json
{
  "students": [
    {
      "_id": "63f7d1a2e4b0a1c2d3e4f5a1",
      "name": "John Doe",
      "email": "john@example.com",
      "rollNumber": "CS2024001",
      // ... other fields
    }
  ],
  "searchQuery": "John"
}
```

**Search Fields**:
- Name (partial match)
- Email (partial match)
- Roll Number (partial match)

**Case Sensitivity**: Case-insensitive search

**Example Requests**:
```bash
# Search by name
curl http://localhost:3000/students/search?query=John

# Search by email
curl http://localhost:3000/students/search?query=john@example.com

# Search by roll number
curl http://localhost:3000/students/search?query=CS2024
```

---

## Error Responses

### Validation Error (400 Bad Request)

```html
<!-- Error page with validation messages -->
<div class="alert alert-danger">
  <h5>Validation Errors:</h5>
  <ul>
    <li>Name must be at least 2 characters long</li>
    <li>Please provide a valid email address</li>
    <li>Phone number must be exactly 10 digits</li>
  </ul>
</div>
```

### Not Found Error (404)

```html
<!-- Student not found page -->
<h1>Error 404</h1>
<p>Student not found</p>
```

### Server Error (500)

```html
<!-- Server error page -->
<h1>Error 500</h1>
<p>Internal Server Error</p>
```

---

## RESTful Design Principles

### 1. Resource-Oriented URLs
- Endpoints identify **resources** (students), not **actions**
- Use **nouns**, not **verbs**

```
✅ Correct:
GET      /students         # Get all students
POST     /students         # Create student
GET      /students/:id     # Get specific student
PUT      /students/:id     # Update student
DELETE   /students/:id     # Delete student

❌ Incorrect:
GET      /getStudents
POST     /createStudent
GET      /getStudentById
POST     /updateStudent
GET      /deleteStudent
```

### 2. HTTP Methods for CRUD

| CRUD | HTTP Method | Endpoint | Idempotent? |
|------|-------------|----------|-------------|
| **C**reate | POST | `/students` | No |
| **R**ead | GET | `/students` or `/students/:id` | Yes |
| **U**pdate | PUT | `/students/:id` | Yes |
| **D**elete | DELETE | `/students/:id` | Yes |

**Idempotency**: An operation is idempotent if calling it multiple times produces the same result as calling it once.

### 3. Status Codes

- **2xx**: Success
  - 200 OK: Request successful
  - 201 Created: Resource created (rarely used in this app - redirects instead)
  - 204 No Content: Successful but no content to return

- **3xx**: Redirection
  - 302 Found: Redirect to another URL
  - 304 Not Modified: Resource hasn't changed

- **4xx**: Client Error
  - 400 Bad Request: Validation error
  - 401 Unauthorized: Authentication required
  - 404 Not Found: Resource doesn't exist

- **5xx**: Server Error
  - 500 Internal Server Error: Server error occurred

---

## Rate Limiting (Future Implementation)

For production, implement rate limiting:

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100                     // limit each IP to 100 requests per windowMs
});

app.use('/students', limiter);
```

---

## API Versioning (Future)

```
/api/v1/students
/api/v2/students
```

---

## Example: Complete API Flow

### Scenario: Create and Retrieve a Student

**1. Create Student**
```bash
curl -X POST http://localhost:3000/students \
  -d "name=Alice Johnson" \
  -d "email=alice@example.com" \
  -d "rollNumber=CS2024010" \
  -d "course=B.Tech Computer Science" \
  -d "marks=88" \
  -d "phone=9876543220" \
  -d "address=321 Elm St" \
  -d "city=Pune" \
  -d "state=Maharashtra"

# Response: 302 Redirect to /students?message=Student added successfully
```

**2. Get All Students**
```bash
curl -X GET http://localhost:3000/students

# Response: HTML page with all students in a table
```

**3. Get Specific Student**
```bash
curl -X GET http://localhost:3000/students/63f7d1a2e4b0a1c2d3e4f5a10

# Response: HTML page with student details
```

**4. Update Student**
```bash
curl -X PUT http://localhost:3000/students/63f7d1a2e4b0a1c2d3e4f5a10 \
  -d "marks=92" \
  -d "course=B.Tech Electronics"

# Response: 302 Redirect to /students/:id?message=Student updated successfully
```

**5. Delete Student**
```bash
curl -X DELETE http://localhost:3000/students/63f7d1a2e4b0a1c2d3e4f5a10

# Response: 302 Redirect to /students?message=Student deleted successfully
```

---

## Testing API with cURL

### Installation

**Linux/Mac**:
```bash
apt-get install curl  # Linux
brew install curl     # macOS
```

**Windows**: Install from https://curl.se/download.html

### Common cURL Options

```bash
-X              # Specify HTTP method (GET, POST, PUT, DELETE)
-d              # Send data in request body
-H              # Add header
-i              # Include response headers
-v              # Verbose (show request & response)
-L              # Follow redirects
```

### Testing Examples

```bash
# Get all students
curl -i http://localhost:3000/students

# Create student with validation
curl -i -X POST http://localhost:3000/students \
  -d "name=Test" \
  -d "email=invalid-email"

# Search students
curl -i "http://localhost:3000/students/search?query=John"

# Follow redirects
curl -iL -X POST http://localhost:3000/students \
  -d "name=New Student" \
  -d "email=new@example.com"
```

---

## Future Enhancements

1. **JSON API**: Return JSON instead of HTML
2. **Authentication**: JWT or OAuth2
3. **Rate Limiting**: Prevent abuse
4. **API Keys**: Limit access
5. **Pagination**: Handle large datasets
6. **Filtering**: Advanced search options
7. **Sorting**: Order results
8. **CORS**: Cross-origin requests
9. **API Documentation**: Swagger/OpenAPI
10. **Versioning**: API v1, v2, etc.

---

## Conclusion

This RESTful API follows industry standards and best practices for building scalable web services. The separation of concerns in MVC architecture makes it easy to extend and maintain.
