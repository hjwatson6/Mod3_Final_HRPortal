# HR Portal Project

This is a Human Resources (HR) portal built with **React** and **Vite**. It provides dashboards for HR users and employees, including employee management, leave requests, and leave balances.

## Features

- **HR Dashboard**  
  - View and manage employee information
  - Approve or deny leave requests
  - Add new employees
  - Export HR reports

- **Employee Dashboard**  
  - Submit leave requests (PTO/Sick)
  - View leave balances
  - Check leave request status
  - View salary information

- **Authentication**  
  - Simple login with role-based redirection (HR or Employee)

- **Data Management**  
  - Employee data stored via JSON server
  - CRUD operations: Create, Read, Update, Delete employees

## Getting Started

These instructions will help you run the project locally.

Clone the Repository:
```bash
git clone https://github.com/hjwatson6/Mod3_Final_HRPortal.git
cd Mod3_Final_HRPortal

Install dependencies:
npm install
Start the backend server (ensure Node.js is installed):
node server.js
Start the React development server:
npm run dev
Open your browser at http://localhost:5173 (Vite default).

Folder Structure:
src/
 ├─ Components/
 │   ├─ EmpNavBar.jsx
 │   ├─ HRNavBar.jsx
 │   ├─ EmpSidebar.jsx
 │   ├─ HRSidebar.jsx
 │   ├─ EmployeeDisplay.jsx
 │   ├─ LeaveRequestForm.jsx
 │   ├─ LeaveBalanceCard.jsx
 │   ├─ HREmployeeTable.jsx
 ├─ HRDashboard/
 │   └─ HRDashboard.jsx
 ├─ EmployeeDashboard/
 │   └─ EmployeeDashboard.jsx
 ├─ SignupPage/
 │   └─ SignupPage.jsx
 ├─ Login/
 │   └─ Login.jsx
 ├─ App.jsx
 └─ main.jsx
src/server/
 ├─ server.js
 └─ employees.json
package.json


Technologies Used:
React 18 + Vite
Tailwind CSS
Express.js (Node.js backend)
JSON file for mock database
React Router v6 for navigation
ESLint for code quality

Usage:
HR role:
Login with hr@hr.com / hrpass to access HR dashboard.
Employee role:
Login with employee@hr.com / employee to access Employee dashboard.
Sign up:
Use /signup to register new employees (client-side validation applied).

Notes:
All data is stored in a local JSON file (employees.json); refreshing the server resets the data unless persisted.
This project is intended for demo and learning purposes; it is not production-ready.
Add more states to the state dropdown or positions to jobTitle as needed.

License:
MIT License
