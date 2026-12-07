import { Head, Link, useForm } from "@inertiajs/react";
import { FormEvent, useState } from "react";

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
function FieldError(_props: { message?: string; show?: boolean }) {
    return null;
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
        religion: "",
        contact_number: "",
        email: "",
        picture: null as File | null,

        // Emergency Contact
        emergency_contact: {
            name: "",
            contact_number: "",
            address: "",
            relationship: "",
        },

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

    // Automatically calculate employee age from Date of Birth
    const calculateAge = (dateOfBirth: string): number | "" => {
        if (!dateOfBirth) return "";

        const today = new Date();
        const birthDate = new Date(`${dateOfBirth}T00:00:00`);

        let age = today.getFullYear() - birthDate.getFullYear();

        const birthdayNotReached =
            today.getMonth() < birthDate.getMonth() ||
            (today.getMonth() === birthDate.getMonth() &&
                today.getDate() < birthDate.getDate());

        if (birthdayNotReached) {
            age--;
        }

        return age >= 0 ? age : "";
    };
    // State to track if the permanent address is the same as the current address
    const [sameAsCurrentAddress, setSameAsCurrentAddress] = useState(false);

    const [showValidationModal, setShowValidationModal] = useState(false);
    const [showConfirmationModal, setShowConfirmationModal] = useState(false);

    const [missingFields, setMissingFields] = useState<string[]>([]);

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
    // State to control the display of validation errors
    const [showErrors, setShowErrors] = useState(false);
    // State to control the display of address validation errors
    const [showAddressErrors, setShowAddressErrors] = useState(false);

    const validateForm = () => {
        form.clearErrors();

        const errors: Record<string, string> = {};

        // Personal Information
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

        // Current Address
        if (!form.data.current_address.address_line.trim()) {
            errors["current_address.address_line"] = "Required.";
        }

        if (!form.data.current_address.barangay.trim()) {
            errors["current_address.barangay"] = "Required.";
        }

        if (!form.data.current_address.city_municipality.trim()) {
            errors["current_address.city_municipality"] = "Required.";
        }

        if (!form.data.current_address.province.trim()) {
            errors["current_address.province"] = "Required.";
        }

        // Permanent Address
        if (!form.data.permanent_address.address_line.trim()) {
            errors["permanent_address.address_line"] = "Required.";
        }

        if (!form.data.permanent_address.barangay.trim()) {
            errors["permanent_address.barangay"] = "Required.";
        }

        if (!form.data.permanent_address.city_municipality.trim()) {
            errors["permanent_address.city_municipality"] = "Required.";
        }

        if (!form.data.permanent_address.province.trim()) {
            errors["permanent_address.province"] = "Required.";
        }

        if (Object.keys(errors).length > 0) {
            form.setError(errors);

            // Temporary: existing error display states
            setShowErrors(true);
            setShowAddressErrors(true);

            return false;
        }

        setShowErrors(false);
        setShowAddressErrors(false);

        return true;
    };

    const getMissingRequiredFields = (): string[] => {
        const missing: string[] = [];
        const data = form.data;

        // Personal Information
        if (!data.employee_id.trim()) missing.push("Employee ID");
        if (!data.last_name.trim()) missing.push("Last Name");
        if (!data.first_name.trim()) missing.push("First Name");
        if (!data.gender_id) missing.push("Gender");
        if (!data.civil_status_id) missing.push("Civil Status");
        if (!data.date_of_birth) missing.push("Date of Birth");
        if (!data.place_of_birth.trim()) missing.push("Place of Birth");
        if (!data.nationality_id) missing.push("Nationality");
        if (!data.contact_number.trim()) missing.push("Contact Number");

        // Current Address
        if (!data.current_address.address_line.trim())
            missing.push("Current Address - House Number / Street");
        if (!data.current_address.barangay.trim())
            missing.push("Current Address - Barangay");
        if (!data.current_address.city_municipality.trim())
            missing.push("Current Address - City / Municipality");
        if (!data.current_address.province.trim())
            missing.push("Current Address - Province");

        // Permanent Address
        if (!data.permanent_address.address_line.trim())
            missing.push("Permanent Address - House Number / Street");
        if (!data.permanent_address.barangay.trim())
            missing.push("Permanent Address - Barangay");
        if (!data.permanent_address.city_municipality.trim())
            missing.push("Permanent Address - City / Municipality");
        if (!data.permanent_address.province.trim())
            missing.push("Permanent Address - Province");

        return missing;
    };

    // Handle form submission
    const submit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const missing = getMissingRequiredFields();

        if (missing.length > 0) {
            setMissingFields(missing);
            setShowValidationModal(true);
            return;
        }

        setShowConfirmationModal(true);
    };

    const inputClass = (value: string, required = false) => {
        const hasValue = value.trim().length > 0;

        const baseClass =
            "w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition-colors focus:border-[#367c3c] focus:ring-1 focus:ring-[#367c3c] dark:text-white";

        if (!hasValue && required) {
            return `${baseClass} border-[#E5D8AD] bg-[#FDF4D7] text-gray-900 dark:border-[#75683F] dark:bg-[#3A3526]`;
        }

        if (hasValue) {
            return `${baseClass} border-[#A8CBAA] bg-[#E5F1E6] text-gray-900 dark:border-[#477B53] dark:bg-[#20382A]`;
        }

        return `${baseClass} border-gray-300 bg-white text-gray-900 dark:border-gray-600 dark:bg-[#202720]`;
    };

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

                {/* Field Color Legend */}
                <div className="flex flex-wrap items-center gap-5 rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                        Field Guide:
                    </span>

                    <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded border border-[#E5D8AD] bg-[#FDF4D7] dark:border-[#75683F] dark:bg-[#3A3526]" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                            Required / Empty
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded border border-[#A8CBAA] bg-[#E5F1E6] dark:border-[#477B53] dark:bg-[#20382A]" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                            Completed
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="h-4 w-4 rounded border border-gray-300 bg-white dark:border-gray-600 dark:bg-[#202720]" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                            Optional / Empty
                        </span>
                    </div>
                </div>

                {/* Employee Form */}
                <form onSubmit={submit} className="space-y-6">
                    {/* Personal Information Card */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                        <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                            <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                1. Personal Information
                            </h2>

                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Basic employee details and contact information.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">
                            {/* Employee ID */}
                            <div>
                                <label className={labelClass}>
                                    Employee ID{" "}
                                    <span className="text-red-500">*</span>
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
                                    className={inputClass(
                                        form.data.employee_id,
                                        true
                                    )}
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
                                    <span className="text-red-500">*</span>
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
                                    className={inputClass(
                                        form.data.last_name,
                                        true
                                    )}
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
                                    <span className="text-red-500">*</span>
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
                                    className={inputClass(
                                        form.data.first_name,
                                        true
                                    )}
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
                                    className={inputClass(
                                        form.data.middle_name
                                    )}
                                />
                                <FieldError
                                    message={form.errors.middle_name}
                                    show={showErrors}
                                />
                            </div>

                            {/* Gender */}
                            <div>
                                <label className={labelClass}>Gender</label>
                                <select
                                    value={form.data.gender_id}
                                    onChange={(e) =>
                                        form.setData(
                                            "gender_id",
                                            e.target.value
                                        )
                                    }
                                    className={inputClass(
                                        form.data.gender_id,
                                        true
                                    )}
                                >
                                    <option value="">Select gender</option>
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
                                    className={inputClass(
                                        form.data.civil_status_id,
                                        true
                                    )}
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
                                    message={form.errors.civil_status_id}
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
                                    className={inputClass(
                                        form.data.date_of_birth,
                                        true
                                    )}
                                />
                                <FieldError
                                    message={form.errors.date_of_birth}
                                    show={showErrors}
                                />
                            </div>

                            {/* Age - Automatically Calculated */}
                            <div>
                                <label className={labelClass}>Age</label>
                                <input
                                    type="number"
                                    value={calculateAge(
                                        form.data.date_of_birth
                                    )}
                                    disabled
                                    placeholder="Auto-calculated"
                                    className="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-100 px-3 py-2.5 text-sm text-gray-600 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300"
                                />
                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    Automatically calculated from Date of Birth.
                                </p>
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
                                    className={inputClass(
                                        form.data.place_of_birth,
                                        true
                                    )}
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
                                    className={inputClass(
                                        form.data.nationality_id,
                                        true
                                    )}
                                >
                                    <option value="">Select nationality</option>
                                    {nationalities.map((nationality) => (
                                        <option
                                            key={nationality.id}
                                            value={nationality.id}
                                        >
                                            {nationality.name}
                                        </option>
                                    ))}
                                </select>
                                <FieldError
                                    message={form.errors.nationality_id}
                                    show={showErrors}
                                />
                            </div>

                            {/* Religion */}
                            <div>
                                <label className={labelClass}>Religion</label>
                                <input
                                    type="text"
                                    value={form.data.religion}
                                    onChange={(e) =>
                                        form.setData("religion", e.target.value)
                                    }
                                    placeholder="Enter religion"
                                    className={inputClass(form.data.religion)}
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
                                    className={inputClass(
                                        form.data.contact_number,
                                        true
                                    )}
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
                                        form.setData("email", e.target.value)
                                    }
                                    placeholder="employee@example.com"
                                    className={inputClass(form.data.email)}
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
                                    Accepted formats: JPG, PNG. Maximum 2MB.
                                </p>
                                <FieldError
                                    message={form.errors.picture}
                                    show={showErrors}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Emergency Contact Information */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                        <div className="border-b border-gray-200 px-6 py-4 dark:border-gray-700">
                            <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                2. Emergency Contact Information
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Provide a person to contact in case of an
                                emergency. All fields are optional.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2 lg:grid-cols-3">
                            {/* Contact Person Name */}
                            <div>
                                <label className={labelClass}>
                                    Contact Person Name
                                </label>
                                <input
                                    type="text"
                                    value={form.data.emergency_contact.name}
                                    onChange={(e) =>
                                        form.setData("emergency_contact", {
                                            ...form.data.emergency_contact,
                                            name: e.target.value,
                                        })
                                    }
                                    placeholder="Enter full name"
                                    className={inputClass(
                                        form.data.emergency_contact.name
                                    )}
                                />
                            </div>

                            {/* Contact Number */}
                            <div>
                                <label className={labelClass}>
                                    Contact Number
                                </label>
                                <input
                                    type="tel"
                                    value={
                                        form.data.emergency_contact
                                            .contact_number
                                    }
                                    onChange={(e) =>
                                        form.setData("emergency_contact", {
                                            ...form.data.emergency_contact,
                                            contact_number: e.target.value,
                                        })
                                    }
                                    placeholder="e.g. 09XXXXXXXXX"
                                    className={inputClass(
                                        form.data.emergency_contact
                                            .contact_number
                                    )}
                                />
                            </div>

                            {/* Relationship */}
                            <div>
                                <label className={labelClass}>
                                    Relationship
                                </label>
                                <input
                                    type="text"
                                    value={
                                        form.data.emergency_contact.relationship
                                    }
                                    onChange={(e) =>
                                        form.setData("emergency_contact", {
                                            ...form.data.emergency_contact,
                                            relationship: e.target.value,
                                        })
                                    }
                                    placeholder="e.g. Spouse, Parent, Sibling"
                                    className={inputClass(
                                        form.data.emergency_contact.relationship
                                    )}
                                />
                            </div>

                            {/* Address */}
                            <div className="md:col-span-2 lg:col-span-3">
                                <label className={labelClass}>Address</label>
                                <textarea
                                    value={form.data.emergency_contact.address}
                                    onChange={(e) =>
                                        form.setData("emergency_contact", {
                                            ...form.data.emergency_contact,
                                            address: e.target.value,
                                        })
                                    }
                                    placeholder="Enter emergency contact address"
                                    rows={3}
                                    className={inputClass(
                                        form.data.emergency_contact.address
                                    )}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Address Information Header */}
                    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                        <div className="border-t border-gray-200 px-6 py-5 dark:border-gray-700">
                            <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                                Address Information
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Provide the employee's current and permanent
                                residential addresses.
                            </p>
                        </div>

                        {/* Current Address Section */}
                        <div className="border-t border-gray-200 dark:border-gray-700">
                            <div className="px-6 py-4">
                                <h2 className="font-semibold text-gray-800 dark:text-gray-100">
                                    Current Address
                                </h2>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Enter the employee's current residential
                                    address.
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
                                        placeholder="House No., Street, Subdivision"
                                        className={inputClass(
                                            form.data.current_address
                                                .address_line,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "current_address.address_line"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                            form.data.current_address.barangay
                                        }
                                        onChange={(e) =>
                                            updateCurrentAddress(
                                                "barangay",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter barangay"
                                        className={inputClass(
                                            form.data.current_address.barangay,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "current_address.barangay"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                        placeholder="Enter city or municipality"
                                        className={inputClass(
                                            form.data.current_address
                                                .city_municipality,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "current_address.city_municipality"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                            form.data.current_address.province
                                        }
                                        onChange={(e) =>
                                            updateCurrentAddress(
                                                "province",
                                                e.target.value
                                            )
                                        }
                                        placeholder="Enter province"
                                        className={inputClass(
                                            form.data.current_address.province,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "current_address.province"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                        placeholder="Enter postal code"
                                        className={inputClass(
                                            form.data.current_address
                                                .postal_code
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "current_address.postal_code"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                    Enter the employee's permanent residential
                                    address.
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
                                            const checked = e.target.checked;

                                            setSameAsCurrentAddress(checked);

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
                                                        address_line: "",
                                                        barangay: "",
                                                        city_municipality: "",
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
                                            Use the current residential address
                                            as the permanent address.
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
                                            form.setData("permanent_address", {
                                                ...form.data.permanent_address,
                                                address_line: e.target.value,
                                            })
                                        }
                                        placeholder="House No., Street, Subdivision"
                                        className={inputClass(
                                            form.data.permanent_address
                                                .address_line,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "permanent_address.address_line"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                            form.data.permanent_address.barangay
                                        }
                                        onChange={(e) =>
                                            form.setData("permanent_address", {
                                                ...form.data.permanent_address,
                                                barangay: e.target.value,
                                            })
                                        }
                                        placeholder="Enter barangay"
                                        className={inputClass(
                                            form.data.permanent_address
                                                .barangay,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "permanent_address.barangay"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                            form.setData("permanent_address", {
                                                ...form.data.permanent_address,
                                                city_municipality:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder="Enter city or municipality"
                                        className={inputClass(
                                            form.data.permanent_address
                                                .city_municipality,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "permanent_address.city_municipality"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                            form.data.permanent_address.province
                                        }
                                        onChange={(e) =>
                                            form.setData("permanent_address", {
                                                ...form.data.permanent_address,
                                                province: e.target.value,
                                            })
                                        }
                                        placeholder="Enter province"
                                        className={inputClass(
                                            form.data.permanent_address
                                                .province,
                                            true
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "permanent_address.province"
                                            ]
                                        }
                                        show={showAddressErrors}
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
                                            form.setData("permanent_address", {
                                                ...form.data.permanent_address,
                                                postal_code: e.target.value,
                                            })
                                        }
                                        placeholder="Enter postal code"
                                        className={inputClass(
                                            form.data.permanent_address
                                                .postal_code
                                        )}
                                    />
                                    <FieldError
                                        message={
                                            form.errors[
                                                "permanent_address.postal_code"
                                            ]
                                        }
                                        show={showAddressErrors}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex justify-end gap-3">
                        <Link
                            href="/employees"
                            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700"
                        >
                            Cancel
                        </Link>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2d6932] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {form.processing ? "Saving..." : "Save Employee"}
                        </button>
                    </div>
                    {/* Required Fields Validation Modal */}
                    {showValidationModal && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDF4D7] text-xl dark:bg-[#3A3526]">
                                        !
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                            Required Fields Missing
                                        </h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            Please complete the following fields
                                            before saving.
                                        </p>
                                    </div>
                                </div>

                                <div className="max-h-60 space-y-2 overflow-y-auto rounded-lg bg-gray-50 p-4 dark:bg-[#202720]">
                                    {missingFields.map((field) => (
                                        <div
                                            key={field}
                                            className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300"
                                        >
                                            <span className="text-amber-600">
                                                •
                                            </span>
                                            {field}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-5 flex justify-end">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowValidationModal(false)
                                        }
                                        className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#28632e]"
                                    >
                                        Okay, I'll complete them
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                    {/* Save Confirmation Modal */}
                    {showConfirmationModal && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]">
                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E5F1E6] text-xl text-[#367c3c] dark:bg-[#20382A]">
                                        ✓
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                            Confirm Employee Registration
                                        </h2>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            Are you sure you want to save this
                                            employee?
                                        </p>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-600 dark:text-gray-300">
                                    Please make sure all employee information is
                                    correct before proceeding.
                                </p>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmationModal(false)
                                        }
                                        className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="button"
                                        disabled={form.processing}
                                        onClick={() => {
                                            setShowConfirmationModal(false);
                                            form.post("/employees", {
                                                forceFormData: true,
                                            });
                                        }}
                                        className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#28632e] disabled:opacity-50"
                                    >
                                        {form.processing
                                            ? "Saving..."
                                            : "Confirm & Save"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </>
    );
}
