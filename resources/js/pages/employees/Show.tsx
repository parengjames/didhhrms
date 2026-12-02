import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";

interface EmployeeAddress {
    id: number;
    address_type: "current" | "permanent";
    address_line: string;
    barangay: string;
    city_municipality: string;
    province: string;
    postal_code: string | null;
}

interface EmploymentStatusOption {
    id: number;
    name: string;
}

interface PositionOption {
    id: number;
    position_name: string;
}

interface DepartmentOption {
    id: number;
    department_name: string;
}

interface DivisionOption {
    id: number;
    department_id: number;
    division_name: string;
}

interface JobLevelOption {
    id: number;
    name: string;
}

interface ShiftScheduleOption {
    id: number;
    name: string;
    start_time: string;
    end_time: string;
}

interface EmploymentOptions {
    employeeStatuses: EmploymentStatusOption[];
    employmentStatuses: EmploymentStatusOption[];
    positions: PositionOption[];
    departments: DepartmentOption[];
    divisions: DivisionOption[];
    jobLevels: JobLevelOption[];
    shiftSchedules: ShiftScheduleOption[];
}

interface EmploymentAssignment {
    id: number;
    position_id: number | null;
    department_id: number | null;
    division_id: number | null;
    job_level_id: number | null;
    shift_schedule_id: number | null;
    effective_from: string | null;
    effective_to: string | null;
    immediate_supervisor: string | null;
    work_location: string | null;
    position: PositionOption | null;
    department: DepartmentOption | null;
    division: DivisionOption | null;
    job_level: JobLevelOption | null;
    shift_schedule: ShiftScheduleOption | null;
}

interface EmployeeEmployment {
    id: number;
    date_hired: string | null;
    date_regularization: string | null;
    separation_date: string | null;
    employment_status_id: number | null;
    employment_status: EmploymentStatusOption | null;
    assignments: EmploymentAssignment[];
}

interface Employee {
    id: number;
    employee_id: string;
    first_name: string;
    middle_name: string | null;
    last_name: string;
    picture: string | null;
    date_of_birth: string;
    place_of_birth: string;
    contact_number: string;
    email: string | null;
    record_status: string;
    gender: { id: number; name: string } | null;
    civil_status: { id: number; name: string } | null;
    nationality: { id: number; name: string } | null;
    addresses: EmployeeAddress[];
    employee_status_id: number | null;
    employee_status: EmploymentStatusOption | null;
    employments: EmployeeEmployment[];
}

interface Props {
    employee: Employee;
    employmentOptions: EmploymentOptions;
}

export default function Show({ employee, employmentOptions }: Props) {
    const fullName = [
        employee.first_name,
        employee.middle_name,
        employee.last_name,
    ]
        .filter(Boolean)
        .join(" ");

    const currentAddress = employee.addresses.find(
        (address) => address.address_type === "current"
    );

    const permanentAddress = employee.addresses.find(
        (address) => address.address_type === "permanent"
    );

    const formatAddress = (address?: EmployeeAddress) => {
        if (!address) return "No address available";

        return [
            address.address_line,
            address.barangay,
            address.city_municipality,
            address.province,
            address.postal_code,
        ]
            .filter(Boolean)
            .join(", ");
    };
    // Function to format date in "Month Day, Year" format
    const formatDate = (date: string | null) => {
        if (!date) return "—";

        const [year, month, day] = date.slice(0, 10).split("-").map(Number);

        return new Date(year, month - 1, day).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
        });
    };
    // State to manage the active tab in the employment records section
    const [activeTab, setActiveTab] = useState<
        "employment" | "compensation" | "government"
    >("employment");
    // State to manage the visibility of the employment modal
    const [showEmploymentModal, setShowEmploymentModal] = useState(false);
    // State to manage the visibility of the compensation modal
    const latestEmployment = employee.employments?.[0] ?? null;
    // Find the current assignment (the one with effective_to as null) from the latest employment
    const currentAssignment =
        latestEmployment?.assignments?.find(
            (assignment) => assignment.effective_to === null
        ) ?? null;

    const { data, setData, post, processing, errors, reset } = useForm({
        employee_status_id: employee.employee_status_id?.toString() ?? "",

        employment_status_id:
            latestEmployment?.employment_status_id?.toString() ?? "",

        date_hired: latestEmployment?.date_hired?.slice(0, 10) ?? "",
        date_regularization:
            latestEmployment?.date_regularization?.slice(0, 10) ?? "",
        separation_date: latestEmployment?.separation_date?.slice(0, 10) ?? "",

        position_id: currentAssignment?.position_id?.toString() ?? "",
        department_id: currentAssignment?.department_id?.toString() ?? "",
        division_id: currentAssignment?.division_id?.toString() ?? "",
        job_level_id: currentAssignment?.job_level_id?.toString() ?? "",
        immediate_supervisor: currentAssignment?.immediate_supervisor ?? "",
        work_location: currentAssignment?.work_location ?? "",
        shift_schedule_id:
            currentAssignment?.shift_schedule_id?.toString() ?? "",
    });
    // Function to handle the submission of employment details
    const submitEmploymentDetails = (e: React.FormEvent) => {
        e.preventDefault();

        post(`/employees/${employee.id}/employment-details`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowEmploymentModal(false);
            },
        });
    };
    // Find the selected employment status, position, department, division, job level, and shift schedule based on the current form data
    const selectedShiftSchedule = employmentOptions.shiftSchedules.find(
        (schedule) => schedule.id.toString() === data.shift_schedule_id
    );
    // Filter the available divisions based on the selected department
    const availableDivisions = employmentOptions.divisions.filter(
        (division) => division.department_id.toString() === data.department_id
    );

    const sectionTitle =
        "mb-4 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-white";

    const labelClass = "text-sm text-gray-500 dark:text-gray-400";

    const valueClass = "mt-1 text-sm font-medium text-gray-900 dark:text-white";

    return (
        <>
            <Head title={`Employee Profile - ${fullName}`} />

            <div className="space-y-6 p-4 md:p-6">
                {/* Page Header */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Employee Profile
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            View employee personal and address information.
                        </p>
                    </div>

                    <Link
                        href="/employees"
                        className="inline-flex w-fit items-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                    >
                        ← Back to Employees
                    </Link>
                </div>

                {/* Employee Header Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <div className="flex flex-col items-center gap-5 sm:flex-row">
                        <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#A8CBAA] bg-[#E5F1E6] dark:border-[#477B53] dark:bg-[#20382A]">
                            {employee.picture ? (
                                <img
                                    src={`/storage/${employee.picture}`}
                                    alt={fullName}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <span className="text-3xl font-bold text-[#367c3c] dark:text-green-400">
                                    {employee.first_name.charAt(0)}
                                    {employee.last_name.charAt(0)}
                                </span>
                            )}
                        </div>

                        <div className="text-center sm:text-left">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                                {fullName}
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Employee ID: {employee.employee_id}
                            </p>
                            <span className="mt-3 inline-flex rounded-full bg-[#E5F1E6] px-3 py-1 text-xs font-semibold text-[#367c3c] dark:bg-[#20382A] dark:text-green-400">
                                {employee.record_status ?? "No status"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Employee Information */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <h2 className={sectionTitle}>1. Employee Information</h2>

                    {/* Personal Information */}
                    <h3 className="mb-4 text-base font-semibold text-[#367c3c]">
                        Personal Information
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                            <p className={labelClass}>First Name</p>
                            <p className={valueClass}>{employee.first_name}</p>
                        </div>

                        <div>
                            <p className={labelClass}>Middle Name</p>
                            <p className={valueClass}>
                                {employee.middle_name || "—"}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Last Name</p>
                            <p className={valueClass}>{employee.last_name}</p>
                        </div>

                        <div>
                            <p className={labelClass}>Gender</p>
                            <p className={valueClass}>
                                {employee.gender?.name || "—"}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Civil Status</p>
                            <p className={valueClass}>
                                {employee.civil_status?.name || "—"}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Date of Birth</p>
                            <p className={valueClass}>
                                {formatDate(employee.date_of_birth)}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Place of Birth</p>
                            <p className={valueClass}>
                                {employee.place_of_birth || "—"}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Nationality</p>
                            <p className={valueClass}>
                                {employee.nationality?.name || "—"}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Contact Number</p>
                            <p className={valueClass}>
                                {employee.contact_number || "—"}
                            </p>
                        </div>

                        <div>
                            <p className={labelClass}>Email Address</p>
                            <p className={valueClass}>
                                {employee.email || "—"}
                            </p>
                        </div>
                    </div>

                    {/* Address Information */}
                    <div className="mt-8">
                        <h3 className="mb-4 text-base font-semibold text-[#367c3c]">
                            Address Information
                        </h3>

                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">
                                    Current Address
                                </h4>
                                <p className={valueClass}>
                                    {formatAddress(currentAddress)}
                                </p>
                            </div>

                            <div className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
                                <h4 className="mb-3 font-semibold text-gray-900 dark:text-white">
                                    Permanent Address
                                </h4>
                                <p className={valueClass}>
                                    {formatAddress(permanentAddress)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Employment Records */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    {/* Section Heading */}
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                            2. Employment Records
                        </h2>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            View and manage employee employment records.
                        </p>
                    </div>

                    {/* Centered Tabs */}
                    <div className="mb-6 flex justify-center">
                        <div className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-xl bg-gray-100 p-1 dark:bg-[#202720]">
                            <button
                                type="button"
                                onClick={() => setActiveTab("employment")}
                                className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                    activeTab === "employment"
                                        ? "bg-[#367c3c] text-white shadow-sm"
                                        : "text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-[#303b32]"
                                }`}
                            >
                                Employment Details
                            </button>

                            <button
                                type="button"
                                onClick={() => setActiveTab("compensation")}
                                className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                    activeTab === "compensation"
                                        ? "bg-[#367c3c] text-white shadow-sm"
                                        : "text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-[#303b32]"
                                }`}
                            >
                                Compensation & Payroll Details
                            </button>

                            <button
                                type="button"
                                onClick={() => setActiveTab("government")}
                                className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                    activeTab === "government"
                                        ? "bg-[#367c3c] text-white shadow-sm"
                                        : "text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-[#303b32]"
                                }`}
                            >
                                Government Benefits
                            </button>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="min-h-[250px] rounded-xl border border-gray-200 p-5 dark:border-gray-700">
                        {activeTab === "employment" && (
                            <div>
                                <div className="mb-6 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                                            Employment Details
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            View and manage employee employment
                                            information.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowEmploymentModal(true)
                                        }
                                        className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6832]"
                                    >
                                        {latestEmployment ? "Update" : "Add"}
                                    </button>
                                </div>

                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {latestEmployment
                                        ? "Employment details are available. The details panel will be connected next."
                                        : "No employment details have been added yet."}
                                </p>
                            </div>
                        )}

                        {activeTab === "compensation" && (
                            <div>
                                <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                                    Compensation & Payroll Details
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Compensation and payroll information will be
                                    displayed here.
                                </p>
                            </div>
                        )}

                        {activeTab === "government" && (
                            <div>
                                <h3 className="mb-2 text-base font-semibold text-gray-900 dark:text-white">
                                    Government Benefits Details
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Government benefits information will be
                                    displayed here.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
                {showEmploymentModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        {latestEmployment
                                            ? "Update Employment Details"
                                            : "Add Employment Details"}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        All fields are optional.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowEmploymentModal(false)
                                    }
                                    className="text-xl text-gray-500 hover:text-gray-800 dark:hover:text-white"
                                >
                                    ×
                                </button>
                            </div>

                            <form onSubmit={submitEmploymentDetails}>
                                <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
                                    {/* Employee and Employment Status */}
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Employee Status
                                            </label>
                                            <select
                                                value={data.employee_status_id}
                                                onChange={(e) =>
                                                    setData(
                                                        "employee_status_id",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Employee Status
                                                </option>
                                                {employmentOptions.employeeStatuses.map(
                                                    (option) => (
                                                        <option
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {option.name}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Employment Status
                                            </label>
                                            <select
                                                value={
                                                    data.employment_status_id
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "employment_status_id",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Employment Status
                                                </option>
                                                {employmentOptions.employmentStatuses.map(
                                                    (option) => (
                                                        <option
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {option.name}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Job Title and Job Level */}
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Job Title
                                            </label>
                                            <select
                                                value={data.position_id}
                                                onChange={(e) =>
                                                    setData(
                                                        "position_id",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Job Title
                                                </option>
                                                {employmentOptions.positions.map(
                                                    (option) => (
                                                        <option
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {
                                                                option.position_name
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Job Level / Rank
                                            </label>
                                            <select
                                                value={data.job_level_id}
                                                onChange={(e) =>
                                                    setData(
                                                        "job_level_id",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Job Level / Rank
                                                </option>
                                                {employmentOptions.jobLevels.map(
                                                    (option) => (
                                                        <option
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {option.name}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Department and Division */}
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Department
                                            </label>
                                            <select
                                                value={data.department_id}
                                                onChange={(e) => {
                                                    setData((previous) => ({
                                                        ...previous,
                                                        department_id:
                                                            e.target.value,
                                                        division_id: "",
                                                    }));
                                                }}
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Department
                                                </option>
                                                {employmentOptions.departments.map(
                                                    (option) => (
                                                        <option
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {
                                                                option.department_name
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Division
                                            </label>
                                            <select
                                                value={data.division_id}
                                                onChange={(e) =>
                                                    setData(
                                                        "division_id",
                                                        e.target.value
                                                    )
                                                }
                                                disabled={!data.department_id}
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Division
                                                </option>
                                                {availableDivisions.map(
                                                    (option) => (
                                                        <option
                                                            key={option.id}
                                                            value={option.id}
                                                        >
                                                            {
                                                                option.division_name
                                                            }
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Employment Dates */}
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Date Hired
                                            </label>
                                            <input
                                                type="date"
                                                value={data.date_hired}
                                                onChange={(e) =>
                                                    setData(
                                                        "date_hired",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Regularization Date
                                            </label>
                                            <input
                                                type="date"
                                                value={data.date_regularization}
                                                onChange={(e) =>
                                                    setData(
                                                        "date_regularization",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Separation Date
                                            </label>
                                            <input
                                                type="date"
                                                value={data.separation_date}
                                                onChange={(e) =>
                                                    setData(
                                                        "separation_date",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                        </div>
                                    </div>

                                    {/* Supervisor and Work Location */}
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Immediate Supervisor
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    data.immediate_supervisor
                                                }
                                                onChange={(e) =>
                                                    setData(
                                                        "immediate_supervisor",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter supervisor name"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Work Location
                                            </label>
                                            <input
                                                type="text"
                                                value={data.work_location}
                                                onChange={(e) =>
                                                    setData(
                                                        "work_location",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter work location"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                        </div>
                                    </div>

                                    {/* Shift Schedule */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Shift Schedule
                                        </label>
                                        <select
                                            value={data.shift_schedule_id}
                                            onChange={(e) =>
                                                setData(
                                                    "shift_schedule_id",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                        >
                                            <option value="">
                                                Select Shift Schedule
                                            </option>
                                            {employmentOptions.shiftSchedules.map(
                                                (option) => (
                                                    <option
                                                        key={option.id}
                                                        value={option.id}
                                                    >
                                                        {option.name}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                    </div>

                                    {/* Time In and Time Out */}
                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Time In Schedule
                                            </label>
                                            <input
                                                type="time"
                                                value={
                                                    selectedShiftSchedule?.start_time?.slice(
                                                        0,
                                                        5
                                                    ) ?? ""
                                                }
                                                readOnly
                                                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#263029] dark:text-gray-300"
                                            />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Time Out Schedule
                                            </label>
                                            <input
                                                type="time"
                                                value={
                                                    selectedShiftSchedule?.end_time?.slice(
                                                        0,
                                                        5
                                                    ) ?? ""
                                                }
                                                readOnly
                                                className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#263029] dark:text-gray-300"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-3 border-t border-gray-200 p-5 dark:border-gray-700">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowEmploymentModal(false)
                                        }
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2d6832] disabled:opacity-50"
                                    >
                                        {processing
                                            ? "Saving..."
                                            : "Save Details"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
