// EmpSidebar provides quick action buttons for employees
// It is hidden on smaller screens and displayed on large screens (lg+) only
function EmpSidebar() {

    // Each button currently triggers a simple alert as placeholder for real functionality
    return (
        <aside className="hidden lg:block w-64 bg-gray-100 pt-8 pb-300">

            {/* Sidebar title */}
            <h2 className="text-center text-md font-bold text-black">Actions</h2>

            {/* Action buttons container */}
            <div className="mt-4 flex flex-col gap-2">

                {/* View salary information */}
                <button
                    className="rounded-lg bg-black text-white px-3 py-2 text-sm hover:bg-gray-500 cursor-pointer"
                    onClick={() =>
                        alert("Current Salary: $65,000\nNext Compensation Meeting: 12/12/2026")
                    }
                >
                    View Salary Info
                </button>

                {/* Check leave request status */}
                <button
                    className="rounded-lg bg-black text-white px-3 py-2 text-sm hover:bg-gray-500 cursor-pointer"
                    onClick={() =>
                        alert("Your request has been denied.\nPlease apply again later.")
                    }
                >
                    Check Leave Request Status
                </button>

                {/* Show current leave balances */}
                <button
                    className="rounded-lg bg-black text-white px-3 py-2 text-sm hover:bg-gray-500 cursor-pointer"
                    onClick={() =>
                        alert(
                            "Current Leave Balances \nPTO: 15 days \nSick Leave: 5 days \nBereavement: 4 days"
                        )
                    }
                >
                    Current Leave Accruals
                </button>
            </div>
        </aside>
    );
}

export default EmpSidebar;
