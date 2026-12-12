
import { Head, router } from "@inertiajs/react";
import type { FormDataConvertible } from "@inertiajs/core";
import { useEffect, useRef, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Wallet } from "lucide-react";

// Defines the Salary Type record returned by Laravel.
interface SalaryType {
    id: number;
    name: string;
    description: string | null;
    compensations_count: number;
}

// Defines each pagination link returned by Laravel.
interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

// Defines the Laravel pagination response.
interface SalaryTypePaginator {
    data: SalaryType[];
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
}

// Defines the page properties received from the controller.
interface Props {
    salaryTypes: SalaryTypePaginator;
    filters: {
        search: string;
        sort: string;
        direction: "asc" | "desc";
    };
    flash?: {
        success?: string;
        error?: string;
    };
}

// Defines the Add/Edit form fields.
interface SalaryTypeForm {
    [key: string]: FormDataConvertible;
    name: string;
    description: string;
}

// Provides the default values for a new Salary Type.
const emptyForm: SalaryTypeForm = {
    name: "",
    description: "",
};

export default function SalaryTypeIndex({
    salaryTypes,
    filters,
    flash,
}: Props) {
    // Stores the search input and prevents an unnecessary initial request.
    const [search, setSearch] = useState(filters.search);
    const isFirstRender = useRef(true);

    // Stores the Add/Edit modal state and selected record.
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSalaryType, setEditingSalaryType] =
        useState<SalaryType | null>(null);

    // Stores the selected record for delete confirmation.
    const [salaryTypeToDelete, setSalaryTypeToDelete] =
        useState<SalaryType | null>(null);

    // Tracks form submission and deletion progress.
    const [processing, setProcessing] = useState(false);
    const [deleting, setDeleting] = useState(false);

    // Stores the form values and Laravel validation errors.
    const [form, setForm] = useState<SalaryTypeForm>(emptyForm);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Automatically performs server-side search while typing.
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = window.setTimeout(() => {
            router.get(
                "/configurations/salary-types",
                {
                    search,
                    sort: filters.sort,
                    direction: filters.direction,
                },
                {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true,
                }
            );
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [search]);

    // Sorts the Salary Type table by the selected column.
    const handleSort = (column: string) => {
        const newDirection =
            filters.sort === column && filters.direction === "asc"
                ? "desc"
                : "asc";

        router.get(
            "/configurations/salary-types",
            {
                search,
                sort: column,
                direction: newDirection,
            },
            {
                preserveState: true,
                preserveScroll: true,
            }
        );
    };

    // Displays the current sorting direction.
    const getSortIcon = (column: string) => {
        if (filters.sort !== column) return "↕";

        return filters.direction === "asc" ? "↑" : "↓";
    };

    // Opens a blank form for adding a Salary Type.
    const openAddModal = () => {
        setEditingSalaryType(null);
        setForm(emptyForm);
        setErrors({});
        setIsModalOpen(true);
    };

    // Opens the form with the selected Salary Type details.
    const openEditModal = (salaryType: SalaryType) => {
        setEditingSalaryType(salaryType);

        setForm({
            name: salaryType.name,
            description: salaryType.description ?? "",
        });

        setErrors({});
        setIsModalOpen(true);
    };

    // Closes the Add/Edit modal and resets its form.
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingSalaryType(null);
        setForm(emptyForm);
        setErrors({});
    };

    // Saves a new Salary Type or updates an existing one.
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setProcessing(true);
        setErrors({});

        const payload = {
            name: form.name,
            description: form.description,
        };

        const options = {
            onError: (validationErrors: Record<string, string>) => {
                setErrors(validationErrors);
            },
            onSuccess: () => {
                closeModal();
            },
            onFinish: () => {
                setProcessing(false);
            },
        };

        if (editingSalaryType) {
            router.put(
                `/configurations/salary-types/${editingSalaryType.id}`,
                payload,
                options
            );
        } else {
            router.post(
                "/configurations/salary-types",
                payload,
                options
            );
        }
    };

    // Opens the delete confirmation modal for the selected Salary Type.
    const handleDelete = (salaryType: SalaryType) => {
        setSalaryTypeToDelete(salaryType);
    };

    // Permanently deletes the selected Salary Type after confirmation.
    const confirmDelete = () => {
        if (!salaryTypeToDelete) return;

        setDeleting(true);

        router.delete(
            `/configurations/salary-types/${salaryTypeToDelete.id}`,
            {
                onSuccess: () => {
                    setSalaryTypeToDelete(null);
                },
                onFinish: () => {
                    setDeleting(false);
                },
            }
        );
    };

    // Defines the shared input styling for light and dark modes.
    const inputClass =
        "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white";

    return (
        <>
            <Head title="Salary Types" />

            <div className="space-y-6 p-4 md:p-6">
                {/* Page Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Salary Type Management
                        </h1>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage salary types used in employee compensation
                            records.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openAddModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#367c3c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#28632e]"
                    >
                        <Plus size={18} />
                        Add Salary Type
                    </button>
                </div>

                {/* Flash Messages */}
                {flash?.success && (
                    <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-900/30 dark:text-green-300">
                        {flash.success}
                    </div>
                )}

                {flash?.error && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-800 dark:bg-red-900/30 dark:text-red-300">
                        {flash.error}
                    </div>
                )}

                {/* Salary Type Table */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center dark:border-gray-700">
                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Salary Types
                            </h2>

                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {salaryTypes.total} total salary types
                            </p>
                        </div>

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
                                placeholder="Search salary types..."
                                className={`${inputClass} mt-0 pl-10`}
                            />
                        </div>
                    </div>

                    {/* Salary Type Table Columns */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-[#202720] dark:text-gray-300">
                                <tr>
                                    <th
                                        onClick={() => handleSort("name")}
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Salary Type {getSortIcon("name")}
                                    </th>

                                    <th className="px-6 py-4">
                                        Description
                                    </th>

                                    <th
                                        onClick={() =>
                                            handleSort("compensations_count")
                                        }
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Employee Records{" "}
                                        {getSortIcon("compensations_count")}
                                    </th>

                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            {/* Salary Type Table Rows */}
                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {salaryTypes.data.length > 0 ? (
                                    salaryTypes.data.map((salaryType) => (
                                        <tr
                                            key={salaryType.id}
                                            className="hover:bg-gray-50 dark:hover:bg-[#263329]"
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {salaryType.name}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {salaryType.description ||
                                                    "—"}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {salaryType.compensations_count}
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openEditModal(
                                                                salaryType
                                                            )
                                                        }
                                                        title="Edit salary type"
                                                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(
                                                                salaryType
                                                            )
                                                        }
                                                        title="Delete salary type"
                                                        className="rounded-lg p-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={4}
                                            className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            <Wallet
                                                size={32}
                                                className="mx-auto mb-3 text-gray-400"
                                            />

                                            {search
                                                ? "No matching salary types found."
                                                : "No salary types have been added yet."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Page {salaryTypes.current_page} of{" "}
                            {salaryTypes.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {salaryTypes.links.map((link, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    disabled={!link.url}
                                    onClick={() => {
                                        if (link.url) {
                                            router.visit(link.url);
                                        }
                                    }}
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
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add / Edit Salary Type Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                    <div className="my-auto w-full max-w-lg rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {editingSalaryType
                                        ? "Edit Salary Type"
                                        : "Add Salary Type"}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Enter the salary type information below.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeModal}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Salary Type Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 p-6"
                        >
                            {/* Salary Type Name */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Salary Type Name *
                                </label>

                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            name: event.target.value,
                                        })
                                    }
                                    placeholder="e.g. Monthly or Daily"
                                    maxLength={100}
                                    required
                                    className={inputClass}
                                />

                                {errors.name && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Salary Type Description */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Description
                                </label>

                                <textarea
                                    value={form.description}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            description: event.target.value,
                                        })
                                    }
                                    rows={3}
                                    placeholder="Enter a description (optional)"
                                    className={inputClass}
                                />

                                {errors.description && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            {/* Modal Actions */}
                            <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    disabled={processing}
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#28632e] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing
                                        ? "Saving..."
                                        : editingSalaryType
                                          ? "Update Salary Type"
                                          : "Save Salary Type"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {salaryTypeToDelete && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]"
                    >
                        {/* Delete Modal Header */}
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                                <Trash2 size={22} />
                            </div>

                            <div>
                                <h2
                                    id="delete-modal-title"
                                    className="text-lg font-semibold text-gray-900 dark:text-white"
                                >
                                    Delete Salary Type?
                                </h2>

                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Please review before continuing.
                                </p>
                            </div>
                        </div>

                        {/* Delete Modal Message */}
                        <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-gray-900 dark:text-white">
                                {salaryTypeToDelete.name}
                            </span>
                            ?

                            {salaryTypeToDelete.compensations_count > 0 ? (
                                <span className="mt-2 block text-red-600 dark:text-red-400">
                                    This salary type is currently used by{" "}
                                    {salaryTypeToDelete.compensations_count}{" "}
                                    employee compensation record(s) and cannot
                                    be deleted.
                                </span>
                            ) : (
                                <span className="mt-2 block">
                                    This salary type will be permanently
                                    removed.
                                </span>
                            )}
                        </p>

                        {/* Delete Modal Actions */}
                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setSalaryTypeToDelete(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={
                                    deleting ||
                                    salaryTypeToDelete.compensations_count > 0
                                }
                                onClick={confirmDelete}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {deleting ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
