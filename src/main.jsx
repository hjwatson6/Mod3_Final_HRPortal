import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";      // or './App.jsx'
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

//React imported and index.css (which contains Tailwind CSS import to be used by project)