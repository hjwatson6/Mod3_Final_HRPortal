import { useState, useEffect } from "react";

//This component is used in the employee dashboard. it populates the information from employees.json at ID:1
//This simulates the employee seeing their personal information displayed in their account when they login
//useState is used to 
function EmployeeDisplay() {
    // State to store the selected employee's data
    // Starts as null because we haven't fetched anything yet
    const [employee, setEmployee] = useState(null);
    // State to track whether data is still loading
    // Starts as true so we can show a loading message initially
    const [loading, setLoading] = useState(true);
    // State to store an error message if the fetch fails
    const [error, setError] = useState(null);

    // useEffect runs AFTER the component renders
    // The empty dependency array [] means this runs only once
    // when the component first mounts
    useEffect(() => {
        // Fetch all the employees from the API
        fetch('http://localhost:3001/employees')
            .then(res => {
                // If the response is not OK (status not 200–299),
                // throw an error to be handled in the catch block
                if (!res.ok) throw new Error('Failed to fetch employee');
                return res.json();
            })
            .then(data => {
                // Find the employee with id === 1 from the returned array
                const myEmployee = data.find(emp => emp.id === 1);
                 // Store the employee in state
                // This triggers a re-render
                setEmployee(myEmployee);
                //Data is done loading
                setLoading(false);
            })
            // If an error happens during fetch or processing,
            // store the error message in state
            .catch(err => {
                console.error(err);
                setError(err.message);
            // Stop the loading state even if there is an error
                setLoading(false);
            });
    }, []);

    // While data is loading, show a loading message
    if (loading) {
        return (
            <section className="border bg-white p-4">
                <p className="text-sm text-gray-600">Loading...</p>
            </section>
        );
    }

    // If there was an error OR no employee was found,
    // show an error message instead of the employee info
    if (error || !employee) {
        return (
            <section className="border bg-white p-4">
                <p className="text-sm text-red-600">Error loading employee info</p>
            </section>
        );
    }

    // If loading is complete and there is no error,
    // render the employee information
    return (
        <section className="border bg-white p-4">
            <h2 className="text-lg font-semibold mb-1">My Information</h2>
            <p className="text-sm text-gray-600 mb-4">Employee details</p>

            <div className="border p-3">
                <div className="flex justify-between items-start mb-2">
                    <div className="font-medium">
             {/* Display employee's full name */}
                        {employee.firstName} {employee.lastName}
                    </div>
                {/* Display job title badge */}
                    <span className="bg-black text-white px-3 py-1 text-xs">
                        {employee.jobTitle}
                    </span>
                </div>
            {/* Contact and address information */}
                <div className="text-sm text-gray-600">{employee.email}</div>
                <div className="text-sm text-gray-600">
                    {employee.streetAddress}
                    {/* Only show extra address if it exists */}
                    {employee.extraAddress && `, ${employee.extraAddress}`}
                </div>
                <div className="text-sm text-gray-600">
                    {employee.city}, {employee.state.toUpperCase()} {employee.zipCode}
                </div>
                <div className="text-sm text-gray-600">
                {/* Format DOB from YYYY-MM-DD to MM/DD/YYYY */}
                    DOB: {(() => {
                        const [year, month, day] = employee.dob.split('-');
                        return `${month}/${day}/${year}`;
                    })()} • {employee.gender}
                </div>
            </div>
        </section>
    );
}

export default EmployeeDisplay;