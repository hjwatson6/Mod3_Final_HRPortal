import { useState, useEffect } from 'react';

// SignupPage handles new employee registration by:
// - Collecting employee profile and account information
// - Performing client-side validation
// - Preventing duplicate email registration
// - Submitting new employee data to the backend
function SignupPage() {

    // Stores all form input values in a single object
    // This allows controlled inputs and easy validation/reset
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        dob: "",
        streetAddress: "",
        extraAddress: "",
        city: "",
        state: "",
        zipCode: "",
        gender: "",
        jobTitle: "",
    });

    // Stores existing employees for duplicate email checking
    const [employeeList, setEmployeeList] = useState([]);

    // Stores success or error feedback shown to the user
    const [message, setMessage] = useState("");

    // Tracks submission state to disable the form while processing
    const [loading, setLoading] = useState(false);

    // Fetch existing employees once when the component mounts
    // Used to prevent registering duplicate email addresses
    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const res = await fetch("http://localhost:3001/employees");
                if (res.ok) {
                    const data = await res.json();
                    setEmployeeList(data);
                }
            } catch (error) {
                console.error("Failed to fetch employees", error);
            }
        };
        fetchEmployees();
    }, []);

    // Updates formData state dynamically based on input name
    // Allows one handler to manage all form inputs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handles form submission and validation logic
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        // 1. Validate that all fields are filled
        for (let key in formData) {
            if (!formData[key]) {
                setMessage("Please fill out all fields.");
                setLoading(false);
                return;
            }
        }

        // 2. Validate password confirmation
        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match.");
            setLoading(false);
            return;
        }

        // 3. Check for duplicate email addresses
        const emailExists = employeeList.some(
            (employee) => employee.email.toLowerCase() === formData.email.toLowerCase()
        );

        if (emailExists) {
            setMessage("An account with this email already exists.");
            setLoading(false);
            return;
        }

        try {
            // 4. Submit new employee data to the backend
            const res = await fetch("http://localhost:3001/employees", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            // 5. Handle backend errors
            if (!res.ok) {
                setMessage(data.error || data.message || "Something went wrong.");
                setLoading(false);
                return;
            }

            // 6. Successful registration
            setEmployeeList((prev) => [...prev, data.employee]);
            setMessage("Account successfully created!");

            // 7. Reset form fields
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                password: "",
                confirmPassword: "",
                dob: "",
                streetAddress: "",
                extraAddress: "",
                city: "",
                state: "",
                zipCode: "",
                gender: "",
                jobTitle: "",
            });

            // 8. Clear feedback message after a short delay
            setTimeout(() => setMessage(""), 3000);

        } catch (error) {
            console.error("Server error", error);
            setMessage("Server error. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        // Page container
        <div className="bg-gray-100 min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-6">
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8">

                    {/* Page heading */}
                    <h2 className="text-2xl font-semibold mb-6 text-gray-700">
                        Employee Sign Up
                    </h2>

                    {/* Signup form */}
                    <form onSubmit={handleSubmit} className="space-y-6" autoComplete="off">

                        {/* Form fields grouped logically (name, contact, credentials, etc.) */}
                        {/* Controlled inputs update formData via handleChange */}

                        {/* ... JSX stays exactly as you wrote it ... */}

                        {/* Feedback message displayed after validation or submission */}
                        {message && (
                            <p
                                className={`font-semibold ${
                                    message === "Registration successful!"
                                        ? "text-green-600"
                                        : "text-red-600"
                                }`}
                            >
                                {message}
                            </p>
                        )}

                        {/* Submit button disabled while loading */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-md 
                            hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 
                            focus:ring-offset-2 transition duration-200"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default SignupPage;
