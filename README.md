# 🎓 Student Service Portal

A simple full-stack **Student Service Portal** designed to provide students with easy access to essential college-related services from a single platform.

The portal provides information about student services such as **Bus Pass, Scholarships, and Certificates**, includes a contact/message system, and provides an **Admin Dashboard** where submitted student messages can be viewed.

The project demonstrates the integration of a frontend built with **HTML, CSS, and JavaScript** with a backend powered by **Node.js and Express.js**.

---

## 📌 Table of Contents

* [About the Project](#-about-the-project)
* [Features](#-features)
* [Tech Stack](#-tech-stack)
* [Project Structure](#-project-structure)
* [Pages](#-pages)
* [Backend API](#-backend-api)
* [Data Storage](#-data-storage)
* [Getting Started](#-getting-started)
* [Running the Project](#-running-the-project)
* [API Endpoints](#-api-endpoints)
* [Application Workflow](#-application-workflow)
* [Future Enhancements](#-future-enhancements)

---

# 📖 About the Project

The **Student Service Portal** is a web-based application created to simplify access to common student services.

Instead of students having to search for information across multiple places, the portal provides a centralized interface where students can:

* Explore available student services
* Learn about the portal
* Contact the administration
* Submit queries or messages
* Access a login interface
* View student messages through an admin page

The project uses a simple client-server architecture where the frontend communicates with the Express.js backend using REST APIs.

---

# ✨ Features

## 🏠 Home Page

The Home page acts as the main entry point of the Student Service Portal.

It provides navigation to different sections of the application.

---

## 👨‍🎓 Student Services

Students can view the services currently available through the portal.

The backend currently provides three main services:

### 🚌 Bus Pass

Allows students to access information related to transport-pass services.

### 🎓 Scholarship

Provides information about financial-support and scholarship services.

### 📜 Certificates

Provides information related to requesting official student documents and certificates.

---

# ℹ️ About Page

The About page retrieves information dynamically from the backend.

The frontend sends a request to:

```text
/api/about
```

The backend returns information describing the purpose of the portal.

---

# 📞 Contact Page

The Contact page allows users to send messages to the portal.

Students can enter:

* Name
* Email
* Message

The data is sent to the backend using a `POST` request.

Example:

```text
POST /api/messages
```

After successful submission, the message is stored in the application's JSON database.

---

# 👨‍💼 Admin Dashboard

The portal includes an Admin page for viewing messages submitted through the Contact form.

The dashboard displays:

* Total number of messages
* Student/user name
* Email address
* Submitted message

The messages are retrieved from the backend using:

```text
GET /api/messages
```

---

# 🔐 Login Page

The project contains a dedicated login page that can be extended to support authentication.

Future versions can connect the login interface to:

* Student accounts
* Admin accounts
* Database authentication
* Role-based authorization

---

# 🛠️ Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript
* Fetch API
* DOM Manipulation

## Backend

* Node.js
* Express.js

## Data Storage

* JSON
* Node.js File System (`fs`)

## Development Tools

* npm
* Git
* Visual Studio Code

---

# 🏗️ Architecture

The application follows a simple client-server architecture:

```text
                USER
                  │
                  ▼
        ┌───────────────────┐
        │     Frontend      │
        │ HTML + CSS + JS   │
        └─────────┬─────────┘
                  │
             Fetch API
                  │
                  ▼
        ┌───────────────────┐
        │   Express Server  │
        │      Node.js      │
        └─────────┬─────────┘
                  │
          REST API Routes
                  │
                  ▼
        ┌───────────────────┐
        │   messages.json   │
        │   Data Storage    │
        └───────────────────┘
```

---

# 📂 Project Structure

```text
student-portal-thrisha-development/
│
├── backend/
│   │
│   ├── database/
│   │   └── messages.json
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   │
│   ├── css/
│   │   └── styles.css
│   │
│   ├── js/
│   │   └── app.js
│   │
│   ├── home.html
│   ├── about.html
│   ├── services.html
│   ├── contact.html
│   ├── login.html
│   └── admin.html
│
└── README.md
```

---

# 📄 Pages

The Student Service Portal contains the following pages:

| Page            | Description                         |
| --------------- | ----------------------------------- |
| `home.html`     | Main landing page                   |
| `about.html`    | Information about the portal        |
| `services.html` | Displays available student services |
| `contact.html`  | Allows users to submit messages     |
| `login.html`    | Login interface                     |
| `admin.html`    | Displays submitted messages         |

---

# ⚙️ Backend API

The backend is implemented using **Express.js**.

The main server file is:

```text
backend/server.js
```

The Express server handles:

* Static frontend files
* JSON request bodies
* Student services
* About information
* Contact messages
* Reading stored messages
* Writing new messages

---

# 🔌 API Endpoints

## 1. Get About Information

```http
GET /api/about
```

Returns information about the Student Service Portal.

Example response:

```json
{
  "success": true,
  "data": {
    "text": "A modern portal for students to access services seamlessly."
  }
}
```

---

## 2. Get Student Services

```http
GET /api/services
```

Returns the available student services.

Example response:

```json
{
  "success": true,
  "data": [
    {
      "title": "Bus Pass",
      "desc": "Apply for transport pass"
    },
    {
      "title": "Scholarship",
      "desc": "Financial support services"
    },
    {
      "title": "Certificates",
      "desc": "Request official documents"
    }
  ]
}
```

---

## 3. Submit a Message

```http
POST /api/messages
```

Used by the Contact page to submit a new message.

Example request:

```json
{
  "name": "Student Name",
  "email": "student@example.com",
  "message": "I need information about scholarship services."
}
```

All three fields are required.

If any field is missing, the server returns:

```json
{
  "success": false,
  "message": "All fields required"
}
```

---

## 4. Get All Messages

```http
GET /api/messages
```

Returns all messages submitted through the Contact page.

This endpoint is used by the Admin Dashboard.

---

# 💾 Data Storage

The project uses a simple JSON file for storing messages instead of a traditional database.

The file is located at:

```text
backend/database/messages.json
```

The basic structure is:

```json
{
  "messages": []
}
```

When a user submits the Contact form, a new message is added.

Example:

```json
{
  "id": 123456789,
  "name": "Student Name",
  "email": "student@example.com",
  "message": "I need help with my certificate.",
  "createdAt": "Date and Time"
}
```

Each message automatically receives:

* Unique ID
* Name
* Email
* Message
* Creation date and time

---

# 🔄 How the Contact Form Works

```text
Student
   │
   ▼
Contact Form
   │
   │ Name
   │ Email
   │ Message
   ▼
JavaScript
   │
   │ POST /api/messages
   ▼
Express.js Server
   │
   ▼
Validate Input
   │
   ├── Invalid ──► Error Response
   │
   └── Valid
          │
          ▼
    messages.json
          │
          ▼
   Message Stored
          │
          ▼
    Success Response
```

---

# 🔄 How the Admin Dashboard Works

```text
Admin Page
    │
    ▼
JavaScript Fetch API
    │
    │ GET /api/messages
    ▼
Express.js Server
    │
    ▼
Read messages.json
    │
    ▼
Return Messages
    │
    ▼
Admin Dashboard
    │
    ├── Message Count
    ├── Student Name
    ├── Email
    └── Message
```

---

# 🚀 Getting Started

Follow these steps to run the project locally.

## Prerequisites

Make sure you have installed:

* Node.js
* npm
* Git

Check your installations:

```bash
node --version
npm --version
git --version
```

---

# 📥 Clone the Repository

Clone the project:

```bash
git clone <your-repository-url>
```

Navigate into the project:

```bash
cd student-portal-thrisha-development
```

---

# 📦 Install Dependencies

Move into the backend directory:

```bash
cd backend
```

Install the required packages:

```bash
npm install
```

The main backend dependency is:

```text
Express.js
```

---

# ▶️ Running the Project

From the `backend` directory, run:

```bash
npm start
```

Alternatively:

```bash
node server.js
```

The server will start at:

```text
http://localhost:3000
```

The Express server also serves the frontend files.

Open the required HTML page through the local server to access the application.

---

# 📜 Available npm Script

The project currently contains one main npm command:

```bash
npm start
```

It executes:

```bash
node server.js
```

---

# 🔗 Frontend–Backend Communication

The frontend JavaScript is located in:

```text
frontend/js/app.js
```

It uses the browser's **Fetch API** to communicate with the backend.

The API base path is:

```javascript
const API = "/api";
```

The frontend then accesses endpoints such as:

```text
/api/about
/api/services
/api/messages
```

This allows frontend pages to retrieve and submit data without reloading the entire page.

---

# 🎯 Project Objectives

The main objectives of the Student Service Portal are to:

* Centralize student services
* Simplify access to college information
* Provide an easy communication system
* Demonstrate frontend and backend integration
* Understand REST API development
* Learn Express.js
* Practice JavaScript Fetch API
* Understand JSON-based data storage
* Build a simple Admin Dashboard
* Demonstrate full-stack web-development concepts

---

# 🌟 Key Concepts Demonstrated

This project demonstrates important web-development concepts such as:

```text
HTML & CSS
      +
JavaScript DOM
      +
Fetch API
      +
REST APIs
      +
Node.js
      +
Express.js
      +
JSON Storage
      =
Full-Stack Student Service Portal
```

---

# 🔮 Future Enhancements

The Student Service Portal can be extended with:

* Student registration
* Secure login authentication
* Admin authentication
* JWT-based authorization
* Password encryption
* Student dashboard
* Admin dashboard improvements
* MySQL or MongoDB integration
* Online bus-pass application
* Scholarship application forms
* Certificate request system
* Application status tracking
* Student profile management
* Document upload
* Email notifications
* Search functionality
* Service request history
* Role-based access control
* Responsive mobile interface
* College announcements
* Attendance information
* Academic results
* Fee-payment integration

---

# 🔐 Security Improvements

The current project is suitable for learning and demonstration purposes.

For production use, consider adding:

* Authentication
* Authorization
* Password hashing
* Input sanitization
* Strong server-side validation
* Protected admin routes
* Rate limiting
* Secure HTTP headers
* Environment variables
* Database security

The `/api/messages` endpoint should also be protected before using the application with real student information.

---

# 📸 Screenshots

You can add screenshots to make your GitHub repository more attractive.

Create:

```text
screenshots/
├── home.png
├── services.png
├── contact.png
├── login.png
└── admin.png
```

Then add:

```markdown
## Home Page

![Home Page](screenshots/home.png)

## Services

![Services](screenshots/services.png)

## Contact Page

![Contact Page](screenshots/contact.png)

## Admin Dashboard

![Admin Dashboard](screenshots/admin.png)
```

---

# 🤝 Contributing

Contributions and improvements are welcome.

1. Fork the repository.
2. Create a new branch.

```bash
git checkout -b feature/new-feature
```

3. Make your changes.
4. Commit the changes.

```bash
git commit -m "Add new feature"
```

5. Push the branch.

```bash
git push origin feature/new-feature
```

6. Create a Pull Request.

---

# 📄 License

This project is developed for **educational and learning purposes**.

---

# ⭐ Support

If you find this project useful, consider giving the repository a ⭐.

---

<div align="center">

## 🎓 Student Service Portal

**A Simple Full-Stack Portal for Student Services**

Built with

**HTML • CSS • JavaScript • Node.js • Express.js**

🌐 Student Services | 📩 Contact System | 👨‍💼 Admin Dashboard | 🔌 REST API

</div>
