// HRDashboard serves as the main layout page for HR users
// It composes shared UI components (navbar, sidebar)
// and displays HR-specific dashboard content
import HRNavBar from "../Components/HRNavBar";
import HRSidebar from "../Components/HRSidebar";
import LeaveBalanceCard from "../Components/LeaveBalanceCard";
import HREmployeeTable from "../Components/HREmployeeTable";

function HRDashboard() {

    return (
        // Full-page layout container
        <div className="min-h-screen flex flex-col">

            {/* Top navigation bar for HR users */}
            <HRNavBar />

            {/* Main content area with sidebar + dashboard content */}
            <div className="flex flex-1">

                {/* Sidebar navigation for HR tools and links */}
                <HRSidebar />

                {/* Primary dashboard content */}
                <main className="flex-1 p-6 bg-gray-50">

                    {/* Centers dashboard content and limits width */}
                    <div className="max-w-5xl mx-auto">

                        {/* Responsive grid for dashboard widgets */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                            {/* Displays company leave balance overview */}
                            <LeaveBalanceCard />

                            {/* Displays table of employees for HR management */}
                            <HREmployeeTable />

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default HRDashboard;
