import { useState } from "react";

// Mock data representing employee leave balances
// This would typically come from a backend API
const initialBalances = [
    { id: 1, name: "Ava Johnson", pto: 12, sick: 5 },
    { id: 2, name: "Noah Kirk", pto: 8, sick: 2 },
    { id: 3, name: "Mia Patel", pto: 16, sick: 7 },
];

// Mock data representing pending leave requests
const initialRequests = [
    { id: 101, name: "Ava Johnson", type: "PTO", dates: "Dec 20-23", status: "Pending" },
    { id: 102, name: "Noah Kirk ", type: "Sick", dates: "Dec 10", status: "Pending" },
];

// LeaveBalanceCard displays employee leave balances
// and allows HR to approve or deny pending leave requests
function LeaveBalanceCard() {

    // State for tracking pending leave requests
    const [requests, setRequests] = useState(initialRequests);

    // Handles approving or denying a leave request
    // Currently logs and alerts the decision, then removes the request from UI
    function handleDecision(req, decision) {
        const message = `${req.name} leave ${decision}`;
        console.log(message, req);
        alert(message);

        // Remove the handled request from the pending list
        setRequests((prev) => prev.filter((r) => r.id !== req.id));
    }

    return (
        // Card container
        <section className="border bg-white p-4">

            {/* Header */}
            <div className="p-5 border-b">
                <h2 className="flex justify-center text-lg font-semibold mb-1">
                    Leave
                </h2>
                <p className="flex justify-center text-sm text-gray-600 mb-4">
                    Balances + pending requests
                </p>
            </div>

            <div className="mb-6">

                {/* Leave balances section */}
                <div>
                    <h3 className="text-sm font-medium mt-2 mb-2">
                        Leave balances
                    </h3>

                    <div className="space-y-2">
                        {initialBalances.map((b) => (
                            <div
                                key={b.id}
                                className="flex items-center justify-between border px-4 py-3"
                            >
                                {/* Employee name */}
                                <div>
                                    <p className="font-medium">{b.name}</p>
                                </div>

                                {/* PTO and sick leave balances */}
                                <div className="flex gap-2">
                                    <span className="rounded-full bg-black font-bold text-white px-3 py-1 text-xs">
                                        PTO: {b.pto}
                                    </span>
                                    <span className="rounded-full bg-black font-bold text-white px-3 py-1 text-xs">
                                        Sick: {b.sick}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pending leave requests section */}
                <div>
                    <div className="mt-4 flex items-center justify-between">
                        <h3 className="text-sm font-medium mt-2 mb-2">
                            Pending requests
                        </h3>

                        {/* Displays count of pending requests */}
                        <span className="text-sm text-gray-500">
                            {requests.length}
                        </span>
                    </div>

                    <div className="mt-3 space-y-2">
                        {/* Empty state when no requests remain */}
                        {requests.length === 0 ? (
                            <div className="border p-4 text-sm text-gray-500">
                                No pending requests 🎉
                            </div>
                        ) : (
                            requests.map((r) => (
                                <div
                                    key={r.id}
                                    className="border px-4 py-3 flex items-center justify-between gap-4"
                                >
                                    {/* Request details */}
                                    <div className="min-w-0">
                                        <p className="font-medium truncate">{r.name}</p>
                                        <p className="text-xs text-gray-500">
                                            {r.type} • {r.dates}
                                        </p>
                                    </div>

                                    {/* Approve / Deny actions */}
                                    <div className="flex gap-2 shrink-0">
                                        <button
                                            onClick={() => handleDecision(r, "approved")}
                                            className="rounded-lg bg-black text-white px-3 py-2 text-xs font-medium hover:bg-gray-500 cursor-pointer"
                                        >
                                            Approve
                                        </button>
                                        <button
                                            onClick={() => handleDecision(r, "denied")}
                                            className="rounded-lg border px-3 py-2 text-xs font-medium hover:bg-gray-200 cursor-pointer"
                                        >
                                            Deny
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default LeaveBalanceCard;
