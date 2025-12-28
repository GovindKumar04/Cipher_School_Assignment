# CipherSQLStudio

CipherSQLStudio is a browser-based SQL learning platform where students can practice SQL queries against pre-configured assignments with real-time execution and intelligent hints. The platform uses **React** for the frontend, **Node.js/Express** for the backend, and **PostgreSQL** as the sandbox database. Optional persistence and user data are stored in **MongoDB**. Hints are powered by an integrated LLM (OpenAI/Gemini).

---

## **Project Overview**

The platform allows users to:

- View SQL assignment questions with pre-loaded sample data.
- Write and execute SQL queries in a browser-based editor (Monaco Editor).
- Get intelligent hints without revealing the full solution.
- See query results in real-time.

> Note: This is **not a database creation tool**. Assignments and sample data are pre-inserted by administrators.

---

## **Features**

### Core Features
1. **Assignment Listing Page**
   - Displays all available SQL assignments with difficulty, title, and brief description.
   - Users can select an assignment to attempt.

2. **Assignment Attempt Interface**
   - Question Panel: Displays the selected assignment question and requirements.
   - Sample Data Viewer: Shows relevant table schemas and sample data.
   - SQL Editor: Code editor for writing SQL queries.
   - Results Panel: Displays query execution results.
   - LLM Hint Integration: Provides guidance via a "Get Hint" button.

3. **Query Execution Engine**
   - Executes user-submitted SQL queries against PostgreSQL.
   - Validates queries to block dangerous operations (`DROP`, `DELETE`, etc.).
   - Returns query results or error messages.

### Optional Features
- Login/Signup system for users.
- Save user's SQL query attempts for each assignment.

---

## **Tech Stack**

### Frontend
- React.js
- Vanilla SCSS (mobile-first responsive design)
- Monaco Editor

### Backend
- Node.js / Express.js
- PostgreSQL sandbox database
- MongoDB for persistence (optional)
- LLM API (OpenAI/Gemini) for hints

---

## **Installation & Setup**

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd CipherSQLStudio
