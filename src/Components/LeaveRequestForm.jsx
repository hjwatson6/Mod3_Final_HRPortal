import { useState } from "react";

// LeaveRequestForm allows an employee to submit a basic leave request
// Users can select a leave type and date range
// This component currently performs client-side validation only
function LeaveRequestForm() {

    // Stores leave request form values
    const [formData, setFormData] = useState({
        leaveType: "PTO",
        startDate: "",
        endDate: ""
    });

    // Updates formData dynamically as inputs change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    // Handles form submission and basic validation
    const handleSubmit = (e) => {
        e.preventDefault();
       
        // Ensure both start and end dates are selected
        if (!formData.startDate || !formData.endDate) {
            alert("Please select both start and end dates");
            return;
        }

        // Temporary feedback (placeholder for backend submission)
        alert(
            `Leave Request Submitted!\nType: ${formData.leaveType}\nDates: ${formData.startDate} to ${formData.endDate}`
        );
       
        // Reset form after submission
        setFormData({
            leaveType: "PTO",
            startDate: "",
            endDate: ""
        });
    };

    return (
        // Card-style container for the leave request form
        <section className="border bg-white p-4">

            {/* Section heading */}
            <h2 className="text-lg font-semibold mb-1">Request Leave</h2>
            <p className="text-sm text-gray-600 mb-4">
                Submit PTO or sick leave request
            </p>

            {/* Leave request form */}
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Leave type selection */}
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Leave Type
                    </label>
                    <div className="flex gap-4">
                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="leaveType"
                                value="PTO"
                                checked={formData.leaveType === "PTO"}
                                onChange={handleChange}
                                className="mr-2"
                            />
                            <span className="text-sm">PTO</span>
                        </label>

                        <label className="flex items-center">
                            <input
                                type="radio"
                                name="leaveType"
                                value="Sick"
                                checked={formData.leaveType === "Sick"}
                                onChange={handleChange}
                                className="mr-2"
                            />
                            <span className="text-sm">Sick Leave</span>
                        </label>
                    </div>
                </div>

                {/* Start date input */}
                <div>
                    <label htmlFor="startDate" className="block text-sm font-medium mb-2">
                        Start Date
                    </label>
                    <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        className="w-full border p-2 text-sm"
                    />
                </div>

                {/* End date input */}
                <div>
                    <label htmlFor="endDate" className="block text-sm font-medium mb-2">
                        End Date
                    </label>
                    <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        className="w-full border p-2 text-sm"
                    />
                </div>

                {/* Submit leave request */}
                <button
                    type="submit"
                    className="w-full bg-black text-white px-4 py-2 text-sm font-medium hover:bg-gray-500 cursor-pointer"
                >
                    Submit Request
                </button>
            </form>
        </section>
    );
}

export default LeaveRequestForm;
