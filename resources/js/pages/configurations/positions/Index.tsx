
import { Head, router } from "@inertiajs/react";
import type { FormDataConvertible } from "@inertiajs/core";
import { useEffect, useRef, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    BriefcaseBusiness,
} from "lucide-react";

interface Position {
    id: number;
    position_name: string;
    description: string | null;
    status: "active" | "inactive";
    employment_assignments_count: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface PositionPaginator {
    data: Position[];
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
}

interface Props {
    positions: PositionPaginator;
    flash?: {
        success?: string;
        error?: string;
    };
    sort: string;
    direction: "asc" | "desc";
    search: string;
}

interface PositionForm {
    [key: string]: FormDataConvertible;
    position_name: string;
    description: string;
    status: "active" | "inactive";
}

const emptyForm: PositionForm = {
    position_name: "",
    description: "",
    status: "active",
};

export default function PositionIndex({
    positions,
    flash,
    sort,
    direction,
    search: initialSearch,
}: Props) {
    const [search, setSearch] = useState(initialSearch);
    const isFirstRender = useRef(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPosition, setEditingPosition] =
        useState<Position | null>(null);
    const [positionToDelete, setPositionToDelete] =
        useState<Position | null>(null);

    const [deleting, setDeleting] = useState(false);
    const [processing, setProcessing] = useState(false);

    const [form, setForm] = useState<PositionForm>(emptyForm);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Server-side search
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = window.setTimeout(() => {
            router.get(
                "/configurations/positions",
                {
                    search,
                    sort,
                    direction,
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

    // Handle sorting
    const handleSort = (column: string) => {
        const newDirection =
            sort === column && direction === "asc" ? "desc" : "asc";

        router.get(
            "/configurations/positions",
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

    const getSortIcon = (column: string) => {
        if (sort !== column) return "↕";

        return direction === "asc" ? "↑" : "↓";
    };

    // Open Add modal
    const openAddModal = () => {
        setEditingPosition(null);
        setForm(emptyForm);
        setErrors({});
        setIsModalOpen(true);
    };

    // Open Edit modal
    const openEditModal = (position: Position) => {
        setEditingPosition(position);

        setForm({
            position_name: position.position_name,
            description: position.description ?? "",
            status: position.status,
        });

        setErrors({});
        setIsModalOpen(true);
    };

    // Close Add / Edit modal
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingPosition(null);
        setForm(emptyForm);
        setErrors({});
    };

    // Save Position
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setProcessing(true);
        setErrors({});

        const options = {
            onError: (validationErrors: Record<string, string>) => {
                setErrors(validationErrors);
                setProcessing(false);
            },
            onSuccess: () => {
                closeModal();
                setProcessing(false);
            },
            onFinish: () => setProcessing(false),
        };

        if (editingPosition) {
            router.put(
                `/configurations/positions/${editingPosition.id}`,
                form,
                options
            );
        } else {
            router.post("/configurations/positions", form, options);
        }
    };

    // Open Delete confirmation modal
    const handleDelete = (position: Position) => {
        setPositionToDelete(position);
    };

    // Confirm Delete
    const confirmDelete = () => {
        if (!positionToDelete) return;

        setDeleting(true);

        router.delete(
            `/configurations/positions/${positionToDelete.id}`,
            {
                onSuccess: () => {
                    setPositionToDelete(null);
                },
                onFinish: () => {
                    setDeleting(false);
                },
            }
        );
    };

    // Activate / Deactivate Position
    const handleStatusToggle = (position: Position) => {
        const newStatus =
            position.status === "active" ? "inactive" : "active";

        router.put(`/configurations/positions/${position.id}`, {
            position_name: position.position_name,
            description: position.description ?? "",
            status: newStatus,
        });
    };

    const inputClass =
        "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white";

    return (
        <>
            <Head title="Positions" />

            <div className="space-y-6 p-4 md:p-6">
                {/* Page Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Position Management
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage hospital positions and job titles.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openAddModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#367c3c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#28632e]"
                    >
                        <Plus size={18} />
                        Add Position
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

                {/* Position Table */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center dark:border-gray-700">
                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Positions
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {positions.total} total positions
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
                                placeholder="Search positions..."
                                className={`${inputClass} mt-0 pl-10`}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-[#202720] dark:text-gray-300">
                                <tr>
                                    <th
                                        onClick={() =>
                                            handleSort("position_name")
                                        }
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Position{" "}
                                        {getSortIcon("position_name")}
                                    </th>

                                    <th className="px-6 py-4">
                                        Description
                                    </th>

                                    <th
                                        onClick={() =>
                                            handleSort(
                                                "employment_assignments_count"
                                            )
                                        }
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Assignments{" "}
                                        {getSortIcon(
                                            "employment_assignments_count"
                                        )}
                                    </th>

                                    <th
                                        onClick={() => handleSort("status")}
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Status {getSortIcon("status")}
                                    </th>

                                    <th className="px-6 py-4 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                                {positions.data.length > 0 ? (
                                    positions.data.map((position) => (
                                        <tr
                                            key={position.id}
                                            className="hover:bg-gray-50 dark:hover:bg-[#263329]"
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {position.position_name}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {position.description || "—"}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {position.employment_assignments_count}
                                            </td>

                                            <td className="px-6 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleStatusToggle(
                                                            position
                                                        )
                                                    }
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                        position.status ===
                                                        "active"
                                                            ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                                                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                                                    }`}
                                                >
                                                    {position.status}
                                                </button>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openEditModal(
                                                                position
                                                            )
                                                        }
                                                        title="Edit position"
                                                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(
                                                                position
                                                            )
                                                        }
                                                        title="Delete position"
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
                                            colSpan={5}
                                            className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            <BriefcaseBusiness
                                                size={32}
                                                className="mx-auto mb-3 text-gray-400"
                                            />

                                            {search
                                                ? "No matching positions found."
                                                : "No positions have been added yet."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Page {positions.current_page} of{" "}
                            {positions.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {positions.links.map((link, index) => (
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

            {/* Add / Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-lg rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {editingPosition
                                        ? "Edit Position"
                                        : "Add Position"}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Enter the position information below.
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

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-5 p-6"
                        >
                            {/* Position Name */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Position Name *
                                </label>

                                <input
                                    type="text"
                                    value={form.position_name}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            position_name: event.target.value,
                                        })
                                    }
                                    placeholder="Enter position name"
                                    className={inputClass}
                                />

                                {errors.position_name && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.position_name}
                                    </p>
                                )}
                            </div>

                            {/* Description */}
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
                                    placeholder="Enter position description (optional)"
                                    className={inputClass}
                                />

                                {errors.description && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.description}
                                    </p>
                                )}
                            </div>

                            {/* Status */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Status
                                </label>

                                <select
                                    value={form.status}
                                    onChange={(event) =>
                                        setForm({
                                            ...form,
                                            status: event.target.value as
                                                | "active"
                                                | "inactive",
                                        })
                                    }
                                    className={inputClass}
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>

                            {/* Modal Actions */}
                            <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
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
                                        : editingPosition
                                          ? "Update Position"
                                          : "Save Position"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {positionToDelete && (
                <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-modal-title"
                        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]"
                    >
                        <div className="mb-4 flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
                                <Trash2 size={22} />
                            </div>

                            <div>
                                <h2
                                    id="delete-modal-title"
                                    className="text-lg font-semibold text-gray-900 dark:text-white"
                                >
                                    Delete Position?
                                </h2>

                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    This action cannot be undone.
                                </p>
                            </div>
                        </div>

                        <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-gray-900 dark:text-white">
                                {positionToDelete.position_name}
                            </span>
                            ? This position will be permanently removed.
                        </p>

                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setPositionToDelete(null)}
                                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={confirmDelete}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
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
