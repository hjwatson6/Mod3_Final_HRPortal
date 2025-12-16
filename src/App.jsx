//importing React Router; main pages are: login (home), signup, Hr and Emp Dashboards (both protected routes)
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import LoginPage from './LoginPage/LoginPage.jsx'
import SignupPage from './SignupPage/SignupPage.jsx'
import EmployeeDashboard from './EmployeeDashboard/EmployeeDashboard.jsx'
import HRDashboard from './HRDashboard/HRDashboard.jsx'
import ProtectedRoute from "./Components/ProtectedRoute.jsx"

//The protected routes are wrapped here from the created component
function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/employee/dashboard" element={<ProtectedRoute allowedRole="employee"><EmployeeDashboard /></ProtectedRoute>} />
        <Route path="/hr/dashboard" element={<ProtectedRoute allowedRole="hr"><HRDashboard /></ProtectedRoute>} />
      </Routes>
  </Router>
      );
}

      export default App;
