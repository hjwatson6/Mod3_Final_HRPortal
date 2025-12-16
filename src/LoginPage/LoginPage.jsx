import { useState } from "react";
import { useNavigate } from "react-router-dom";

//This login page has a form to fill out for email and password;  
//there is a button to toggle between user roles: HR and Employee 
//There is a sign up button at the bottom of the form if you are a new employee; this redirects to /signup
// useState is used to store form input values and UI feedback
// so the component can re-render as the user types or submits the form
//useNavigate is used to redirect proper authenticated users to the appropriate dashboard (emp or hr)

// Login component responsible for:
// - Collecting user credentials (email & password)
// - Allowing role-based login (Employee vs HR)
// - Performing simple client-side authentication (demo purposes)
// - Redirecting authenticated users to role-specific dashboards
function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [mode, setMode] = useState("Employee");

// handleLogin performs basic client-side validation and role-based authentication
// then stores auth info in localStorage and redirects to the correct dashboard
// If mode: HR && user enters the authorized HR email and pass, navigate to /hr/dashboard
//If mode: Employee && user enters the authorized Employee email and pass, navigate to /employee/dashboard

// NOTE: This authentication logic is for demo/learning purposes only.
// Credentials are hardcoded and validated on the client.
// In a real application, authentication should be handled securely by a backend API.

    const handleLogin = () => {
        if (!email || !password) {
            setMessage("Please enter your email and password.");
            return;
        }
        if (mode === "HR" && email === "hr@hr.com" && password === "hrpass") {
            localStorage.setItem("userRole", "hr");
            localStorage.setItem("isAuthenticated", "true");
            navigate("/hr/dashboard");
        } else if (mode === "Employee" && email === "employee@hr.com" && password === "employee") {
            localStorage.setItem("userRole", "employee");
            localStorage.setItem("isAuthenticated", "true");
            navigate("/employee/dashboard");
        } else {
            setMessage("Invalid credentials; please try again.");
        }
    };

    //handleReset clears the fields for email, password, and the message that pops up on invalid login & successful login
    const handleReset = () => {
        setEmail("");
        setPassword("");
        setMessage("");
    };

    //form designed with Tailwind CSS
    // The button at the top of the form toggles between HR and Employee
    //When in HR mode, the H2 says "HR Login" and the button says "Switch to Employee"
    //When in Emp mode, the H2 says "Employee Login" and the button says "Switch to HR"
    return (
        <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <div className="bg-white p-6 rounded-lg shadow-sm w-full max-w-2xl mx-auto mb-4">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-semibold text-gray-900">{mode} Login</h2>
                    <button
                        type="button"
                        onClick={() => setMode((prev) => (prev === "Employee" ? "HR" : "Employee"))}
                        className="text-sm text-blue-600 hover:underline cursor-pointer"
                    >
                        Switch to {mode === "Employee" ? "HR" : "Employee"}
                    </button>
                </div>

                {/* fields for email and password with an onChange that tracks useState */}
                <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                    <div className="grid grid-cols-1 gap-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                autoComplete="off"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                autoComplete="off"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 transition"
                            />
                        </div>

{/* login and reset buttons that are responsive to hover and cursor; programmed with onClick/handleLogin logic */}
                        <div className="flex justify-end space-x-4">
                            <button
                                type="button"
                                onClick={handleLogin}
                                className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition cursor-pointer"
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded transition cursor-pointer"
                            >
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* This is the space where the error/success messages to user display */}
                    <div id="message" className="mt-2 text-sm font-medium text-red-600" aria-live="polite">
                        {message}
                    </div>
                    <div className="flex justify-center mt-6">
                        <button
                            type="button"
                            onClick={() => navigate("/signup")}
                            className="text-lg text-black hover:underline transition cursor-pointer">
                            Don't have an account? Sign Up
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}

export default Login;