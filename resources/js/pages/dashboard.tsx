import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import { Users, UserCheck, Clock, CalendarCheck } from "lucide-react";

export default function Dashboard() {
    return (
        <>
            <Head title="Dashboard" />

            <div className="space-y-6 p-6">
                {/* Dashboard Welcome Section */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Welcome back! Here's an overview of your HR department.
                    </p>
                </div>

                {/* Dashboard Summary Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {/* Total Employees */}
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                        <Users className="h-5 w-5 text-lime-600 dark:text-[#8bd66b]" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
                            0
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Total Employees
                        </p>
                    </div>

                    {/* Active Employees */}
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                        <UserCheck className="h-5 w-5 text-lime-600 dark:text-[#8bd66b]" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
                            0
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Active Employees
                        </p>
                    </div>

                    {/* Pending Accounts */}
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                        <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
                            0
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Pending Accounts
                        </p>
                    </div>

                    {/* On Leave Today */}
                    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                        <CalendarCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                        <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
                            0
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            On Leave Today
                        </p>
                    </div>
                </div>

                {/* Employees by Department */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Employees by Department
                    </h3>

                    <div className="mt-4 flex h-48 items-center justify-center rounded-lg bg-gray-100 dark:bg-[#222622]">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Department chart goes here
                        </p>
                    </div>
                </div>

                {/* Pending Activities */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Pending Activities
                    </h3>

                    <div className="mt-4 space-y-4">
                        {/* Account Approvals */}
                        <div className="flex items-center justify-between border-b border-gray-100 pb-4 dark:border-[#343934]">
                            <div>
                                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                    Account Approvals
                                </p>
                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    Employee accounts waiting for approval
                                </p>
                            </div>

                            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                                Pending
                            </span>
                        </div>

                        {/* Leave Requests */}
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                                    Leave Requests
                                </p>
                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    Leave applications waiting for review
                                </p>
                            </div>

                            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                                Pending
                            </span>
                        </div>
                    </div>
                </div>

                {/* Recent Activities */}
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                        Recent Activities
                    </h3>

                    <div className="mt-4 flex flex-col items-center justify-center py-8 text-center">
                        <div className="mb-3 rounded-full bg-lime-100 p-3 dark:bg-lime-900/40">
                            <Clock className="h-6 w-6 text-lime-700 dark:text-[#8bd66b]" />
                        </div>

                        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                            No recent activities
                        </p>

                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Latest HRMS updates will appear here.
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: "Dashboard",
            href: dashboard(),
        },
    ],
};
