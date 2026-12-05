import { Head, router } from "@inertiajs/react";
import type { FormDataConvertible } from "@inertiajs/core";
import { useEffect, useRef, useState } from "react";
import { Plus, Search, Pencil, Trash2, X, Clock } from "lucide-react";

interface ShiftSchedule {
    id: number;
    name: string;
    start_time: string | null;
    end_time: string | null;
    description: string | null;
    status: "active" | "inactive";
    employment_assignments_count: number;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface ShiftSchedulePaginator {
    data: ShiftSchedule[];
    current_page: number;
    last_page: number;
    links: PaginationLink[];
    total: number;
}

interface Props {
    shiftSchedules: ShiftSchedulePaginator;
    flash?: {
        success?: string;
        error?: string;
    };
    sort: string;
    direction: "asc" | "desc";
    search: string;
}

interface ShiftScheduleForm {
    [key: string]: FormDataConvertible;
    name: string;
    start_time: string;
    start_period: "AM" | "PM";
    end_time: string;
    end_period: "AM" | "PM";
    description: string;
    status: "active" | "inactive";
}

const emptyForm: ShiftScheduleForm = {
    name: "",
    start_time: "08:00",
    start_period: "AM",
    end_time: "05:00",
    end_period: "PM",
    description: "",
    status: "active",
};

function formatTime(time: string | null): {
    time: string;
    period: "AM" | "PM";
} {
    if (!time) {
        return {
            time: "",
            period: "AM",
        };
    }

    const [hours, minutes] = time.split(":");
    const hour = Number(hours);

    return {
        time: `${String(hour % 12 || 12).padStart(2, "0")}:${minutes}`,
        period: hour >= 12 ? "PM" : "AM",
    };
}

function displayTime(time: string | null): string {
    if (!time) return "Flexible";

    const formatted = formatTime(time);

    return `${formatted.time} ${formatted.period}`;
}

interface TimePickerProps {
    value: string;
    period: "AM" | "PM";
    onTimeChange: (value: string) => void;
    onPeriodChange: (value: "AM" | "PM") => void;
}

function TimePicker({
    value,
    period,
    onTimeChange,
    onPeriodChange,
}: TimePickerProps) {
    const selectClass =
        "min-w-0 rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white";

    return (
        <div className="flex w-full items-center gap-2 rounded-lg border border-gray-300 bg-white p-2 dark:border-gray-600 dark:bg-[#202720]">
            <select
                value={value.split(":")[0] || ""}
                onChange={(event) => {
                    const minutes = value.split(":")[1] || "00";
                    onTimeChange(
                        event.target.value
                            ? `${event.target.value}:${minutes}`
                            : ""
                    );
                }}
                className={`${selectClass} flex-1 border-0`}
            >
                <option value="">Hour</option>
                {Array.from({ length: 12 }, (_, index) => {
                    const hour = String(index + 1).padStart(2, "0");

                    return (
                        <option key={hour} value={hour}>
                            {hour}
                        </option>
                    );
                })}
            </select>

            <span className="font-semibold text-gray-400">:</span>

            <select
                value={value.split(":")[1] || ""}
                onChange={(event) => {
                    const hour = value.split(":")[0] || "12";
                    onTimeChange(
                        event.target.value
                            ? `${hour}:${event.target.value}`
                            : ""
                    );
                }}
                className={`${selectClass} flex-1 border-0`}
            >
                <option value="">Min</option>
                {Array.from({ length: 60 }, (_, index) => {
                    const minute = String(index).padStart(2, "0");

                    return (
                        <option key={minute} value={minute}>
                            {minute}
                        </option>
                    );
                })}
            </select>

            <select
                value={period}
                onChange={(event) =>
                    onPeriodChange(event.target.value as "AM" | "PM")
                }
                className={`${selectClass} w-20 border-0`}
            >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
            </select>
        </div>
    );
}

export default function ShiftScheduleIndex({
    shiftSchedules,
    flash,
    sort,
    direction,
    search: initialSearch,
}: Props) {
    const [search, setSearch] = useState(initialSearch);
    const isFirstRender = useRef(true);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingShift, setEditingShift] = useState<ShiftSchedule | null>(
        null
    );
    const [shiftToDelete, setShiftToDelete] = useState<ShiftSchedule | null>(
        null
    );

    const [deleting, setDeleting] = useState(false);
    const [processing, setProcessing] = useState(false);

    const [form, setForm] = useState<ShiftScheduleForm>(emptyForm);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Server-side search
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timeout = window.setTimeout(() => {
            router.get(
                "/configurations/shift-schedules",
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
            "/configurations/shift-schedules",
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
        setEditingShift(null);
        setForm(emptyForm);
        setErrors({});
        setIsModalOpen(true);
    };

    // Open Edit modal
    const openEditModal = (shift: ShiftSchedule) => {
        const start = formatTime(shift.start_time);
        const end = formatTime(shift.end_time);

        setEditingShift(shift);

        setForm({
            name: shift.name,
            start_time: start.time,
            start_period: start.period,
            end_time: end.time,
            end_period: end.period,
            description: shift.description ?? "",
            status: shift.status,
        });

        setErrors({});
        setIsModalOpen(true);
    };

    // Close Add / Edit modal
    const closeModal = () => {
        setIsModalOpen(false);
        setEditingShift(null);
        setForm(emptyForm);
        setErrors({});
    };

    // Save Shift Schedule
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setProcessing(true);
        setErrors({});

        const payload = {
            name: form.name,
            start_time: form.start_time
                ? `${form.start_time} ${form.start_period}`
                : null,
            end_time: form.end_time
                ? `${form.end_time} ${form.end_period}`
                : null,
            description: form.description,
            status: form.status,
        };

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

        if (editingShift) {
            router.put(
                `/configurations/shift-schedules/${editingShift.id}`,
                payload,
                options
            );
        } else {
            router.post("/configurations/shift-schedules", payload, options);
        }
    };

    // Open Delete confirmation modal
    const handleDelete = (shift: ShiftSchedule) => {
        setShiftToDelete(shift);
    };

    // Confirm Delete
    const confirmDelete = () => {
        if (!shiftToDelete) return;

        setDeleting(true);

        router.delete(`/configurations/shift-schedules/${shiftToDelete.id}`, {
            onSuccess: () => {
                setShiftToDelete(null);
            },
            onFinish: () => {
                setDeleting(false);
            },
        });
    };

    // Activate / Deactivate Shift Schedule
    const handleStatusToggle = (shift: ShiftSchedule) => {
        const newStatus = shift.status === "active" ? "inactive" : "active";

        const start = formatTime(shift.start_time);
        const end = formatTime(shift.end_time);

        router.put(`/configurations/shift-schedules/${shift.id}`, {
            name: shift.name,
            start_time: shift.start_time
                ? `${start.time} ${start.period}`
                : null,
            end_time: shift.end_time
                ? `${end.time} ${end.time ? end.period : "AM"}`
                : null,
            description: shift.description ?? "",
            status: newStatus,
        });
    };

    const inputClass =
        "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white";

    return (
        <>
            <Head title="Shift Schedules" />

            <div className="space-y-6 p-4 md:p-6">
                {/* Page Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Shift Schedule Management
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Manage employee work schedules and shift hours.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openAddModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#367c3c] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#28632e]"
                    >
                        <Plus size={18} />
                        Add Shift Schedule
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

                {/* Shift Schedule Table */}
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <div className="flex flex-col justify-between gap-4 border-b border-gray-200 p-5 sm:flex-row sm:items-center dark:border-gray-700">
                        <div>
                            <h2 className="font-semibold text-gray-900 dark:text-white">
                                Shift Schedules
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                {shiftSchedules.total} total schedules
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
                                placeholder="Search shift schedules..."
                                className={`${inputClass} mt-0 pl-10`}
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-600 dark:bg-[#202720] dark:text-gray-300">
                                <tr>
                                    <th
                                        onClick={() => handleSort("name")}
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Schedule Name {getSortIcon("name")}
                                    </th>

                                    <th
                                        onClick={() => handleSort("start_time")}
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        Start Time {getSortIcon("start_time")}
                                    </th>

                                    <th
                                        onClick={() => handleSort("end_time")}
                                        className="cursor-pointer px-6 py-4 hover:text-[#367c3c]"
                                    >
                                        End Time {getSortIcon("end_time")}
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
                                {shiftSchedules.data.length > 0 ? (
                                    shiftSchedules.data.map((shift) => (
                                        <tr
                                            key={shift.id}
                                            className="hover:bg-gray-50 dark:hover:bg-[#263329]"
                                        >
                                            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                                                {shift.name}
                                                {shift.description && (
                                                    <p className="mt-1 text-xs font-normal text-gray-500 dark:text-gray-400">
                                                        {shift.description}
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {displayTime(shift.start_time)}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {displayTime(shift.end_time)}
                                            </td>

                                            <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                                                {
                                                    shift.employment_assignments_count
                                                }
                                            </td>

                                            <td className="px-6 py-4">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleStatusToggle(
                                                            shift
                                                        )
                                                    }
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                        shift.status ===
                                                        "active"
                                                            ? "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                                                            : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
                                                    }`}
                                                >
                                                    {shift.status}
                                                </button>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            openEditModal(shift)
                                                        }
                                                        title="Edit shift schedule"
                                                        className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/20"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleDelete(shift)
                                                        }
                                                        title="Delete shift schedule"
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
                                            colSpan={6}
                                            className="px-6 py-12 text-center text-gray-500 dark:text-gray-400"
                                        >
                                            <Clock
                                                size={32}
                                                className="mx-auto mb-3 text-gray-400"
                                            />

                                            {search
                                                ? "No matching shift schedules found."
                                                : "No shift schedules have been added yet."}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Page {shiftSchedules.current_page} of{" "}
                            {shiftSchedules.last_page}
                        </p>

                        <div className="flex flex-wrap gap-1">
                            {shiftSchedules.links.map((link, index) => (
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
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
                    <div className="my-auto w-full max-w-lg rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {editingShift
                                        ? "Edit Shift Schedule"
                                        : "Add Shift Schedule"}
                                </h2>

                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Enter the employee shift information below.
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

                        <form onSubmit={handleSubmit} className="space-y-5 p-6">
                            {/* Schedule Name */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Schedule Name *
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
                                    placeholder="e.g. Regular Day Shift"
                                    className={inputClass}
                                />

                                {errors.name && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* Start Time */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    Start Time
                                </label>

                                <TimePicker
                                    value={form.start_time}
                                    period={form.start_period}
                                    onTimeChange={(value) =>
                                        setForm({ ...form, start_time: value })
                                    }
                                    onPeriodChange={(value) =>
                                        setForm({
                                            ...form,
                                            start_period: value,
                                        })
                                    }
                                />

                                {errors.start_time && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.start_time}
                                    </p>
                                )}
                            </div>

                            {/* End Time */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                    End Time
                                </label>

                                <TimePicker
                                    value={form.end_time}
                                    period={form.end_period}
                                    onTimeChange={(value) =>
                                        setForm({ ...form, end_time: value })
                                    }
                                    onPeriodChange={(value) =>
                                        setForm({ ...form, end_period: value })
                                    }
                                />

                                {errors.end_time && (
                                    <p className="mt-1 text-xs text-red-500">
                                        {errors.end_time}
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
                                    placeholder="Enter shift description (optional)"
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
                                        : editingShift
                                        ? "Update Schedule"
                                        : "Save Schedule"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {shiftToDelete && (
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
                                    Delete Shift Schedule?
                                </h2>

                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    This action cannot be undone.
                                </p>
                            </div>
                        </div>

                        <p className="mb-6 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-gray-900 dark:text-white">
                                {shiftToDelete.name}
                            </span>
                            ? This shift schedule will be permanently removed.
                        </p>

                        <div className="flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setShiftToDelete(null)}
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
