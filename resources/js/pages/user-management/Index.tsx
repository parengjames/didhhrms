import { Head, Link, router } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";

// Define the user account information returned by Laravel.
interface User {
    id: number;
    name: string;
    email: string;
    employee_id: number | null;
    employee: {
        id: number;
        employee_id: string;
        first_name: string;
        middle_name: string | null;
        last_name: string;
    } | null;
    role: string;
    account_status: string;
}

// Define pagination information.
interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface UserPaginator {
    data: User[];
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
}

// Define the page properties received from Laravel.
interface Props {
    users: UserPaginator;
    filters: {
        search?: string;
        role?: string;
        account_status?: string;
    };
    roles: string[];
    statuses: string[];
}

export default function UserManagementIndex({
    users,
    filters,
    roles,
    statuses,
}: Props) {
    // Manage search and filter values.
    const [search, setSearch] = useState(filters.search ?? "");
    const [role, setRole] = useState(filters.role ?? "");
    const [accountStatus, setAccountStatus] = useState(
        filters.account_status ?? ""
    );
    const isFirstRender = useRef(true);

    // Store the selected account for the Manage Account modal.
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    // Track the account action awaiting confirmation.
    const [confirmAction, setConfirmAction] = useState<
        "approve" | "deactivate" | "reactivate" | null
    >(null);

    // Apply server-side search and filtering with debounce.
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = window.setTimeout(() => {
            router.get(
                "/user-management",
                {
                    search,
                    role,
                    account_status: accountStatus,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [search, role, accountStatus]);

    return (
        <>
            <Head title="User Management" />

            <div className="space-y-6 p-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        User Management
                    </h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Manage user accounts, roles, and account access.
                    </p>
                </div>

                {/* User Table Card */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    {/* Card Header and Filters */}
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                        <div>
                            <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                Registered User Accounts
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {users.total} total accounts
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 sm:flex-row">
                            {/* Search Users */}
                            <div className="relative w-full sm:max-w-xs">
                                <Search
                                    size={18}
                                    className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                                />
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search users..."
                                    className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-3 pl-10 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                />
                            </div>

                            {/* Filter by Role */}
                            <select
                                value={role}
                                onChange={(event) =>
                                    setRole(event.target.value)
                                }
                                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                            >
                                <option value="">All Roles</option>
                                {roles.map((item) => (
                                    <option key={item} value={item}>
                                        {item.replace("_", " ").toUpperCase()}
                                    </option>
                                ))}
                            </select>

                            {/* Filter by Account Status */}
                            <select
                                value={accountStatus}
                                onChange={(event) =>
                                    setAccountStatus(event.target.value)
                                }
                                className="rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-700 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                            >
                                <option value="">All Statuses</option>
                                {statuses.map((item) => (
                                    <option key={item} value={item}>
                                        {item.toUpperCase()}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* User Records Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-[#202720] dark:text-gray-300">
                                <tr>
                                    <th className="px-6 py-3">User</th>
                                    <th className="px-6 py-3">Email</th>
                                    <th className="px-6 py-3">Employee ID</th>
                                    <th className="px-6 py-3">Role</th>
                                    <th className="px-6 py-3">
                                        Account Status
                                    </th>
                                    <th className="px-6 py-3">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {users.data.length > 0 ? (
                                    users.data.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="hover:bg-gray-50 dark:hover:bg-[#263329]"
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-800 dark:text-gray-100">
                                                {user.name}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {user.email}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {user.employee?.employee_id ??
                                                    "—"}
                                            </td>

                                            <td className="px-6 py-4 text-gray-700 dark:text-gray-200">
                                                {user.role
                                                    .replace("_", " ")
                                                    .toUpperCase()}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200">
                                                    {user.account_status.toUpperCase()}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                {/* Open the selected account in the Manage Account modal. */}
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedUser(user)
                                                    }
                                                    className="font-medium text-[#367c3c] hover:underline dark:text-green-400"
                                                >
                                                    Manage
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-10 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            No user accounts found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Page {users.current_page} of {users.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {users.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url ?? "#"}
                                    preserveScroll
                                    className={`rounded-md px-3 py-2 text-sm ${
                                        link.active
                                            ? "bg-[#367c3c] text-white"
                                            : link.url
                                            ? "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-[#263329] dark:text-gray-200"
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

            {/* Manage Account Modal */}
            {selectedUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]">
                        {/* Modal Header */}
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                Manage Account
                            </h2>

                            <button
                                type="button"
                                onClick={() => setSelectedUser(null)}
                                className="text-2xl text-gray-400 hover:text-gray-700 dark:hover:text-white"
                            >
                                &times;
                            </button>
                        </div>

                        {/* Account Information */}
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-500">
                                    Employee ID
                                </p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                    {selectedUser.employee?.employee_id ?? "—"}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Full Name
                                </p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                    {selectedUser.employee
                                        ? [
                                              selectedUser.employee.first_name,
                                              selectedUser.employee.middle_name,
                                              selectedUser.employee.last_name,
                                          ]
                                              .filter(Boolean)
                                              .join(" ")
                                        : selectedUser.name}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Email Address
                                </p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                    {selectedUser.email}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Account Role
                                </p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                    {selectedUser.role
                                        .replace("_", " ")
                                        .toUpperCase()}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Account Status
                                </p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                    {selectedUser.account_status.toUpperCase()}
                                </p>
                            </div>
                        </div>

                        {/* Modal Footer with Account Actions */}
                        <div className="mt-8 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setSelectedUser(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-[#263329]"
                            >
                                Close
                            </button>

                            {/* Show approval action for pending accounts. */}
                            {selectedUser.account_status === "pending" && (
                                <button
                                    type="button"
                                    onClick={() => setConfirmAction("approve")}
                                    className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-medium text-white hover:bg-[#2d6632]"
                                >
                                    Approve Account
                                </button>
                            )}

                            {/* Show deactivation action for active accounts. */}
                            {selectedUser.account_status === "active" && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setConfirmAction("deactivate")
                                    }
                                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                                >
                                    Deactivate Account
                                </button>
                            )}

                            {/* Show reactivation action for inactive accounts. */}
                            {selectedUser.account_status === "inactive" && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setConfirmAction("reactivate")
                                    }
                                    className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-medium text-white hover:bg-[#2d6632]"
                                >
                                    Reactivate Account
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Account Action Confirmation Modal */}
            {confirmAction && selectedUser && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]">
                        {/* Confirmation Modal Header */}
                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                            {confirmAction === "approve"
                                ? "Approve Account?"
                                : confirmAction === "deactivate"
                                ? "Deactivate Account?"
                                : "Reactivate Account?"}
                        </h2>

                        {/* Confirmation Message */}
                        <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                            {confirmAction === "approve"
                                ? `Are you sure you want to approve ${selectedUser.name}'s account?`
                                : confirmAction === "deactivate"
                                ? `Are you sure you want to deactivate ${selectedUser.name}'s account? They will lose access to the HRMS.`
                                : `Are you sure you want to reactivate ${selectedUser.name}'s account?`}
                        </p>

                        {/* Confirmation Modal Actions */}
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setConfirmAction(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-[#263329]"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                // Submit the selected account action to Laravel.
                                onClick={() => {
                                    const actionUrls = {
                                        approve: "approve",
                                        deactivate: "deactivate",
                                        reactivate: "reactivate",
                                    };

                                    router.patch(
                                        `/user-management/${selectedUser.id}/${actionUrls[confirmAction]}`,
                                        {},
                                        {
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setConfirmAction(null);
                                                setSelectedUser(null);
                                            },
                                        }
                                    );
                                }}
                                className={`rounded-lg px-4 py-2 text-sm font-medium text-white ${
                                    confirmAction === "deactivate"
                                        ? "bg-red-600 hover:bg-red-700"
                                        : "bg-[#367c3c] hover:bg-[#2d6632]"
                                }`}
                            >
                                Confirm
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
