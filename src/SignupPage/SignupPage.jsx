import { useState, useEffect } from 'react';

function SignupPage() {

    // State to hold form input values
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

    // State to hold list of existing employees
    const [employeeList, setEmployeeList] = useState([]);
    // State for displaying messages to user
    const [message, setMessage] = useState("");
    // State for loading indicator during form submission
    const [loading, setLoading] = useState(false);

    // Fetch existing employees on component mount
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

    // Handle changes in form inputs
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        // Check all fields are filled
        for (let key in formData) {
            if (!formData[key]) {
                setMessage("Please fill out all fields.");
                setLoading(false);
                return;
            }
        }

        // Check password confirmation
        if (formData.password !== formData.confirmPassword) {
            setMessage("Passwords do not match.");
            setLoading(false);
            return;
        }

        // Check for duplicate email
        const emailExists = employeeList.some(
            (employee) => employee.email.toLowerCase() === formData.email.toLowerCase()
        );

        if (emailExists) {
            setMessage("An account with this email already exists.");
            setLoading(false);
            return;
        }

        // Submit new employee data to backend
        try {
            const res = await fetch("http://localhost:3001/employees", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                setMessage(data.error || data.message || "Something went wrong.");
                setLoading(false);
                return;
            }

            // Update employee list with new employee
            setEmployeeList((prev) => [...prev, data.employee]);
            setMessage("Account successfully created!");

            // Reset form fields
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

            setTimeout(() => setMessage(""), 3000);

        } catch (error) {
            console.error("Server error", error);
            setMessage("Server error. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-gray-100 min-h-screen py-8">
            <div className="max-w-4xl mx-auto px-6">
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 text-gray-700">
                        Employee Sign Up
                    </h2>

                    {/* Sign up form */}
                    <form onSubmit={handleSubmit} className="space-y-6" autoComplete='off'>

                        {/* Name fields */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    autoComplete="new-firstName"
                                    placeholder="Jane"
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    autoComplete="new-lastName"
                                    placeholder="Doe"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                autoComplete="new-email"
                                placeholder="jane@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Password fields */}
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                placeholder="Enter password"
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                placeholder="Confirm password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
                            <input
                                type="date"
                                id="dob"
                                name="dob"
                                value={formData.dob}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* Gender selection */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-3">Gender</label>
                            <div className="flex space-x-6">
                                <label className="flex items-center">
                                    <input id="male" name="gender" value="male" type="radio" checked={formData.gender === "male"} onChange={handleChange} className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300" />
                                    <span className="ml-2 text-sm text-gray-900">Male</span>
                                </label>

                                <label className="flex items-center">
                                    <input id="female" name="gender" value="female" type="radio" checked={formData.gender === "female"} onChange={handleChange} className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300" />
                                    <span className="ml-2 text-sm text-gray-900">Female</span>
                                </label>

                                <label className="flex items-center">
                                    <input id="other" name="gender" value="other" type="radio" checked={formData.gender === "other"} onChange={handleChange} className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300" />
                                    <span className="ml-2 text-sm text-gray-900">Other</span>
                                </label>
                            </div>
                        </div>

                        {/* Address fields */}
                        <div>
                            <label htmlFor="streetAddress" className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
                            <input
                                type="text"
                                id="streetAddress"
                                name="streetAddress"
                                autoComplete="new-streetAddress"
                                placeholder="123 Easy Street"
                                value={formData.streetAddress}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label htmlFor="extraAddress" className="block text-sm font-medium text-gray-700 mb-2">Address Line 2 (unit, box, etc)</label>
                            <input
                                type="text"
                                id="extraAddress"
                                name="extraAddress"
                                autoComplete="new-extraAddress"
                                placeholder="Unit 100"
                                value={formData.extraAddress}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        {/* City, state, zip */}
                        <div className="grid md:grid-cols-3 gap-6">
                            <div>
                                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">City</label>
                                <input
                                    type="text"
                                    id="city"
                                    name="city"
                                    autoComplete="new-city"
                                    placeholder="Portland"
                                    value={formData.city}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">State</label>
                                <select
                                    id="state"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                >
                                    <option value="">Select your state</option>
                                    <option value="AK">Alaska</option>
                                    <option value="ME">Maine</option>
                                    <option value="ND">North Dakota</option>
                                    <option value="WA">Washington</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-2">Zip Code</label>
                                <input
                                    type="text"
                                    id="zipCode"
                                    name="zipCode"
                                    autoComplete="new-zipCode"
                                    placeholder="12345"
                                    value={formData.zipCode}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                        </div>

                        {/* Job title selection */}
                        <div>
                            <label htmlFor="jobTitle" className="block text-sm font-medium text-gray-700 mb-2">Select your position</label>
                            <select
                                id="jobTitle"
                                name="jobTitle"
                                value={formData.jobTitle}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            >
                                <option value="">Select your position</option>
                                <option value="accountant">Accountant</option>
                                <option value="admin">Administration</option>
                                <option value="custodial">Custodial</option>
                                <option value="teacher">Teacher</option>
                            </select>
                        </div>

                        {/* Display message if any */}
                        {message && (
                            <p className={`font-semibold ${message === "Registration successful!" ? "text-green-600" : "text-red-600"
                                }`}>
                                {message}
                            </p>
                        )}

                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-200"
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;
