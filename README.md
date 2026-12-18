# Smart Classroom Management System

## Description

Smart Classroom Management System is a full-stack web application for managing common classroom and academic administration data. The frontend is implemented with static HTML, CSS, and JavaScript, while the backend exposes RESTful APIs with Java 17 and Spring Boot. Data is stored in PostgreSQL through Spring Data JPA.

## Project Overview

The system provides separate management pages for students, teachers, courses, timetables, attendance, assignments, exams, results, classrooms, notifications, leave requests, reports, and application settings. Most pages support adding, listing, editing, and deleting records through backend REST APIs. The reports page aggregates data from several modules and displays summary cards, tables, department filtering, Chart.js graphs, and browser printing.

## Technologies Used

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript
- Chart.js CDN
- Browser `localStorage`

### Backend
- Java 17
- Spring Boot 3.5.15
- Spring Web
- Spring Data JPA
- Spring Validation
- Lombok
- PostgreSQL JDBC
- Maven / Maven Wrapper
- Spring Boot DevTools

## Actual Modules

| Module | Available operations |
|---|---|
| Dashboard | Module navigation, logout, basic displayed summary counts |
| Login | Frontend role selection and username/password form |
| Students | Create, view, search, edit, and delete student records |
| Teachers | Create, view, search, edit, and delete teacher records |
| Courses | Create, view, search, edit, and delete course records |
| Timetable | Create, view, search, edit, and delete timetable entries |
| Attendance | Create, view, edit, delete, and filter attendance records |
| Assignments | Create, view, edit, delete, and search assignment records |
| Exam Management | Create, view, edit, delete, and search exams |
| Result Management | Create, view, edit, delete, and search results |
| Classroom Management | Create, view, edit, delete, and search classrooms |
| Notifications | Create, view, edit, delete, and search notifications |
| Leave Management | Create, view, edit, delete, search, and filter leave requests |
| Reports | Load module totals, filter by department, view module records, display charts, generate a report notification, and print |
| Settings | Save profile, theme, password, and notification preferences in browser storage |
| Users | Backend user create, list, get-by-ID, and delete operations |

## Features and Functionalities

- Role selection for Admin, Teacher, and Student on the login page
- Client-side login validation and navigation to the dashboard
- Dashboard cards for major classroom modules
- REST API-backed CRUD forms and record tables
- Search and module-specific filters for student, teacher, course, timetable, attendance, assignment, exam, result, classroom, notification, and leave data
- Attendance filtering by Present, Absent, and OD status
- Leave status updates for pending, approved, and rejected requests
- Report totals for students, teachers, attendance, assignments, exams, results, classrooms, notifications, leaves, and courses
- Department-based report filtering
- Chart-based module analysis through Chart.js
- Browser print support for reports
- Light, dark, and green settings themes
- Settings persistence using browser `localStorage`

The login page is currently a frontend demonstration: it checks that a role, username, and password are supplied and stores the role and username in `localStorage`. It does not call the backend authentication or validate credentials against the `users` table.

## Project Folder Structure

```text
SMART CLASSROOM MANAGEMENT/
|-- README.md
|-- frontend/
|   |-- login.html
|   |-- dashboard.html
|   |-- students.html
|   |-- teachers.html
|   |-- courses.html
|   |-- timetable.html
|   |-- attendance.html
|   |-- assignments.html
|   |-- exam.html
|   |-- results.html
|   |-- classroom.html
|   |-- notifications.html
|   |-- leave.html
|   |-- reports.html
|   |-- settings.html
|   |-- css/
|   |   |-- style.css
|   |   |-- dashboard.css
|   |   |-- students.css
|   |   |-- teacher.css
|   |   |-- course.css
|   |   |-- timetable.css
|   |   |-- attendance.css
|   |   |-- assignments.css
|   |   |-- exam.css
|   |   |-- results.css
|   |   |-- classroom.css
|   |   |-- notifications.css
|   |   |-- leave.css
|   |   |-- reports.css
|   |   `-- settings.css
|   `-- js/
|       |-- script.js
|       |-- dashboard.js
|       |-- students.js
|       |-- teacher.js
|       |-- course.js
|       |-- timetable.js
|       |-- attendance.js
|       |-- assignments.js
|       |-- exam.js
|       |-- results.js
|       |-- classroom.js
|       |-- notifications.js
|       |-- leave.js
|       |-- reports.js
|       `-- settings.js
`-- backend/
    `-- smartclassroom/
        |-- pom.xml
        |-- mvnw
        |-- mvnw.cmd
        `-- src/
            |-- main/
            |   |-- java/com/smartclassroom/
            |   |   |-- SmartclassroomApplication.java
            |   |   |-- controller/
            |   |   |-- service/
            |   |   |-- repository/
            |   |   `-- model/
            |   `-- resources/
            |       `-- application.properties
            `-- test/
                `-- java/com/smartclassroom/
                    `-- SmartclassroomApplicationTests.java
```

## Database Details

The backend is configured for PostgreSQL:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/smartclassroom
spring.datasource.username=postgres
spring.datasource.password=1234
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=8080
```

Hibernate JPA entities create or update the following application tables:

| Entity | PostgreSQL table |
|---|---|
| Student | `students` |
| Teacher | `teacher` |
| Course | `courses` |
| Timetable | `timetable` |
| Attendance | `attendance` |
| Assignment | `assignments` |
| Exam | `exams` |
| Result | `results` |
| Classroom | `classrooms` |
| Notification | `notifications` |
| Leave | `leave_management` |
| Report | `reports` |
| User | `users` |

`spring.jpa.hibernate.ddl-auto=update` allows Hibernate to update the schema from the JPA entity definitions when the application starts.

## Backend Setup and Running

### Prerequisites
- Java 17 or later
- PostgreSQL
- Maven, or use the included Maven Wrapper

### 1. Create the database

Create a PostgreSQL database named `smartclassroom`:

```sql
CREATE DATABASE smartclassroom;
```

### 2. Configure the connection

Verify or update the PostgreSQL username and password in:

```text
backend/smartclassroom/src/main/resources/application.properties
```

The checked-in configuration uses the PostgreSQL username `postgres`, password `1234`, and port `5432`.

### 3. Start the backend

On Windows:

```bat
cd backend\smartclassroom
mvnw.cmd spring-boot:run
```

Or, when Maven is installed:

```bat
cd backend\smartclassroom
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

Run the configured Spring test with:

```bat
mvnw.cmd test
```

### REST API Base Paths

| Module | Base URL |
|---|---|
| Users | `http://localhost:8080/api/users` |
| Students | `http://localhost:8080/api/students` |
| Teachers | `http://localhost:8080/api/teachers` |
| Courses | `http://localhost:8080/api/courses` |
| Timetable | `http://localhost:8080/api/timetable` |
| Attendance | `http://localhost:8080/api/attendance` |
| Assignments | `http://localhost:8080/api/assignments` |
| Exams | `http://localhost:8080/api/exams` |
| Results | `http://localhost:8080/api/results` |
| Classrooms | `http://localhost:8080/api/classrooms` |
| Notifications | `http://localhost:8080/api/notifications` |
| Leaves | `http://localhost:8080/api/leaves` |
| Reports | `http://localhost:8080/api/reports` |

Except for the user endpoints, the resource controllers provide list, get-by-ID, create, update, and delete operations.

## Frontend Setup and Running

The frontend is a static HTML/CSS/JavaScript application and does not require npm or a JavaScript package build.

### Option 1: VS Code Live Server

1. Open the project root in VS Code.
2. Install a Live Server extension if it is not already available.
3. Right-click `frontend/login.html`.
4. Select **Open with Live Server**.

### Option 2: Python Static Server

From the project root:

```bat
cd frontend
python -m http.server 5500
```

Open:

```text
http://localhost:5500/login.html
```

The frontend JavaScript sends requests to `http://localhost:8080`, so the Spring Boot backend must be running for API-backed modules.

## Future Enhancements

The following enhancements are possible improvements and are not currently implemented:

- Backend-validated login and role-based authorization
- Password encryption and secure session management
- Server-side CRUD support for settings rather than browser-only storage
- Pagination and server-side search
- Attendance and assignment file uploads
- Email or push notifications
- Export of reports to PDF or spreadsheet formats
- Responsive and accessibility-focused UI improvements
- Automated unit and integration tests for frontend and backend modules
- Environment-specific database and API configuration
