// EmployeeDashboard serves as the main dashboard page for employee users
// It composes employee-specific navigation, sidebar, and dashboard widgets
import EmpNavBar from "../Components/EmpNavBar";
import EmpSidebar from "../Components/EmpSidebar";
import LeaveRequestForm from "../Components/LeaveRequestForm";
import EmployeeDisplay from "../Components/EmployeeDisplay";

function EmployeeDashboard() {

    return (
        // Full-page layout container
        <div className="min-h-screen flex flex-col">

            {/* Top navigation bar for employee users */}
            <EmpNavBar />

            {/* Main content area with sidebar + dashboard content */}
            <div className="flex flex-1">

                {/* Sidebar navigation for employee actions and links */}
                <EmpSidebar />

                {/* Primary dashboard content */}
                <main className="flex-1 p-6 bg-gray-50">

                    {/* Centers dashboard content and limits width */}
                    <div className="max-w-5xl mx-auto">

                        {/* Responsive grid layout for dashboard components */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {/* Form allowing employees to submit leave requests */}
                            <LeaveRequestForm />

                            {/* Displays the logged-in employee's personal information */}
                            <EmployeeDisplay />

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default EmployeeDashboard;
