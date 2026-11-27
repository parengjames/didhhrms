
import { Head, Link, useForm } from '@inertiajs/react';

interface Option {
    id: number;
    name: string;
}

interface Props {
    genders: Option[];
    civilStatuses: Option[];
    nationalities: Option[];
}

export default function CreateEmployee({
    genders,
    civilStatuses,
    nationalities,
}: Props) {
    const form = useForm({
        employee_id: '',
        first_name: '',
        middle_name: '',
        last_name: '',
        gender_id: '',
        civil_status_id: '',
        date_of_birth: '',
        place_of_birth: '',
        nationality_id: '',
        contact_number: '',
        email: '',
        picture: null as File | null,
    });

    const inputClass =
        'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-1 focus:ring-[#367c3c] dark:border-gray-600 dark:bg-[#202720] dark:text-white';

    const labelClass =
        'mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300';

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
                                Employee ID <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={form.data.employee_id}
                                onChange={(e) =>
                                    form.setData('employee_id', e.target.value)
                                }
                                placeholder="e.g. DIDH-2026-001"
                                className={inputClass}
                            />
                        </div>

                        {/* Last Name */}
                        <div>
                            <label className={labelClass}>
                                Last Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={form.data.last_name}
                                onChange={(e) =>
                                    form.setData('last_name', e.target.value)
                                }
                                placeholder="Enter last name"
                                className={inputClass}
                            />
                        </div>

                        {/* First Name */}
                        <div>
                            <label className={labelClass}>
                                First Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={form.data.first_name}
                                onChange={(e) =>
                                    form.setData('first_name', e.target.value)
                                }
                                placeholder="Enter first name"
                                className={inputClass}
                            />
                        </div>

                        {/* Middle Name */}
                        <div>
                            <label className={labelClass}>Middle Name</label>
                            <input
                                type="text"
                                value={form.data.middle_name}
                                onChange={(e) =>
                                    form.setData('middle_name', e.target.value)
                                }
                                placeholder="Enter middle name"
                                className={inputClass}
                            />
                        </div>

                        {/* Gender */}
                        <div>
                            <label className={labelClass}>Gender</label>
                            <select
                                value={form.data.gender_id}
                                onChange={(e) =>
                                    form.setData('gender_id', e.target.value)
                                }
                                className={inputClass}
                            >
                                <option value="">Select gender</option>
                                {genders.map((gender) => (
                                    <option key={gender.id} value={gender.id}>
                                        {gender.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Civil Status */}
                        <div>
                            <label className={labelClass}>Civil Status</label>
                            <select
                                value={form.data.civil_status_id}
                                onChange={(e) =>
                                    form.setData('civil_status_id', e.target.value)
                                }
                                className={inputClass}
                            >
                                <option value="">Select civil status</option>
                                {civilStatuses.map((status) => (
                                    <option key={status.id} value={status.id}>
                                        {status.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <label className={labelClass}>Date of Birth</label>
                            <input
                                type="date"
                                value={form.data.date_of_birth}
                                onChange={(e) =>
                                    form.setData('date_of_birth', e.target.value)
                                }
                                className={inputClass}
                            />
                        </div>

                        {/* Place of Birth */}
                        <div>
                            <label className={labelClass}>Place of Birth</label>
                            <input
                                type="text"
                                value={form.data.place_of_birth}
                                onChange={(e) =>
                                    form.setData('place_of_birth', e.target.value)
                                }
                                placeholder="Enter place of birth"
                                className={inputClass}
                            />
                        </div>

                        {/* Nationality */}
                        <div>
                            <label className={labelClass}>Nationality</label>
                            <select
                                value={form.data.nationality_id}
                                onChange={(e) =>
                                    form.setData('nationality_id', e.target.value)
                                }
                                className={inputClass}
                            >
                                <option value="">Select nationality</option>
                                {nationalities.map((nationality) => (
                                    <option key={nationality.id} value={nationality.id}>
                                        {nationality.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Contact Number */}
                        <div>
                            <label className={labelClass}>Contact Number</label>
                            <input
                                type="tel"
                                value={form.data.contact_number}
                                onChange={(e) =>
                                    form.setData('contact_number', e.target.value)
                                }
                                placeholder="e.g. 09XXXXXXXXX"
                                className={inputClass}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className={labelClass}>Email Address</label>
                            <input
                                type="email"
                                value={form.data.email}
                                onChange={(e) =>
                                    form.setData('email', e.target.value)
                                }
                                placeholder="employee@example.com"
                                className={inputClass}
                            />
                        </div>

                        {/* Profile Picture */}
                        <div>
                            <label className={labelClass}>Profile Picture</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                    form.setData(
                                        'picture',
                                        e.target.files?.[0] ?? null,
                                    )
                                }
                                className={`${inputClass} file:mr-3 file:rounded-md file:border-0 file:bg-green-100 file:px-3 file:py-1 file:text-sm file:font-medium file:text-green-800 dark:file:bg-green-900/40 dark:file:text-green-300`}
                            />
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Accepted formats: JPG, PNG.
                            </p>
                        </div>
                    </div>

                    {/* Form Actions */}
                    <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-gray-700">
                        <Link
                            href="/employees"
                            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                        >
                            Cancel
                        </Link>

                        <button
                            type="button"
                            disabled
                            className="cursor-not-allowed rounded-lg bg-[#367c3c]/60 px-5 py-2 text-sm font-semibold text-white"
                        >
                            Save Employee
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
