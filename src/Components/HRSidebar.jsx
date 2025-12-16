import { useNavigate } from "react-router-dom";

// HRSidebar provides quick action buttons for HR users
// It is hidden on small screens and displayed on large screens only
function HRSidebar() {

    // useNavigate allows programmatic navigation between routes
    const navigate = useNavigate();

    return (
        // Sidebar container (visible on lg+ screens)
        <aside className="hidden lg:block w-64 bg-gray-100 pt-8 pb-300">

            {/* Sidebar title */}
            <h2 className="text-center text-md font-bold text-black">
                Actions
            </h2>

            {/* Action buttons */}
            <div className="mt-4 flex flex-col gap-2">

                {/* Navigate to signup page to add a new employee */}
                <button
                    className="rounded-lg bg-black text-white px-3 py-2 text-sm hover:bg-gray-500 cursor-pointer"
                    onClick={() => navigate("/signup")}
                >
                    Add Employee
                </button>

                {/* Navigate to employee dashboard to create a leave request */}
                <button
                    className="rounded-lg bg-black text-white px-3 py-2 text-sm hover:bg-gray-500 cursor-pointer"
                    onClick={() => navigate("/employee/dashboard")}
                >
                    Create Leave Request
                </button>

                {/* Temporary mock action to simulate exporting a business report */}
                <button
                    className="rounded-lg bg-black text-white px-3 py-2 text-sm hover:bg-gray-500 cursor-pointer"
                    onClick={() =>
                        alert(
                            `Business Data
Number of Employees: 45
Open Positions: 15
Open Applications: 30
Date: ${new Date().toLocaleDateString()}`
                        )
                    }
                >
                    Export Report
                </button>
            </div>
        </aside>
    );
}

export default HRSidebar;
