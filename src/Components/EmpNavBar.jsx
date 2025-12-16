// EmpNavBar: Simple header component for the Employee dashboard
function EmpNavBar() {
    return (
        // <header> element acts as the top navigation bar
        // h-20: fixed height of 5rem (Tailwind) | px-6: horizontal padding
        // flex items-center justify-end: aligns content vertically and to the right
        // bg-gray-100: light gray background color
       <header className="h-20 px-6 flex items-center justify-end bg-gray-100 ">
            {/* Page title */}
            <h1 className="text-2xl font-bold">Employee Dashboard</h1>
       </header>
    );
}

export default EmpNavBar;
