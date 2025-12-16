import { useState, useEffect } from "react";

// HREmployeeTable displays a directory of all employees for HR
// It allows viewing, editing, and deleting employee records
function HREmployeeTable() {
    // State variables
    const [employees, setEmployees] = useState([]); // holds employee list
    const [loading, setLoading] = useState(true); // tracks loading state
    const [error, setError] = useState(null); // tracks error messages
    const [showEditModal, setShowEditModal] = useState(false); // controls visibility of edit modal
    const [editingEmployee, setEditingEmployee] = useState(null); // holds the employee being edited

    // Fetch employees from backend on component mount
    useEffect(() => {
        fetch('http://localhost:3001/employees')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch employees');
                return res.json();
            })
            .then(data => {
                setEmployees(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // Handle deleting an employee
    const handleDelete = (employeeId) => {
        if (window.confirm("Are you sure you want to delete this employee?")) {
            fetch(`http://localhost:3001/employees/${employeeId}`, {
                method: "DELETE"
            })
                .then(res => res.json())
                .then(() => {
                    // Remove deleted employee from state
                    setEmployees(prev => prev.filter(emp => emp.id !== employeeId));
                    alert("Employee deleted successfully!");
                })
                .catch(err => console.error("Error deleting employee:", err));
        }
    };

    // Handle editing an employee
    const handleEdit = (e) => {
        e.preventDefault();

        fetch(`http://localhost:3001/employees/${editingEmployee.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(editingEmployee)
        })
            .then(res => res.json())
            .then(data => {
                // Update the edited employee in state
                setEmployees(prev =>
                    prev.map(emp => emp.id === editingEmployee.id ? data.employee : emp)
                );
                setShowEditModal(false);
                setEditingEmployee(null);
                alert("Employee updated successfully!");
            })
            .catch(err => console.error("Error updating employee:", err));
    };

    // Display loading state
    if (loading) {
        return (
            <section className="border bg-white p-4">
                <p className="text-sm text-gray-600">Loading employees...</p>
            </section>
        );
    }

    // Display error state
    if (error) {
        return (
            <section className="border bg-white p-4">
                <p className="text-sm text-red-600">Error: {error}</p>
            </section>
        );
    }

    return (
        <section className="border bg-white p-4">
            {/* Header */}
            <h2 className="text-lg font-semibold mb-1">Employee Directory</h2>
            <p className="text-sm text-gray-600 mb-4">{employees.length} employees</p>

            {/* Employee list */}
            <div className="space-y-2">
                {employees.length === 0 ? (
                    <div className="border p-3 text-sm text-gray-600">
                        No employees found
                    </div>
                ) : (
                    employees.map((emp) => (
                        <div key={emp.id} className="border p-3">
                            <div className="flex justify-between items-start mb-2">
                                {/* Employee name */}
                                <div className="font-medium">
                                    {emp.firstName} {emp.lastName}
                                </div>

                                {/* Actions: Edit & Delete */}
                                <div className="flex gap-2">
                                    <span className="bg-black text-white px-3 py-1 text-xs">
                                        {emp.jobTitle}
                                    </span>
                                    <button
                                        onClick={() => {
                                            setEditingEmployee(emp); // set current employee for editing
                                            setShowEditModal(true); // show modal
                                        }}
                                        className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 text-xs cursor-pointer">
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(emp.id)}
                                        className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 text-xs cursor-pointer">
                                        Delete
                                    </button>
                                </div>
                            </div>

                            {/* Employee details */}
                            <div className="text-sm text-gray-600">{emp.email}</div>
                            <div className="text-sm text-gray-600">
                                {emp.streetAddress}
                                {emp.extraAddress && `, ${emp.extraAddress}`}
                            </div>
                            <div className="text-sm text-gray-600">
                                {emp.city}, {emp.state.toUpperCase()} {emp.zipCode}
                            </div>
                            <div className="text-sm text-gray-600">
                                DOB: {(() => {
                                    const [year, month, day] = emp.dob.split('-');
                                    return `${month}/${day}/${year}`;
                                })()} • {emp.gender}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && editingEmployee && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 w-full max-w-2xl max-h-screen overflow-y-auto">
                        <h2 className="text-lg font-semibold mb-4">Edit Employee</h2>

                        {/* Form to edit employee details */}
                        <form onSubmit={handleEdit}>
                            <div className="space-y-3">
                                {/* Individual input fields update editingEmployee state */}
                                <input
                                    type="text"
                                    value={editingEmployee.firstName}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, firstName: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="First Name"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.lastName}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, lastName: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Last Name"
                                />
                                <input
                                    type="email"
                                    value={editingEmployee.email}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, email: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Email"
                                />
                                <input
                                    type="date"
                                    value={editingEmployee.dob}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, dob: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.streetAddress}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, streetAddress: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Street Address"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.extraAddress}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, extraAddress: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Address Line 2"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.city}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, city: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="City"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.state}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, state: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="State"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.zipCode}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, zipCode: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Zip Code"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.gender}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, gender: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Gender"
                                />
                                <input
                                    type="text"
                                    value={editingEmployee.jobTitle}
                                    onChange={(e) => setEditingEmployee({ ...editingEmployee, jobTitle: e.target.value })}
                                    className="w-full border p-2 text-sm"
                                    placeholder="Job Title"
                                />

                                {/* Save / Cancel buttons */}
                                <div className="flex gap-2 mt-4">
                                    <button
                                        type="submit"
                                        className="bg-black text-white px-4 py-2 text-sm"
                                    >
                                        Save Changes
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowEditModal(false);
                                            setEditingEmployee(null);
                                        }}
                                        className="border px-4 py-2 text-sm"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
}

export default HREmployeeTable;
