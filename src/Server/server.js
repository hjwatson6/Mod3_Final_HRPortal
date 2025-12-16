//I had ChatGPT assist in creating this server so that I could satisfy the terms of the project: 
//Implement data storage for employee profiles using JSON
//I'm excited to revisit this server.js file after I've been exposed to backend coding

// Core dependencies
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

// Create Express app instance
const app = express();

// Server configuration
const PORT = 3001;

// Path to JSON file used as a lightweight data store
const DATA_FILE = path.join(__dirname, "employees.json");

// Enable CORS so the frontend can communicate with this server
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Simple request logger for debugging and development visibility
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
}); 

// --------------------
// Helper Functions
// --------------------

// Reads employee data from employees.json
// Creates the file if it does not exist
// Includes error handling to prevent server crashes
const readEmployees = () => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
      return [];
    }

    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading employees.json:", err);
    throw new Error("Failed to read employee data");
  }
};

// Writes updated employee data back to employees.json
// Uses formatted JSON for readability
const writeEmployees = (employees) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2), "utf8");
  } catch (err) {
    console.error("Error writing employees.json:", err);
    throw new Error("Failed to write employee data");
  }
};

// --------------------
// Routes
// --------------------

// GET /employees
// Returns a list of all employees
app.get("/employees", (req, res) => {
  try {
    const employees = readEmployees();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /employees
// Creates a new employee record
app.post("/employees", (req, res) => {
  try {
    // Validate request body exists
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "Request body is empty" });
    }

    const employees = readEmployees();
    
    // Prevent duplicate email registrations
    const emailExists = employees.some(
      (emp) =>
        emp.email &&
        emp.email.toLowerCase() === req.body.email?.toLowerCase()
    );
    
    if (emailExists) {
      return res
        .status(400)
        .json({ error: "An account with this email already exists." });
    }
    
    // Create new employee with a unique ID
    const newEmployee = {
      id:
        employees.length > 0
          ? Math.max(...employees.map((e) => e.id || 0)) + 1
          : 1,
      ...req.body,
      createdAt: new Date().toISOString(),
    };
    
    employees.push(newEmployee);
    writeEmployees(employees);
    
    res.status(201).json({ 
      message: "Employee created!", 
      employee: newEmployee 
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /employees/:id
// Updates an existing employee by ID
app.put("/employees/:id", (req, res) => {
  try {
    const employees = readEmployees();
    const employeeId = parseInt(req.params.id);
   
    const index = employees.findIndex(
      (emp) => emp.id === employeeId
    );
   
    if (index === -1) {
      return res.status(404).json({ error: "Employee not found" });
    }
   
    // Merge updated fields while preserving ID and creation timestamp
    employees[index] = {
      ...employees[index],
      ...req.body,
      id: employeeId,
      updatedAt: new Date().toISOString(),
    };
   
    writeEmployees(employees);
    res.json({
      message: "Employee updated!",
      employee: employees[index],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /employees/:id
// Removes an employee by ID
app.delete("/employees/:id", (req, res) => {
  console.log("DELETE request received for ID:", req.params.id);

  try {
    const employees = readEmployees();
    const employeeId = parseInt(req.params.id);
   
    const index = employees.findIndex(
      (emp) => emp.id === employeeId
    );
   
    if (index === -1) {
      return res.status(404).json({ error: "Employee not found" });
    }
   
    const deletedEmployee = employees.splice(index, 1)[0];
    writeEmployees(employees);
   
    res.json({
      message: "Employee deleted!",
      employee: deletedEmployee,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --------------------
// Utility & Error Routes
// --------------------

// Health check endpoint for server status monitoring
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// Catch-all 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Global error handler
// Prevents uncaught errors from crashing the server
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Data file: ${DATA_FILE}`);
});
