import { Head, Link } from "@inertiajs/react";

interface Employee {
    id: number;
    employee_id: string;
    first_name: string;
    middle_name: string | null;
    last_name: string;
    email: string | null;
    record_status: string;
    gender?: {
        name: string;
    } | null;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface EmployeePaginator {
    data: Employee[];
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
}

interface Props {
    employees: EmployeePaginator;
    flash: {
        success?: string | null;
    };
}

export default function EmployeeIndex({ employees, flash }: Props) {
    return (
        <>
            <Head title="Employee Management" />

            <div className="space-y-6 p-6">
                {/* Flash Message */}
                {flash.success && (
                    <div
                        role="alert"
                        className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300"
                    >
                        <span>✓</span>
                        {flash.success}
                    </div>
                )}
                {/* Page Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Employee Management
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage and view hospital employee records.
                        </p>
                    </div>

                    <Link
                        href="/employees/create"
                        className="rounded-lg bg-[#367c3c] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#28632e]"
                    >
                        + Add Employee
                    </Link>
                </div>

                {/* Employee Table Card */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    {/* Card Header */}
                    <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                        <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                            Employee Records
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            {employees.total} total employees
                        </p>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-[#202720] dark:text-gray-300">
                                <tr>
                                    <th className="px-6 py-3">Employee ID</th>
                                    <th className="px-6 py-3">Employee Name</th>
                                    <th className="px-6 py-3">Email</th>
                                    <th className="px-6 py-3">Gender</th>
                                    <th className="px-6 py-3">Status</th>
                                    <th className="px-6 py-3">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {employees.data.length > 0 ? (
                                    employees.data.map((employee) => (
                                        <tr
                                            key={employee.id}
                                            className="hover:bg-gray-50 dark:hover:bg-[#263329]"
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-100">
                                                {employee.employee_id}
                                            </td>

                                            <td className="px-6 py-4 text-gray-800 dark:text-gray-100">
                                                {employee.last_name},{" "}
                                                {employee.first_name}{" "}
                                                {employee.middle_name ?? ""}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {employee.email ?? "—"}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {employee.gender?.name ?? "—"}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700 dark:bg-green-900/40 dark:text-green-300">
                                                    {employee.record_status}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <Link
                                                    href={`/employees/${employee.id}`}
                                                    className="font-medium text-[#367c3c] hover:underline dark:text-green-400"
                                                >
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            No employee records found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Page {employees.current_page} of{" "}
                            {employees.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {employees.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? "#"}
                                    preserveScroll
                                    className={`rounded-md px-3 py-2 text-sm ${
                                        link.active
                                            ? "bg-[#367c3c] text-white"
                                            : link.url
                                            ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#263329] dark:text-gray-200 dark:hover:bg-[#344638]"
                                            : "cursor-not-allowed bg-gray-50 text-gray-400 dark:bg-[#202720] dark:text-gray-500"
                                    }`}
                                >
                                    <span
                                        dangerouslySetInnerHTML={{
                                            __html: link.label,
                                        }}
                                    />
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
