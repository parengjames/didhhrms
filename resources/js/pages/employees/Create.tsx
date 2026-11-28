import { Head, Link, useForm } from "@inertiajs/react";
import type { FormEvent } from "react";
import { useState } from "react";

interface Option {
    id: number;
    name: string;
}

interface Props {
    genders: Option[];
    civilStatuses: Option[];
    nationalities: Option[];
}

// Component to display field error messages
function FieldError({
    message,
    show = false,
}: {
    message?: string;
    show?: boolean;
}) {
    if (!show || !message) return null;

    return (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{message}</p>
    );
}
// Main component for creating a new employee
export default function CreateEmployee({
    genders,
    civilStatuses,
    nationalities,
}: Props) {
    const form = useForm({
        employee_id: "",
        first_name: "",
        middle_name: "",
        last_name: "",
        gender_id: "",
        civil_status_id: "",
        date_of_birth: "",
        place_of_birth: "",
        nationality_id: "",
        contact_number: "",
        email: "",
        picture: null as File | null,

        // Current Address
        current_address: {
            address_line: "",
            barangay: "",
            city_municipality: "",
            province: "",
            postal_code: "",
        },

        // Permanent Address
        permanent_address: {
            address_line: "",
            barangay: "",
            city_municipality: "",
            province: "",
            postal_code: "",
        },
    });
    // State to track if the permanent address is the same as the current address
    const [sameAsCurrentAddress, setSameAsCurrentAddress] = useState(false);
    // Function to update the current address and, if applicable, the permanent address
    const updateCurrentAddress = (
        field: keyof typeof form.data.current_address,
        value: string
    ) => {
        const updatedAddress = {
            ...form.data.current_address,
            [field]: value,
        };

        form.setData({
            ...form.data,
            current_address: updatedAddress,
            ...(sameAsCurrentAddress
                ? { permanent_address: updatedAddress }
                : {}),
        });
    };

    // Controls the current registration step
    const [currentStep, setCurrentStep] = useState(1);
    // State to control the display of validation errors
    const [showErrors, setShowErrors] = useState(false);
    // State to control the display of address validation errors
    const [showAddressErrors, setShowAddressErrors] = useState(false);

    // Validate required Personal Information fields
    const validatePersonalInformation = () => {
        form.clearErrors();

        const errors: Record<string, string> = {};

        if (!form.data.employee_id.trim()) {
            errors.employee_id = "Employee ID is required.";
        }

        if (!form.data.first_name.trim()) {
            errors.first_name = "First Name is required.";
        }

        if (!form.data.last_name.trim()) {
            errors.last_name = "Last Name is required.";
        }

        if (!form.data.gender_id) {
            errors.gender_id = "Please select a gender.";
        }

        if (!form.data.civil_status_id) {
            errors.civil_status_id = "Please select a civil status.";
        }

        if (!form.data.date_of_birth) {
            errors.date_of_birth = "Date of Birth is required.";
        } else if (
            form.data.date_of_birth >= new Date().toISOString().slice(0, 10)
        ) {
            errors.date_of_birth = "Date of Birth must be before today.";
        }

        if (!form.data.place_of_birth.trim()) {
            errors.place_of_birth = "Place of Birth is required.";
        }

        if (!form.data.nationality_id) {
            errors.nationality_id = "Please select a nationality.";
        }

        if (!form.data.contact_number.trim()) {
            errors.contact_number = "Contact Number is required.";
        }

        if (Object.keys(errors).length > 0) {
            form.setError(errors);
            setShowErrors(true);
            return false;
        }

        setShowErrors(false);
        return true;
    };

    // Validate required Address Information fields

    const validateAddressInformation = () => {
        form.clearErrors();

        const errors: Record<string, string> = {};

        // Current Address validation
        if (!form.data.current_address.address_line.trim()) {
            errors["current_address.address_line"] =
                "House Number / Street is required.";
        }

        if (!form.data.current_address.barangay.trim()) {
            errors["current_address.barangay"] = "Barangay is required.";
        }

        if (!form.data.current_address.city_municipality.trim()) {
            errors["current_address.city_municipality"] =
                "City / Municipality is required.";
        }

        if (!form.data.current_address.province.trim()) {
            errors["current_address.province"] = "Province is required.";
        }

        // Permanent Address validation
        if (!form.data.permanent_address.address_line.trim()) {
            errors["permanent_address.address_line"] =
                "House Number / Street is required.";
        }

        if (!form.data.permanent_address.barangay.trim()) {
            errors["permanent_address.barangay"] = "Barangay is required.";
        }

        if (!form.data.permanent_address.city_municipality.trim()) {
            errors["permanent_address.city_municipality"] =
                "City / Municipality is required.";
        }

        if (!form.data.permanent_address.province.trim()) {
            errors["permanent_address.province"] = "Province is required.";
        }

        if (Object.keys(errors).length > 0) {
            form.setError(errors);
            setShowAddressErrors(true);
            return false;
        }

        setShowAddressErrors(false);
        return true;
    };

    // Handle form submission
    const submit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!validateAddressInformation()) {
            return;
        }

        form.post("/employees", {
            forceFormData: true,
        });
    };
    // const submit = (e: FormEvent) => {
    //     e.preventDefault();

    //     form.post('/employees', {
    //         forceFormData: true,
    //     });
    // };

    const inputClass =
        "w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-1 focus:ring-[#367c3c] dark:border-gray-600 dark:bg-[#202720] dark:text-white";

    const labelClass =
        "mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300";

    return (
        <>
            <Head title="Add Employee" />

            <div className="space-y-6 p-6">
                {/* Page Header */}
                <div>
                    <Link
                        href="/employees"
                        className="text-sm font-medium text-[#367c3c] hover:underline dark:text-green-400"
                    >
                        ← Back to Employees
                    </Link>

                    <h1 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
                        Add New Employee
                    </h1>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Enter the employee's personal information.
                    </p>
                </div>

                {/* Employee Form */}
                <form onSubmit={submit}>
                    {/* Registration Progress */}
                    <div className="mb-6 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-700 dark:bg-[#171b18]">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="text-sm font-semibold text-[#367c3c]">
                                Step {currentStep} of 2
                            </span>
                            <span className="text-sm text-gray-500 dark:text-gray-400">
                                {currentStep === 1
                                    ? "Personal Information"
                                    : "Address Information"}
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <div
                                className={`h-2 flex-1 rounded-full ${
                                    currentStep >= 1
                                        ? "bg-[#367c3c]"
                                        : "bg-gray-200"
                                }`}
                            />
                            <div
                                className={`h-2 flex-1 rounded-full ${
                                    currentStep >= 2
                                        ? "bg-[#367c3c]"
                                        : "bg-gray-200"
                                }`}
                            />
                        </div>

                        <div className="mt-3 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                            <span>1. Personal</span>
                            <span>2. Address</span>
                        </div>
                    </div>
                    {/* Personal Information Card */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                        {currentStep === 1 && (
                            <>
                                <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                                    <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                        1. Personal Information
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        Basic employee details and contact
                                        information.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">
                                    {/* Employee ID */}
                                    <div>
                                        <label className={labelClass}>
                                            Employee ID{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.employee_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    "employee_id",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="e.g. 26-00000"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.employee_id}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Last Name */}
                                    <div>
                                        <label className={labelClass}>
                                            Last Name{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.last_name}
                                            onChange={(e) =>
                                                form.setData(
                                                    "last_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter last name"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.last_name}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* First Name */}
                                    <div>
                                        <label className={labelClass}>
                                            First Name{" "}
                                            <span className="text-red-500">
                                                *
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.first_name}
                                            onChange={(e) =>
                                                form.setData(
                                                    "first_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter first name"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.first_name}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Middle Name */}
                                    <div>
                                        <label className={labelClass}>
                                            Middle Name
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.middle_name}
                                            onChange={(e) =>
                                                form.setData(
                                                    "middle_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter middle name"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.middle_name}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Gender */}
                                    <div>
                                        <label className={labelClass}>
                                            Gender
                                        </label>
                                        <select
                                            value={form.data.gender_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    "gender_id",
                                                    e.target.value
                                                )
                                            }
                                            className={inputClass}
                                        >
                                            <option value="">
                                                Select gender
                                            </option>
                                            {genders.map((gender) => (
                                                <option
                                                    key={gender.id}
                                                    value={gender.id}
                                                >
                                                    {gender.name}
                                                </option>
                                            ))}
                                        </select>
                                        <FieldError
                                            message={form.errors.gender_id}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Civil Status */}
                                    <div>
                                        <label className={labelClass}>
                                            Civil Status
                                        </label>
                                        <select
                                            value={form.data.civil_status_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    "civil_status_id",
                                                    e.target.value
                                                )
                                            }
                                            className={inputClass}
                                        >
                                            <option value="">
                                                Select civil status
                                            </option>
                                            {civilStatuses.map((status) => (
                                                <option
                                                    key={status.id}
                                                    value={status.id}
                                                >
                                                    {status.name}
                                                </option>
                                            ))}
                                        </select>
                                        <FieldError
                                            message={
                                                form.errors.civil_status_id
                                            }
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Date of Birth */}
                                    <div>
                                        <label className={labelClass}>
                                            Date of Birth
                                        </label>
                                        <input
                                            type="date"
                                            value={form.data.date_of_birth}
                                            onChange={(e) =>
                                                form.setData(
                                                    "date_of_birth",
                                                    e.target.value
                                                )
                                            }
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.date_of_birth}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Place of Birth */}
                                    <div>
                                        <label className={labelClass}>
                                            Place of Birth
                                        </label>
                                        <input
                                            type="text"
                                            value={form.data.place_of_birth}
                                            onChange={(e) =>
                                                form.setData(
                                                    "place_of_birth",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Enter place of birth"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.place_of_birth}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Nationality */}
                                    <div>
                                        <label className={labelClass}>
                                            Nationality
                                        </label>
                                        <select
                                            value={form.data.nationality_id}
                                            onChange={(e) =>
                                                form.setData(
                                                    "nationality_id",
                                                    e.target.value
                                                )
                                            }
                                            className={inputClass}
                                        >
                                            <option value="">
                                                Select nationality
                                            </option>
                                            {nationalities.map(
                                                (nationality) => (
                                                    <option
                                                        key={nationality.id}
                                                        value={nationality.id}
                                                    >
                                                        {nationality.name}
                                                    </option>
                                                )
                                            )}
                                        </select>
                                        <FieldError
                                            message={form.errors.nationality_id}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Contact Number */}
                                    <div>
                                        <label className={labelClass}>
                                            Contact Number
                                        </label>
                                        <input
                                            type="tel"
                                            value={form.data.contact_number}
                                            onChange={(e) =>
                                                form.setData(
                                                    "contact_number",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="e.g. 09XXXXXXXXX"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.contact_number}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className={labelClass}>
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={form.data.email}
                                            onChange={(e) =>
                                                form.setData(
                                                    "email",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="employee@example.com"
                                            className={inputClass}
                                        />
                                        <FieldError
                                            message={form.errors.email}
                                            show={showErrors}
                                        />
                                    </div>

                                    {/* Profile Picture */}
                                    <div>
                                        <label className={labelClass}>
                                            Profile Picture
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png"
                                            onChange={(e) =>
                                                form.setData(
                                                    "picture",
                                                    e.target.files?.[0] ?? null
                                                )
                                            }
                                            className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-green-100 file:px-3 file:py-1 file:text-sm file:font-medium file:text-green-800 dark:file:bg-green-900/40 dark:file:text-green-300`}
                                        />
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            Accepted formats: JPG, PNG. Maximum
                                            2MB.
                                        </p>
                                        <FieldError
                                            message={form.errors.picture}
                                            show={showErrors}
                                        />
                                    </div>
                                </div>
                            </>
                        )}

                        {currentStep === 2 && (
                            <>
                                {/* Address Information Header */}
                                <div className="border-t border-gray-200 px-6 py-5 dark:border-gray-700">
                                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                                        Address Information
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        Provide the employee's current and
                                        permanent residential addresses.
                                    </p>
                                </div>

                                {/* Current Address Section */}
                                <div className="border-t border-gray-200 dark:border-gray-700">
                                    <div className="px-6 py-4">
                                        <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                            Current Address
                                        </h2>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            Enter the employee's current
                                            residential address.
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 px-6 pb-6 md:grid-cols-2 lg:grid-cols-3">
                                        {/* House Number / Street */}
                                        <div className="md:col-span-2">
                                            <label className={labelClass}>
                                                House Number / Street
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.current_address
                                                        .address_line
                                                }
                                                onChange={(e) =>
                                                    updateCurrentAddress(
                                                        "address_line",
                                                        e.target.value
                                                    )
                                                }
                                                // onChange={(e) =>
                                                //     form.setData(
                                                //         "current_address",
                                                //         {
                                                //             ...form.data
                                                //                 .current_address,
                                                //             address_line:
                                                //                 e.target.value,
                                                //         }
                                                //     )
                                                // }
                                                placeholder="House No., Street, Subdivision"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "current_address.address_line"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* Barangay */}
                                        <div>
                                            <label className={labelClass}>
                                                Barangay
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.current_address
                                                        .barangay
                                                }
                                                onChange={(e) =>
                                                    updateCurrentAddress(
                                                        "barangay",
                                                        e.target.value
                                                    )
                                                }
                                                // onChange={(e) =>
                                                //     form.setData(
                                                //         "current_address",
                                                //         {
                                                //             ...form.data
                                                //                 .current_address,
                                                //             barangay:
                                                //                 e.target.value,
                                                //         }
                                                //     )
                                                // }
                                                placeholder="Enter barangay"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "current_address.barangay"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* City / Municipality */}
                                        <div>
                                            <label className={labelClass}>
                                                City / Municipality
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.current_address
                                                        .city_municipality
                                                }
                                                onChange={(e) =>
                                                    updateCurrentAddress(
                                                        "city_municipality",
                                                        e.target.value
                                                    )
                                                }
                                                // onChange={(e) =>
                                                //     form.setData(
                                                //         "current_address",
                                                //         {
                                                //             ...form.data
                                                //                 .current_address,
                                                //             city_municipality:
                                                //                 e.target.value,
                                                //         }
                                                //     )
                                                // }
                                                placeholder="Enter city or municipality"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "current_address.city_municipality"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* Province */}
                                        <div>
                                            <label className={labelClass}>
                                                Province
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.current_address
                                                        .province
                                                }
                                                onChange={(e) =>
                                                    updateCurrentAddress(
                                                        "province",
                                                        e.target.value
                                                    )
                                                }
                                                // onChange={(e) =>
                                                //     form.setData(
                                                //         "current_address",
                                                //         {
                                                //             ...form.data
                                                //                 .current_address,
                                                //             province:
                                                //                 e.target.value,
                                                //         }
                                                //     )
                                                // }
                                                placeholder="Enter province"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "current_address.province"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* Postal Code */}
                                        <div>
                                            <label className={labelClass}>
                                                Postal Code
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.current_address
                                                        .postal_code
                                                }
                                                onChange={(e) =>
                                                    updateCurrentAddress(
                                                        "postal_code",
                                                        e.target.value
                                                    )
                                                }
                                                // onChange={(e) =>
                                                //     form.setData(
                                                //         "current_address",
                                                //         {
                                                //             ...form.data
                                                //                 .current_address,
                                                //             postal_code:
                                                //                 e.target.value,
                                                //         }
                                                //     )
                                                // }
                                                placeholder="Enter postal code"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "current_address.postal_code"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Permanent Address Section */}
                                <div className="border-t border-gray-200 dark:border-gray-700">
                                    <div className="px-6 py-4">
                                        <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                            Permanent Address
                                        </h2>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            Enter the employee's permanent
                                            residential address.
                                        </p>
                                        {/* Same as Current Address Checkbox */}

                                        <div
                                            className={`mt-4 flex items-center gap-3 rounded-lg border p-4 transition-colors ${
                                                sameAsCurrentAddress
                                                    ? "border-green-500 bg-green-50 dark:border-green-500 dark:bg-green-950/30"
                                                    : "border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800"
                                            }`}
                                        >
                                            <input
                                                id="sameAsCurrentAddress"
                                                type="checkbox"
                                                checked={sameAsCurrentAddress}
                                                onChange={(e) => {
                                                    const checked =
                                                        e.target.checked;

                                                    setSameAsCurrentAddress(
                                                        checked
                                                    );

                                                    if (checked) {
                                                        form.setData(
                                                            "permanent_address",
                                                            {
                                                                ...form.data
                                                                    .current_address,
                                                            }
                                                        );
                                                    } else {
                                                        form.setData(
                                                            "permanent_address",
                                                            {
                                                                address_line:
                                                                    "",
                                                                barangay: "",
                                                                city_municipality:
                                                                    "",
                                                                province: "",
                                                                postal_code: "",
                                                            }
                                                        );
                                                    }
                                                }}
                                                className="size-5 cursor-pointer rounded border-gray-300 text-green-600 accent-green-600 focus:ring-2 focus:ring-green-500"
                                            />

                                            <label
                                                htmlFor="sameAsCurrentAddress"
                                                className="cursor-pointer text-sm font-medium text-gray-800 dark:text-gray-100"
                                            >
                                                Same as Current Address
                                                <span className="mt-1 block text-xs font-normal text-gray-500 dark:text-gray-400">
                                                    Use the current residential
                                                    address as the permanent
                                                    address.
                                                </span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5 px-6 pb-6 md:grid-cols-2 lg:grid-cols-3">
                                        {/* House Number / Street */}
                                        <div className="md:col-span-2">
                                            <label className={labelClass}>
                                                House Number / Street
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.permanent_address
                                                        .address_line
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        "permanent_address",
                                                        {
                                                            ...form.data
                                                                .permanent_address,
                                                            address_line:
                                                                e.target.value,
                                                        }
                                                    )
                                                }
                                                placeholder="House No., Street, Subdivision"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "permanent_address.address_line"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* Barangay */}
                                        <div>
                                            <label className={labelClass}>
                                                Barangay
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.permanent_address
                                                        .barangay
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        "permanent_address",
                                                        {
                                                            ...form.data
                                                                .permanent_address,
                                                            barangay:
                                                                e.target.value,
                                                        }
                                                    )
                                                }
                                                placeholder="Enter barangay"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "permanent_address.barangay"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* City / Municipality */}
                                        <div>
                                            <label className={labelClass}>
                                                City / Municipality
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.permanent_address
                                                        .city_municipality
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        "permanent_address",
                                                        {
                                                            ...form.data
                                                                .permanent_address,
                                                            city_municipality:
                                                                e.target.value,
                                                        }
                                                    )
                                                }
                                                placeholder="Enter city or municipality"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "permanent_address.city_municipality"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* Province */}
                                        <div>
                                            <label className={labelClass}>
                                                Province
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.permanent_address
                                                        .province
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        "permanent_address",
                                                        {
                                                            ...form.data
                                                                .permanent_address,
                                                            province:
                                                                e.target.value,
                                                        }
                                                    )
                                                }
                                                placeholder="Enter province"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "permanent_address.province"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>

                                        {/* Postal Code */}
                                        <div>
                                            <label className={labelClass}>
                                                Postal Code
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    form.data.permanent_address
                                                        .postal_code
                                                }
                                                onChange={(e) =>
                                                    form.setData(
                                                        "permanent_address",
                                                        {
                                                            ...form.data
                                                                .permanent_address,
                                                            postal_code:
                                                                e.target.value,
                                                        }
                                                    )
                                                }
                                                placeholder="Enter postal code"
                                                className={inputClass}
                                            />
                                            <FieldError
                                                message={
                                                    form.errors[
                                                        "permanent_address.postal_code"
                                                    ]
                                                }
                                                show={showErrors}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Form Actions */}
                        <div className="flex flex-wrap justify-between gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                            <div>
                                {currentStep === 2 && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            form.clearErrors();
                                            setShowErrors(false);
                                            setShowAddressErrors(false);
                                            setCurrentStep(1);
                                        }}
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                    >
                                        ← Back
                                    </button>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <Link
                                    href="/employees"
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                >
                                    Cancel
                                </Link>

                                {currentStep === 1 ? (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (validatePersonalInformation()) {
                                                form.clearErrors();
                                                setShowAddressErrors(false);
                                                setShowErrors(false);
                                                setCurrentStep(2);  
                                            }
                                        }}
                                        className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#28632e]"
                                    >
                                        Next →
                                    </button>
                                ) : (
                                    <button
                                        type="submit"
                                        disabled={form.processing}
                                        className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#28632e] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {form.processing
                                            ? "Saving..."
                                            : "Save Employee"}
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    );
}
