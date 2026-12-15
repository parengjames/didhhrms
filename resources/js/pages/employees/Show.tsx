import { Head, Link, router, useForm } from "@inertiajs/react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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

interface PersonalOption {
    id: number;
    name: string;
}

interface PersonalOptions {
    genders: PersonalOption[];
    civilStatuses: PersonalOption[];
    nationalities: PersonalOption[];
}

// Define the available Salary Type and Tax Status dropdown options.
interface CompensationOption {
    id: number;
    name: string;
}

interface CompensationOptions {
    salaryTypes: CompensationOption[];
    taxStatuses: CompensationOption[];
}

// Define the employee's compensation record.
interface EmployeeCompensation {
    id: number;
    salary_type_id: number | null;
    basic_salary: string | number;
    tax_status_id: number | null;
    rice_allowance: string | number | null;
    transpo_allowance: string | number | null;
    meal_allowance: string | number | null;
    de_minimis_allowance: string | number | null;
    salary_type: CompensationOption | null;
    tax_status: CompensationOption | null;
}

// Define the employee's bank account record.
interface EmployeeBankAccount {
    id: number;
    bank_name: string | null;
    bank_account_number: string | null;
    bank_account_status: string | null;
    is_primary: boolean;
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

// Define employment details and their associated compensation records.
interface EmployeeEmployment {
    id: number;
    date_hired: string | null;
    date_regularization: string | null;
    separation_date: string | null;
    employment_status_id: number | null;
    employment_status: EmploymentStatusOption | null;
    assignments: EmploymentAssignment[];
    compensations: EmployeeCompensation[];
}

// Define the structure of an employee's uploaded document.
interface EmployeeFile {
    id: number;
    document_name: string;
    category: string;
    description: string | null;
    original_name: string;
    mime_type: string;
    file_size: number;
    created_at: string;
    uploader: {
        id: number;
        name: string;
    } | null;
}

interface Employee {
    id: number;
    employee_id: string;
    gender_id: number;
    civil_status_id: number;
    nationality_id: number;
    religion: string | null;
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
    emergency_contacts: EmployeeEmergencyContact[];
    employee_status_id: number | null;
    employee_status: EmploymentStatusOption | null;
    employments: EmployeeEmployment[];
    // Store documents uploaded for this employee.
    files: EmployeeFile[];

    government_ids: {
        id: number;
        sss_number: string | null;
        philhealth_number: string | null;
        pagibig_number: string | null;
        tin: string | null;
    } | null;

    // Store the employee's bank account records.
    bank_accounts: EmployeeBankAccount[];
}

interface EmployeeEmergencyContact {
    id: number;
    name: string | null;
    contact_number: string | null;
    address: string | null;
    relationship: string | null;
}

interface Props {
    employee: Employee;
    employmentOptions: EmploymentOptions;
    personalOptions: PersonalOptions;
    compensationOptions: CompensationOptions;
}

export default function Show({
    employee,
    employmentOptions,
    personalOptions,
    compensationOptions,
}: Props) {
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

    // calculate the date
    const calculateAge = (dateOfBirth: string): number | "—" => {
        if (!dateOfBirth) return "—";

        const today = new Date();
        const birthDate = new Date(`${dateOfBirth.slice(0, 10)}T00:00:00`);

        let age = today.getFullYear() - birthDate.getFullYear();

        const birthdayNotReached =
            today.getMonth() < birthDate.getMonth() ||
            (today.getMonth() === birthDate.getMonth() &&
                today.getDate() < birthDate.getDate());

        if (birthdayNotReached) {
            age--;
        }

        return age >= 0 ? age : "—";
    };

    // Personal Information Update Form
    const personalForm = useForm({
        first_name: employee.first_name ?? "",
        middle_name: employee.middle_name ?? "",
        last_name: employee.last_name ?? "",

        gender_id: employee.gender_id?.toString() ?? "",
        civil_status_id: employee.civil_status_id?.toString() ?? "",
        nationality_id: employee.nationality_id?.toString() ?? "",
        religion: employee.religion ?? "",

        date_of_birth: employee.date_of_birth?.slice(0, 10) ?? "",
        place_of_birth: employee.place_of_birth ?? "",
        contact_number: employee.contact_number ?? "",
        email: employee.email ?? "",

        emergency_contact: {
            name: employee.emergency_contacts?.[0]?.name ?? "",
            contact_number:
                employee.emergency_contacts?.[0]?.contact_number ?? "",
            relationship: employee.emergency_contacts?.[0]?.relationship ?? "",
            address: employee.emergency_contacts?.[0]?.address ?? "",
        },

        picture: null as File | null,

        current_address: {
            address_line: currentAddress?.address_line ?? "",
            barangay: currentAddress?.barangay ?? "",
            city_municipality: currentAddress?.city_municipality ?? "",
            province: currentAddress?.province ?? "",
            postal_code: currentAddress?.postal_code ?? "",
        },

        permanent_address: {
            address_line: permanentAddress?.address_line ?? "",
            barangay: permanentAddress?.barangay ?? "",
            city_municipality: permanentAddress?.city_municipality ?? "",
            province: permanentAddress?.province ?? "",
            postal_code: permanentAddress?.postal_code ?? "",
        },
    });

    const personalFieldLabels: Record<string, string> = {
        first_name: "First Name",
        middle_name: "Middle Name",
        last_name: "Last Name",
        gender_id: "Gender",
        civil_status_id: "Civil Status",
        nationality_id: "Nationality",
        religion: "Religion",
        date_of_birth: "Date of Birth",
        place_of_birth: "Place of Birth",
        contact_number: "Contact Number",
        email: "Email",
    };

    const getChangedFields = () => {
        const changes: {
            field: string;
            label: string;
            previous: string;
            updated: string;
        }[] = [];

        const originalValues: Record<string, string> = {
            first_name: employee.first_name ?? "",
            middle_name: employee.middle_name ?? "",
            last_name: employee.last_name ?? "",
            gender_id: employee.gender_id?.toString() ?? "",
            civil_status_id: employee.civil_status_id?.toString() ?? "",
            nationality_id: employee.nationality_id?.toString() ?? "",
            religion: employee.religion ?? "",
            date_of_birth: employee.date_of_birth?.slice(0, 10) ?? "",
            place_of_birth: employee.place_of_birth ?? "",
            contact_number: employee.contact_number ?? "",
            email: employee.email ?? "",
        };

        Object.entries(personalFieldLabels).forEach(([field, label]) => {
            const previous = originalValues[field] ?? "";
            const updated = String(
                personalForm.data[field as keyof typeof personalForm.data] ?? ""
            );

            if (previous !== updated) {
                changes.push({
                    field,
                    label,
                    previous: previous || "Not provided",
                    updated: updated || "Not provided",
                });
            }
        });

        const emergencyContact = employee.emergency_contacts?.[0];

        const emergencyContactFields = [
            { key: "name", label: "Contact Person" },
            { key: "contact_number", label: "Contact Number" },
            { key: "relationship", label: "Relationship" },
            { key: "address", label: "Address" },
        ];

        emergencyContactFields.forEach(({ key, label }) => {
            const previous = String(
                emergencyContact?.[key as keyof EmployeeEmergencyContact] ?? ""
            );

            const updated = String(
                personalForm.data.emergency_contact[
                    key as keyof typeof personalForm.data.emergency_contact
                ] ?? ""
            );

            if (previous !== updated) {
                changes.push({
                    field: `emergency_contact.${key}`,
                    label: `Emergency Contact - ${label}`,
                    previous: previous || "Not provided",
                    updated: updated || "Not provided",
                });
            }
        });

        // Current Address comparisons
        const addressFields = [
            { key: "address_line", label: "Street / House No." },
            { key: "barangay", label: "Barangay" },
            { key: "city_municipality", label: "City / Municipality" },
            { key: "province", label: "Province" },
            { key: "postal_code", label: "Postal Code" },
        ];

        addressFields.forEach(({ key, label }) => {
            const previous = String(
                currentAddress?.[key as keyof typeof currentAddress] ?? ""
            );
            const updated = String(
                personalForm.data.current_address[
                    key as keyof typeof personalForm.data.current_address
                ] ?? ""
            );

            if (previous !== updated) {
                changes.push({
                    field: `current_address.${key}`,
                    label: `Current Address - ${label}`,
                    previous: previous || "Not provided",
                    updated: updated || "Not provided",
                });
            }
        });

        // Permanent Address comparisons
        addressFields.forEach(({ key, label }) => {
            const previous = String(
                permanentAddress?.[key as keyof typeof permanentAddress] ?? ""
            );
            const updated = String(
                personalForm.data.permanent_address[
                    key as keyof typeof personalForm.data.permanent_address
                ] ?? ""
            );

            if (previous !== updated) {
                changes.push({
                    field: `permanent_address.${key}`,
                    label: `Permanent Address - ${label}`,
                    previous: previous || "Not provided",
                    updated: updated || "Not provided",
                });
            }
        });

        // Detect a newly selected employee profile picture.
        if (personalForm.data.picture instanceof File) {
            changes.push({
                field: "picture",
                label: "Profile Picture",
                previous: employee.picture
                    ? "Current profile picture"
                    : "No profile picture",
                updated: personalForm.data.picture.name,
            });
        }

        return changes;
    };
    //Update government informationsss
    const getChangedGovernmentFields = () => {
        const fields = [
            {
                label: "SSS Number",
                previous: employee.government_ids?.sss_number ?? "",
                updated: governmentForm.data.sss_number,
            },
            {
                label: "PhilHealth Number",
                previous: employee.government_ids?.philhealth_number ?? "",
                updated: governmentForm.data.philhealth_number,
            },
            {
                label: "Pag-IBIG Number",
                previous: employee.government_ids?.pagibig_number ?? "",
                updated: governmentForm.data.pagibig_number,
            },
            {
                label: "TIN",
                previous: employee.government_ids?.tin ?? "",
                updated: governmentForm.data.tin,
            },
        ];

        return fields
            .filter((field) => field.previous.trim() !== field.updated.trim())
            .map((field) => ({
                ...field,
                previous: field.previous || "Not provided",
                updated: field.updated || "Not provided",
            }));
    };

    // Compare existing compensation and bank details with the updated form values.
    const getChangedCompensationFields = () => {
        const fields = [
            {
                label: "Salary Type",
                previous: latestCompensation?.salary_type?.name ?? "",
                updated:
                    compensationOptions.salaryTypes.find(
                        (type) =>
                            type.id.toString() ===
                            compensationForm.data.salary_type_id
                    )?.name ?? "",
            },
            {
                label: "Basic Salary",
                previous: latestCompensation?.basic_salary?.toString() ?? "",
                updated: compensationForm.data.basic_salary,
            },
            {
                label: "Tax Status",
                previous: latestCompensation?.tax_status?.name ?? "",
                updated:
                    compensationOptions.taxStatuses.find(
                        (status) =>
                            status.id.toString() ===
                            compensationForm.data.tax_status_id
                    )?.name ?? "",
            },
            {
                label: "Rice Allowance",
                previous: latestCompensation?.rice_allowance?.toString() ?? "",
                updated: compensationForm.data.rice_allowance,
            },
            {
                label: "Transportation Allowance",
                previous:
                    latestCompensation?.transpo_allowance?.toString() ?? "",
                updated: compensationForm.data.transpo_allowance,
            },
            {
                label: "Meal Allowance",
                previous: latestCompensation?.meal_allowance?.toString() ?? "",
                updated: compensationForm.data.meal_allowance,
            },
            {
                label: "De minimis Allowance",
                previous:
                    latestCompensation?.de_minimis_allowance?.toString() ?? "",
                updated: compensationForm.data.de_minimis_allowance,
            },
            {
                label: "Bank Name",
                previous: primaryBankAccount?.bank_name ?? "",
                updated: compensationForm.data.bank_name,
            },
            {
                label: "Bank Account Number",
                previous: primaryBankAccount?.bank_account_number ?? "",
                updated: compensationForm.data.bank_account_number,
            },
            {
                label: "Bank Account Status",
                previous: primaryBankAccount?.bank_account_status ?? "",
                updated: compensationForm.data.bank_account_status,
            },
        ];

        return fields
            .filter((field) => field.previous.trim() !== field.updated.trim())
            .map((field) => ({
                ...field,
                previous: field.previous || "Not provided",
                updated: field.updated || "Not provided",
            }));
    };

    const [sameAsCurrentAddress, setSameAsCurrentAddress] = useState(
        currentAddress
            ? currentAddress.address_line === permanentAddress?.address_line &&
                  currentAddress.barangay === permanentAddress?.barangay &&
                  currentAddress.city_municipality ===
                      permanentAddress?.city_municipality &&
                  currentAddress.province === permanentAddress?.province &&
                  currentAddress.postal_code === permanentAddress?.postal_code
            : false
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

    // Convert file size from bytes into a readable format.
    const formatFileSize = (bytes: number): string => {
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;

        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    //format time in and time out
    const formatTime = (time: string | null | undefined) => {
        if (!time) return "—";

        const [hours, minutes] = time.split(":");
        const date = new Date();

        date.setHours(Number(hours), Number(minutes), 0);

        return date.toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
        });
    };

    // Manage the active tab in the employment records section.
    const [activeTab, setActiveTab] = useState<
        "employment" | "compensation" | "government" | "files"
    >("employment");
    // State to manage the visibility of the employment modal
    const [showEmploymentModal, setShowEmploymentModal] = useState(false);
    // State to manage the visibility of the government modal
    const [showPersonalModal, setShowPersonalModal] = useState(false);
    // State to manage the visibility of the personal confirmation modal
    const [showPersonalConfirmation, setShowPersonalConfirmation] =
        useState(false);
    // show update preview confirmation
    const [showEmploymentConfirmation, setShowEmploymentConfirmation] =
        useState(false);
    // Government add/update modal and preview confirmation modal
    const [showGovernmentModal, setShowGovernmentModal] = useState(false);
    const [showGovernmentConfirmation, setShowGovernmentConfirmation] =
        useState(false);

    // Control the Compensation and Bank Details modals.
    const [showCompensationModal, setShowCompensationModal] = useState(false);
    const [showCompensationConfirmation, setShowCompensationConfirmation] =
        useState(false);

    // Store the employee document search keyword.
    const [fileSearch, setFileSearch] = useState("");

    // Manage the employee document upload modal.
    const [showFileUploadModal, setShowFileUploadModal] = useState(false);

    // Store the employee document selected for deletion.
    const [selectedFile, setSelectedFile] = useState<EmployeeFile | null>(null);

    // Control the delete confirmation modal.
    const [showFileDeleteModal, setShowFileDeleteModal] = useState(false);

    // Store document details and the selected file.
    const fileForm = useForm<{
        document_name: string;
        category: string;
        description: string;
        file: File | null;
    }>({
        document_name: "",
        category: "",
        description: "",
        file: null,
    });

    // Define the available employee document categories.
    const fileCategories = [
        "Employment Contract",
        "Valid IDs",
        "Government Documents",
        "Medical Records",
        "Educational Records",
        "Certificates",
        "Others",
    ];

    // Filter employee documents using the search keyword.
    const filteredFiles = (employee.files ?? []).filter((file) => {
        const search = fileSearch.toLowerCase().trim();

        if (!search) return true;

        return [
            file.document_name,
            file.original_name,
            file.category,
            file.description ?? "",
            file.uploader?.name ?? "",
        ].some((value) => value.toLowerCase().includes(search));
    });

    // Permanently delete the selected employee document.
    const deleteEmployeeFile = () => {
        if (!selectedFile) return;

        router.delete(`/employees/${employee.id}/files/${selectedFile.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowFileDeleteModal(false);
                setSelectedFile(null);
            },
        });
    };

    // State to manage the visibility of the compensation modal
    const latestEmployment = employee.employments?.[0] ?? null;

    // Get the latest compensation record and the employee's primary bank account.
    const latestCompensation = latestEmployment?.compensations?.[0] ?? null;

    const primaryBankAccount =
        employee.bank_accounts?.find((account) => account.is_primary) ?? null;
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
    // Loads the employee's existing government ID values.
    const governmentForm = useForm({
        sss_number: employee.government_ids?.sss_number ?? "",
        philhealth_number: employee.government_ids?.philhealth_number ?? "",
        pagibig_number: employee.government_ids?.pagibig_number ?? "",
        tin: employee.government_ids?.tin ?? "",
    });

    // Load existing compensation and primary bank account values into the form.
    const compensationForm = useForm({
        salary_type_id: latestCompensation?.salary_type_id?.toString() ?? "",
        basic_salary: latestCompensation?.basic_salary?.toString() ?? "",
        tax_status_id: latestCompensation?.tax_status_id?.toString() ?? "",
        rice_allowance: latestCompensation?.rice_allowance?.toString() ?? "",
        transpo_allowance:
            latestCompensation?.transpo_allowance?.toString() ?? "",
        meal_allowance: latestCompensation?.meal_allowance?.toString() ?? "",
        de_minimis_allowance:
            latestCompensation?.de_minimis_allowance?.toString() ?? "",
        bank_name: primaryBankAccount?.bank_name ?? "",
        bank_account_number: primaryBankAccount?.bank_account_number ?? "",
        bank_account_status:
            primaryBankAccount?.bank_account_status ?? "active",
    });

    // Form state for searching employees by employee ID
    const searchForm = useForm({
        employee_id: "",
    });

    const submitEmployeeSearch = (e: React.FormEvent) => {
        e.preventDefault();

        searchForm.get("/employees/search", {
            preserveScroll: true,
        });
    };

    // Open confirmation modal before saving.
    const submitPersonalInformation = (e: React.FormEvent) => {
        e.preventDefault();
        setShowPersonalConfirmation(true);
    };

    // Save updated personal and address information.
    const confirmPersonalInformationUpdate = () => {
        personalForm.transform((data) => ({
            ...data,
            _method: "put",
        }));

        personalForm.post(`/employees/${employee.id}`, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setShowPersonalConfirmation(false);
                setShowPersonalModal(false);
                personalForm.reset("picture");
            },
        });
    };

    // Save new Government Benefits immediately and preview existing-record updates.
    const submitGovernmentBenefits = (e: React.FormEvent) => {
        e.preventDefault();

        // Existing record: require confirmation before updating.
        if (employee.government_ids) {
            setShowGovernmentConfirmation(true);
            return;
        }

        // New record: save immediately without confirmation.
        governmentForm.put(`/employees/${employee.id}/government-benefits`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowGovernmentModal(false);
            },
        });
    };

    // Save new records immediately and require confirmation when records already exist.
    const submitCompensation = (e: React.FormEvent) => {
        e.preventDefault();

        const hasExistingRecord = Boolean(
            latestCompensation || primaryBankAccount
        );

        if (hasExistingRecord) {
            setShowCompensationConfirmation(true);
            return;
        }

        saveCompensation();
    };

    // Submit compensation and bank details to the backend.
    const saveCompensation = () => {
        compensationForm.put(`/employees/${employee.id}/compensation`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowCompensationModal(false);
                setShowCompensationConfirmation(false);
            },
        });
    };

    // Confirm and save changes to existing compensation and bank details.
    const confirmCompensationUpdate = () => {
        saveCompensation();
    };

    // Save the confirmed Government Benefits updates.
    const confirmGovernmentBenefitsUpdate = () => {
        governmentForm.put(`/employees/${employee.id}/government-benefits`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowGovernmentConfirmation(false);
                setShowGovernmentModal(false);
            },
        });
    };

    // Open the confirmation preview before saving.
    const submitEmploymentDetails = (e: React.FormEvent) => {
        e.preventDefault();
        setShowEmploymentConfirmation(true);
    };

    // Save employment details after confirmation.
    const confirmEmploymentDetailsUpdate = () => {
        post(`/employees/${employee.id}/employment-details`, {
            preserveScroll: true,
            onSuccess: () => {
                setShowEmploymentConfirmation(false);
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
    //This compares the saved employment information against the values currently entered in the form.
    const getChangedEmploymentFields = () => {
        const changes: {
            label: string;
            previous: string;
            updated: string;
        }[] = [];

        const getOptionName = (
            options: {
                id: number;
                name?: string;
                position_name?: string;
                department_name?: string;
                division_name?: string;
            }[],
            id: string,
            property:
                | "name"
                | "position_name"
                | "department_name"
                | "division_name"
        ) => {
            return (
                options.find((option) => option.id.toString() === id)?.[
                    property
                ] ?? ""
            );
        };

        const fields = [
            {
                label: "Employee Status",
                previous: employee.employee_status?.name ?? "",
                updated: getOptionName(
                    employmentOptions.employeeStatuses,
                    data.employee_status_id,
                    "name"
                ),
            },
            {
                label: "Employment Status",
                previous: latestEmployment?.employment_status?.name ?? "",
                updated: getOptionName(
                    employmentOptions.employmentStatuses,
                    data.employment_status_id,
                    "name"
                ),
            },
            {
                label: "Date Hired",
                previous: latestEmployment?.date_hired ?? "",
                updated: data.date_hired,
                date: true,
            },
            {
                label: "Date Regularization",
                previous: latestEmployment?.date_regularization ?? "",
                updated: data.date_regularization,
                date: true,
            },
            {
                label: "Separation Date",
                previous: latestEmployment?.separation_date ?? "",
                updated: data.separation_date,
                date: true,
            },
            {
                label: "Position",
                previous: currentAssignment?.position?.position_name ?? "",
                updated: getOptionName(
                    employmentOptions.positions,
                    data.position_id,
                    "position_name"
                ),
            },
            {
                label: "Department",
                previous: currentAssignment?.department?.department_name ?? "",
                updated: getOptionName(
                    employmentOptions.departments,
                    data.department_id,
                    "department_name"
                ),
            },
            {
                label: "Division",
                previous: currentAssignment?.division?.division_name ?? "",
                updated: getOptionName(
                    employmentOptions.divisions,
                    data.division_id,
                    "division_name"
                ),
            },
            {
                label: "Job Level",
                previous: currentAssignment?.job_level?.name ?? "",
                updated: getOptionName(
                    employmentOptions.jobLevels,
                    data.job_level_id,
                    "name"
                ),
            },
            {
                label: "Immediate Supervisor",
                previous: currentAssignment?.immediate_supervisor ?? "",
                updated: data.immediate_supervisor,
            },
            {
                label: "Work Location",
                previous: currentAssignment?.work_location ?? "",
                updated: data.work_location,
            },
            {
                label: "Shift Schedule",
                previous: currentAssignment?.shift_schedule?.name ?? "",
                updated: getOptionName(
                    employmentOptions.shiftSchedules,
                    data.shift_schedule_id,
                    "name"
                ),
            },
        ];

        fields.forEach((field) => {
            const previous = field.date
                ? field.previous.slice(0, 10)
                : field.previous;

            const updated = field.date ? field.updated : field.updated;

            if (previous !== updated) {
                changes.push({
                    label: field.label,
                    previous:
                        field.date && previous
                            ? formatDate(previous)
                            : previous || "Not provided",
                    updated:
                        field.date && updated
                            ? formatDate(updated)
                            : updated || "Not provided",
                });
            }
        });

        return changes;
    };

    const sectionTitle =
        "mb-4 border-b border-gray-200 pb-3 text-lg font-semibold text-gray-900 dark:border-gray-700 dark:text-white";

    const labelClass = "text-sm text-gray-500 dark:text-gray-400";

    const valueClass = "mt-1 text-sm font-medium text-gray-900 dark:text-white";

    return (
        <>
            <Head title={`Employee Profile - ${fullName}`} />

            <div className="space-y-6 p-4 md:p-6">
                {/* Page Header */}
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                            Employee Profile
                        </h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            View employee personal and address information.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                        <form
                            onSubmit={submitEmployeeSearch}
                            className="flex flex-col gap-1"
                        >
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={searchForm.data.employee_id}
                                    onChange={(e) =>
                                        searchForm.setData(
                                            "employee_id",
                                            e.target.value
                                        )
                                    }
                                    placeholder="Search Employee ID..."
                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white sm:w-56"
                                />

                                <button
                                    type="submit"
                                    disabled={searchForm.processing}
                                    className="whitespace-nowrap rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6832] disabled:opacity-50"
                                >
                                    {searchForm.processing
                                        ? "Searching..."
                                        : "Search"}
                                </button>
                            </div>

                            {searchForm.errors.employee_id && (
                                <p className="text-xs text-red-600 dark:text-red-400">
                                    {searchForm.errors.employee_id}
                                </p>
                            )}
                        </form>

                        <Link
                            href="/employees"
                            className="inline-flex w-fit items-center justify-center rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                        >
                            ← Back to Employees
                        </Link>
                    </div>
                </div>

                {/* Employee Header Card */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#171b18]">
                    <div className="flex flex-col items-center gap-5 sm:flex-row">
                        <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#A8CBAA] bg-[#E5F1E6] dark:border-[#477B53] dark:bg-[#20382A]">
                            {/* Display the employee picture or default avatar when unavailable. */}
                            <img
                                src={
                                    employee.picture
                                        ? `/storage/${employee.picture}`
                                        : "/images/default-avatar.svg"
                                }
                                alt={fullName}
                                className="h-full w-full object-cover"
                                onError={(event) => {
                                    event.currentTarget.onerror = null;
                                    event.currentTarget.src = "/images/default-avatar.svg";
                                }}
                            />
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
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className={sectionTitle.replace("mb-4 ", "")}>
                            1. Employee Information
                        </h2>

                        <button
                            type="button"
                            onClick={() => setShowPersonalModal(true)}
                            className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6832]"
                        >
                            Update Information
                        </button>
                    </div>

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
                            <p className={labelClass}>Age</p>
                            <p className={valueClass}>
                                {calculateAge(employee.date_of_birth)}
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
                            <p className={labelClass}>Religion</p>
                            <p className={valueClass}>
                                {employee.religion || "—"}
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

                    {/* Emergency Contact Information */}
                    <div className="mt-8">
                        <h3 className="mb-4 text-base font-semibold text-[#367c3c]">
                            Emergency Contact Information
                        </h3>

                        {employee.emergency_contacts?.length > 0 ? (
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                <div>
                                    <p className={labelClass}>Contact Person</p>
                                    <p className={valueClass}>
                                        {employee.emergency_contacts[0].name ||
                                            "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className={labelClass}>Contact Number</p>
                                    <p className={valueClass}>
                                        {employee.emergency_contacts[0]
                                            .contact_number || "—"}
                                    </p>
                                </div>

                                <div>
                                    <p className={labelClass}>Relationship</p>
                                    <p className={valueClass}>
                                        {employee.emergency_contacts[0]
                                            .relationship || "—"}
                                    </p>
                                </div>

                                <div className="sm:col-span-2 lg:col-span-3">
                                    <p className={labelClass}>Address</p>
                                    <p className={valueClass}>
                                        {employee.emergency_contacts[0]
                                            .address || "—"}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                No emergency contact information available.
                            </p>
                        )}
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

                            {/* Files tab button */}
                            <button
                                type="button"
                                onClick={() => setActiveTab("files")}
                                className={`rounded-lg px-4 py-3 text-sm font-semibold transition-colors ${
                                    activeTab === "files"
                                        ? "bg-[#367c3c] text-white shadow-sm"
                                        : "text-gray-600 hover:bg-gray-200 dark:text-gray-300 dark:hover:bg-[#303b32]"
                                }`}
                            >
                                Files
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

                                {latestEmployment ? (
                                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                        <div>
                                            <p className={labelClass}>
                                                Employee Status
                                            </p>
                                            <p className={valueClass}>
                                                {employee.employee_status
                                                    ?.name || "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Employment Status
                                            </p>
                                            <p className={valueClass}>
                                                {latestEmployment
                                                    .employment_status?.name ||
                                                    "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Date Hired
                                            </p>
                                            <p className={valueClass}>
                                                {formatDate(
                                                    latestEmployment.date_hired
                                                )}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Position
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.position
                                                    ?.position_name || "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Department
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.department
                                                    ?.department_name || "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Division
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.division
                                                    ?.division_name || "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Job Level
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.job_level
                                                    ?.name || "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Immediate Supervisor
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.immediate_supervisor ||
                                                    "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Date Regularization
                                            </p>
                                            <p className={valueClass}>
                                                {formatDate(
                                                    latestEmployment.date_regularization
                                                )}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Separation Date
                                            </p>
                                            <p className={valueClass}>
                                                {formatDate(
                                                    latestEmployment.separation_date
                                                )}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Work Location
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.work_location ||
                                                    "—"}
                                            </p>
                                        </div>

                                        <div>
                                            <p className={labelClass}>
                                                Shift Schedule
                                            </p>
                                            <p className={valueClass}>
                                                {currentAssignment?.shift_schedule ? (
                                                    <>
                                                        {
                                                            currentAssignment
                                                                .shift_schedule
                                                                .name
                                                        }
                                                        {currentAssignment
                                                            .shift_schedule
                                                            .start_time &&
                                                            currentAssignment
                                                                .shift_schedule
                                                                .end_time && (
                                                                <span className="ml-2 text-sm font-normal text-gray-500 dark:text-gray-400">
                                                                    (
                                                                    {formatTime(
                                                                        currentAssignment
                                                                            .shift_schedule
                                                                            .start_time
                                                                    )}
                                                                    {" - "}
                                                                    {formatTime(
                                                                        currentAssignment
                                                                            .shift_schedule
                                                                            .end_time
                                                                    )}
                                                                    )
                                                                </span>
                                                            )}
                                                    </>
                                                ) : (
                                                    "—"
                                                )}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-gray-300 px-4 py-10 text-center dark:border-gray-700">
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            No Employment Benefits details have
                                            been added yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Display saved Compensation and Bank Details. */}

                        {activeTab === "compensation" && (
                            <div>
                                <div className="mb-6 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                                            Compensation & Payroll Details
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            View and manage employee
                                            compensation and bank account
                                            information.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowCompensationModal(true)
                                        }
                                        className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6832]"
                                    >
                                        {latestCompensation ||
                                        primaryBankAccount
                                            ? "Update"
                                            : "Add"}
                                    </button>
                                </div>

                                {/* Show saved compensation and bank details or an empty-state message. */}
                                {latestCompensation || primaryBankAccount ? (
                                    <div className="space-y-8">
                                        {/* Compensation Details */}
                                        <div>
                                            <h4 className="mb-4 border-b border-gray-200 pb-2 text-sm font-semibold text-[#367c3c] dark:border-gray-700">
                                                Compensation Details
                                            </h4>

                                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                                {[
                                                    {
                                                        label: "Salary Type",
                                                        value: latestCompensation
                                                            ?.salary_type?.name,
                                                    },
                                                    {
                                                        label: "Basic Salary",
                                                        value:
                                                            latestCompensation?.basic_salary !=
                                                            null
                                                                ? `₱${Number(
                                                                      latestCompensation.basic_salary
                                                                  ).toLocaleString(
                                                                      "en-PH",
                                                                      {
                                                                          minimumFractionDigits: 2,
                                                                      }
                                                                  )}`
                                                                : null,
                                                    },
                                                    {
                                                        label: "Tax Status",
                                                        value: latestCompensation
                                                            ?.tax_status?.name,
                                                    },
                                                    {
                                                        label: "Rice Allowance",
                                                        value:
                                                            latestCompensation?.rice_allowance !=
                                                            null
                                                                ? `₱${Number(
                                                                      latestCompensation.rice_allowance
                                                                  ).toLocaleString(
                                                                      "en-PH",
                                                                      {
                                                                          minimumFractionDigits: 2,
                                                                      }
                                                                  )}`
                                                                : null,
                                                    },
                                                    {
                                                        label: "Transpo Allowance",
                                                        value:
                                                            latestCompensation?.transpo_allowance !=
                                                            null
                                                                ? `₱${Number(
                                                                      latestCompensation.transpo_allowance
                                                                  ).toLocaleString(
                                                                      "en-PH",
                                                                      {
                                                                          minimumFractionDigits: 2,
                                                                      }
                                                                  )}`
                                                                : null,
                                                    },
                                                    {
                                                        label: "Meal Allowance",
                                                        value:
                                                            latestCompensation?.meal_allowance !=
                                                            null
                                                                ? `₱${Number(
                                                                      latestCompensation.meal_allowance
                                                                  ).toLocaleString(
                                                                      "en-PH",
                                                                      {
                                                                          minimumFractionDigits: 2,
                                                                      }
                                                                  )}`
                                                                : null,
                                                    },
                                                    {
                                                        label: "De minimis Allowance",
                                                        value:
                                                            latestCompensation?.de_minimis_allowance !=
                                                            null
                                                                ? `₱${Number(
                                                                      latestCompensation.de_minimis_allowance
                                                                  ).toLocaleString(
                                                                      "en-PH",
                                                                      {
                                                                          minimumFractionDigits: 2,
                                                                      }
                                                                  )}`
                                                                : null,
                                                    },
                                                ].map((item) => (
                                                    <div key={item.label}>
                                                        <p
                                                            className={
                                                                labelClass
                                                            }
                                                        >
                                                            {item.label}
                                                        </p>
                                                        <p
                                                            className={
                                                                valueClass
                                                            }
                                                        >
                                                            {item.value ||
                                                                "Not provided"}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Bank Details */}
                                        <div>
                                            <h4 className="mb-4 border-b border-gray-200 pb-2 text-sm font-semibold text-[#367c3c] dark:border-gray-700">
                                                Bank Details
                                            </h4>

                                            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                                                {[
                                                    {
                                                        label: "Bank Name",
                                                        value: primaryBankAccount?.bank_name,
                                                    },
                                                    {
                                                        label: "Account Number",
                                                        value: primaryBankAccount?.bank_account_number,
                                                    },
                                                    {
                                                        label: "Bank Account Status",
                                                        value: primaryBankAccount?.bank_account_status
                                                            ? primaryBankAccount.bank_account_status
                                                                  .charAt(0)
                                                                  .toUpperCase() +
                                                              primaryBankAccount.bank_account_status.slice(
                                                                  1
                                                              )
                                                            : null,
                                                    },
                                                ].map((item) => (
                                                    <div key={item.label}>
                                                        <p
                                                            className={
                                                                labelClass
                                                            }
                                                        >
                                                            {item.label}
                                                        </p>
                                                        <p
                                                            className={
                                                                valueClass
                                                            }
                                                        >
                                                            {item.value ||
                                                                "Not provided"}
                                                        </p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-gray-300 px-4 py-10 text-center dark:border-gray-700">
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            No Compensation & Payroll details
                                            have been added yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Display employee government identification details. */}
                        {activeTab === "government" && (
                            <div>
                                <div className="mb-6 flex items-center justify-between">
                                    <div>
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                                            Government Benefits Details
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            View and manage employee government
                                            identification information.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowGovernmentModal(true)
                                        }
                                        className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6832]"
                                    >
                                        {employee.government_ids
                                            ? "Update"
                                            : "Add"}
                                    </button>
                                </div>

                                {/* Show saved government details or an empty-state message. */}
                                {employee.government_ids ? (
                                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                        {[
                                            {
                                                label: "SSS Number",
                                                value: employee.government_ids
                                                    .sss_number,
                                            },
                                            {
                                                label: "PhilHealth Number",
                                                value: employee.government_ids
                                                    .philhealth_number,
                                            },
                                            {
                                                label: "Pag-IBIG Number",
                                                value: employee.government_ids
                                                    .pagibig_number,
                                            },
                                            {
                                                label: "TIN",
                                                value: employee.government_ids
                                                    .tin,
                                            },
                                        ].map((item) => (
                                            <div key={item.label}>
                                                <p className={labelClass}>
                                                    {item.label}
                                                </p>
                                                <p className={valueClass}>
                                                    {item.value ||
                                                        "Not provided"}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-gray-300 px-4 py-10 text-center dark:border-gray-700">
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            No Government Benefits details have
                                            been added yet.
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Display employee documents and uploaded file information. */}
                        {activeTab === "files" && (
                            <div>
                                {/* Files heading, search field, and upload action. */}
                                <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                                    <div className="shrink-0">
                                        <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                                            Employee Files
                                        </h3>
                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            View and manage documents associated
                                            with this employee.
                                        </p>
                                    </div>

                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:flex-1 lg:justify-end">
                                        <input
                                            type="search"
                                            value={fileSearch}
                                            onChange={(e) =>
                                                setFileSearch(e.target.value)
                                            }
                                            placeholder="Search employee files..."
                                            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-[#367c3c] focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white sm:w-64"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowFileUploadModal(true)
                                            }
                                            className="shrink-0 rounded-lg bg-[#367c3c] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2d6832]"
                                        >
                                            + Upload Document
                                        </button>
                                    </div>
                                </div>

                                {/* Show uploaded documents or an empty state. */}
                                {filteredFiles.length > 0 ? (
                                    <div className="space-y-3">
                                        {filteredFiles.map((file) => (
                                            <div
                                                key={file.id}
                                                className="rounded-lg border border-gray-200 p-4 dark:border-gray-700"
                                            >
                                                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                                                    <div className="min-w-0">
                                                        <h4 className="break-words text-sm font-semibold text-gray-900 dark:text-white">
                                                            {file.document_name}
                                                        </h4>

                                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                                            {file.original_name}
                                                        </p>

                                                        {file.description && (
                                                            <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                                                                {
                                                                    file.description
                                                                }
                                                            </p>
                                                        )}
                                                    </div>

                                                    <span className="w-fit shrink-0 rounded-full bg-[#E5F1E6] px-3 py-1 text-xs font-semibold text-[#367c3c] dark:bg-[#20382A] dark:text-green-400">
                                                        {file.category}
                                                    </span>
                                                </div>

                                                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-gray-100 pt-3 text-xs text-gray-500 dark:border-gray-700 dark:text-gray-400">
                                                    <span>
                                                        Size:{" "}
                                                        {formatFileSize(
                                                            file.file_size
                                                        )}
                                                    </span>

                                                    <span>
                                                        Uploaded:{" "}
                                                        {formatDate(
                                                            file.created_at
                                                        )}
                                                    </span>

                                                    <span>
                                                        Uploaded by:{" "}
                                                        {file.uploader?.name ||
                                                            "Unknown"}
                                                    </span>
                                                </div>
                                                {/* Employee document actions. */}
                                                <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-3 dark:border-gray-700">
                                                    {/* Open PDF and image documents in a new browser tab. */}
                                                    {[
                                                        "application/pdf",
                                                        "image/jpeg",
                                                        "image/png",
                                                    ].includes(
                                                        file.mime_type
                                                    ) && (
                                                        <a
                                                            href={`/employees/${employee.id}/files/${file.id}/view`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="rounded-lg border border-[#367c3c] px-3 py-2 text-xs font-semibold text-[#367c3c] transition hover:bg-[#E5F1E6] dark:hover:bg-[#20382A]"
                                                        >
                                                            View
                                                        </a>
                                                    )}

                                                    {/* Download the original employee document. */}
                                                    <a
                                                        href={`/employees/${employee.id}/files/${file.id}/download`}
                                                        className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                                    >
                                                        Download
                                                    </a>

                                                    {/* Request confirmation before deleting the document. */}
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setSelectedFile(
                                                                file
                                                            );
                                                            setShowFileDeleteModal(
                                                                true
                                                            );
                                                        }}
                                                        className="rounded-lg border border-red-300 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/30"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="rounded-lg border border-dashed border-gray-300 px-4 py-12 text-center dark:border-gray-700">
                                        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                                            {fileSearch.trim()
                                                ? "No matching documents found"
                                                : "No documents uploaded yet"}
                                        </h4>

                                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                            {fileSearch.trim()
                                                ? "Try another search keyword."
                                                : "Employee documents will appear here once uploaded."}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Upload a new employee document. */}
                {showFileUploadModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                            {/* Upload modal header. */}
                            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        Upload Employee Document
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        Employee ID: {employee.employee_id}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowFileUploadModal(false);
                                        fileForm.reset();
                                        fileForm.clearErrors();
                                    }}
                                    className="text-xl text-gray-500 hover:text-gray-800 dark:hover:text-white"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Document upload form. */}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();

                                    fileForm.post(
                                        `/employees/${employee.id}/files`,
                                        {
                                            forceFormData: true,
                                            preserveScroll: true,
                                            onSuccess: () => {
                                                setShowFileUploadModal(false);
                                                fileForm.reset();
                                            },
                                        }
                                    );
                                }}
                            >
                                <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
                                    {/* Document name field. */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Document Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={fileForm.data.document_name}
                                            onChange={(e) =>
                                                fileForm.setData(
                                                    "document_name",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="e.g. Employment Contract"
                                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#367c3c] focus:outline-none focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                        />
                                        {fileForm.errors.document_name && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {fileForm.errors.document_name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Document category field. */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Category *
                                        </label>
                                        <select
                                            value={fileForm.data.category}
                                            onChange={(e) =>
                                                fileForm.setData(
                                                    "category",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#367c3c] focus:outline-none focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                        >
                                            <option value="">
                                                Select document category
                                            </option>
                                            {fileCategories.map((category) => (
                                                <option
                                                    key={category}
                                                    value={category}
                                                >
                                                    {category}
                                                </option>
                                            ))}
                                        </select>
                                        {fileForm.errors.category && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {fileForm.errors.category}
                                            </p>
                                        )}
                                    </div>

                                    {/* Optional document description. */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Description (Optional)
                                        </label>
                                        <textarea
                                            value={fileForm.data.description}
                                            onChange={(e) =>
                                                fileForm.setData(
                                                    "description",
                                                    e.target.value
                                                )
                                            }
                                            rows={3}
                                            placeholder="Add a short description..."
                                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#367c3c] focus:outline-none focus:ring-2 focus:ring-[#367c3c]/20 dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                        />
                                        {fileForm.errors.description && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {fileForm.errors.description}
                                            </p>
                                        )}
                                    </div>

                                    {/* Document file selection. */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                            Select File *
                                        </label>
                                        <input
                                            type="file"
                                            accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.txt,.rtf,.jpg,.jpeg,.png"
                                            onChange={(e) =>
                                                fileForm.setData(
                                                    "file",
                                                    e.target.files?.[0] ?? null
                                                )
                                            }
                                            className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 file:mr-3 file:rounded-md file:border-0 file:bg-[#E5F1E6] file:px-3 file:py-1 file:text-sm file:font-semibold file:text-[#367c3c] dark:border-gray-600 dark:bg-[#202720] dark:text-gray-300"
                                        />
                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            Accepted: PDF, Word, Excel,
                                            PowerPoint, text files, and images.
                                            Maximum size: 10 MB.
                                        </p>
                                        {fileForm.errors.file && (
                                            <p className="mt-1 text-xs text-red-600">
                                                {fileForm.errors.file}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Upload modal actions. */}
                                <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 p-5 sm:flex-row dark:border-gray-700">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setShowFileUploadModal(false);
                                            fileForm.reset();
                                            fileForm.clearErrors();
                                        }}
                                        disabled={fileForm.processing}
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={fileForm.processing}
                                        className="rounded-lg bg-[#367c3c] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2d6832] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {fileForm.processing
                                            ? "Uploading..."
                                            : "Upload Document"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Confirm permanent deletion of an employee document. */}
                {showFileDeleteModal && selectedFile && (
                    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-[#171b18]">
                            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                Delete Employee Document?
                            </h2>

                            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                                Are you sure you want to permanently delete this
                                document?
                            </p>

                            <div className="mt-4 rounded-lg bg-gray-50 p-3 dark:bg-[#202720]">
                                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                                    {selectedFile.document_name}
                                </p>
                                <p className="mt-1 break-all text-xs text-gray-500 dark:text-gray-400">
                                    {selectedFile.original_name}
                                </p>
                            </div>

                            <p className="mt-3 text-xs text-red-600 dark:text-red-400">
                                This action cannot be undone. The uploaded file
                                will also be permanently removed.
                            </p>

                            {/* Delete confirmation actions. */}
                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowFileDeleteModal(false);
                                        setSelectedFile(null);
                                    }}
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-[#263329]"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={deleteEmployeeFile}
                                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
                                >
                                    Delete Permanently
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {showPersonalModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-5xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                            {/* Modal Header */}
                            <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                                <div>
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                        Update Employee Information
                                    </h2>
                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        Employee ID: {employee.employee_id}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowPersonalModal(false)}
                                    className="text-xl text-gray-500 hover:text-gray-800 dark:hover:text-white"
                                >
                                    ×
                                </button>
                            </div>

                            <form onSubmit={submitPersonalInformation}>
                                <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
                                    {/* Personal Information */}
                                    <section>
                                        <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                            Personal Information
                                        </h3>

                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    First Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .first_name
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "first_name",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                                {personalForm.errors
                                                    .first_name && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .first_name
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Middle Name
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .middle_name
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "middle_name",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Last Name *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .last_name
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "last_name",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                                {personalForm.errors
                                                    .last_name && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .last_name
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Gender *
                                                </label>
                                                <select
                                                    value={
                                                        personalForm.data
                                                            .gender_id
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "gender_id",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                >
                                                    <option value="">
                                                        Select Gender
                                                    </option>
                                                    {personalOptions.genders.map(
                                                        (option) => (
                                                            <option
                                                                key={option.id}
                                                                value={
                                                                    option.id
                                                                }
                                                            >
                                                                {option.name}
                                                            </option>
                                                        )
                                                    )}
                                                </select>
                                                {personalForm.errors
                                                    .gender_id && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .gender_id
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Civil Status *
                                                </label>
                                                <select
                                                    value={
                                                        personalForm.data
                                                            .civil_status_id
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "civil_status_id",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                >
                                                    <option value="">
                                                        Select Civil Status
                                                    </option>
                                                    {personalOptions.civilStatuses.map(
                                                        (option) => (
                                                            <option
                                                                key={option.id}
                                                                value={
                                                                    option.id
                                                                }
                                                            >
                                                                {option.name}
                                                            </option>
                                                        )
                                                    )}
                                                </select>
                                                {personalForm.errors
                                                    .civil_status_id && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .civil_status_id
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Nationality *
                                                </label>
                                                <select
                                                    value={
                                                        personalForm.data
                                                            .nationality_id
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "nationality_id",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                >
                                                    <option value="">
                                                        Select Nationality
                                                    </option>
                                                    {personalOptions.nationalities.map(
                                                        (option) => (
                                                            <option
                                                                key={option.id}
                                                                value={
                                                                    option.id
                                                                }
                                                            >
                                                                {option.name}
                                                            </option>
                                                        )
                                                    )}
                                                </select>
                                                {personalForm.errors
                                                    .nationality_id && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .nationality_id
                                                        }
                                                    </p>
                                                )}
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="religion">
                                                    Religion
                                                </Label>
                                                <Input
                                                    id="religion"
                                                    value={
                                                        personalForm.data
                                                            .religion
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "religion",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Enter religion"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Date of Birth *
                                                </label>
                                                <input
                                                    type="date"
                                                    value={
                                                        personalForm.data
                                                            .date_of_birth
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "date_of_birth",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                                {personalForm.errors
                                                    .date_of_birth && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .date_of_birth
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Place of Birth *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .place_of_birth
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "place_of_birth",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Contact Information */}
                                    <section>
                                        <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                            Contact Information
                                        </h3>

                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Contact Number *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .contact_number
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "contact_number",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                                {personalForm.errors
                                                    .contact_number && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .contact_number
                                                        }
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Email Address
                                                </label>
                                                <input
                                                    type="email"
                                                    value={
                                                        personalForm.data.email
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "email",
                                                            e.target.value
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                                {personalForm.errors.email && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            personalForm.errors
                                                                .email
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </section>

                                    <section>
                                        <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                            Emergency Contact Information
                                        </h3>
                                        {/* Emergency Contact Information */}
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-sm text-muted-foreground">
                                                    Provide the contact details
                                                    of someone to reach in case
                                                    of emergency.
                                                </p>
                                            </div>

                                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                <div className="space-y-2">
                                                    <Label htmlFor="emergency_contact_name">
                                                        Contact Person
                                                    </Label>
                                                    <Input
                                                        id="emergency_contact_name"
                                                        value={
                                                            personalForm.data
                                                                .emergency_contact
                                                                .name
                                                        }
                                                        onChange={(e) =>
                                                            personalForm.setData(
                                                                "emergency_contact",
                                                                {
                                                                    ...personalForm
                                                                        .data
                                                                        .emergency_contact,
                                                                    name: e
                                                                        .target
                                                                        .value,
                                                                }
                                                            )
                                                        }
                                                        placeholder="Enter contact person's name"
                                                    />
                                                </div>

                                                <div className="space-y-2">
                                                    <Label htmlFor="emergency_contact_number">
                                                        Contact Number
                                                    </Label>
                                                    <Input
                                                        id="emergency_contact_number"
                                                        value={
                                                            personalForm.data
                                                                .emergency_contact
                                                                .contact_number
                                                        }
                                                        onChange={(e) =>
                                                            personalForm.setData(
                                                                "emergency_contact",
                                                                {
                                                                    ...personalForm
                                                                        .data
                                                                        .emergency_contact,
                                                                    contact_number:
                                                                        e.target
                                                                            .value,
                                                                }
                                                            )
                                                        }
                                                        placeholder="Enter contact number"
                                                    />
                                                </div>

                                                <div className="space-y-2">
                                                    <Label htmlFor="emergency_contact_relationship">
                                                        Relationship
                                                    </Label>
                                                    <Input
                                                        id="emergency_contact_relationship"
                                                        value={
                                                            personalForm.data
                                                                .emergency_contact
                                                                .relationship
                                                        }
                                                        onChange={(e) =>
                                                            personalForm.setData(
                                                                "emergency_contact",
                                                                {
                                                                    ...personalForm
                                                                        .data
                                                                        .emergency_contact,
                                                                    relationship:
                                                                        e.target
                                                                            .value,
                                                                }
                                                            )
                                                        }
                                                        placeholder="e.g. Spouse, Parent, Sibling"
                                                    />
                                                </div>

                                                <div className="space-y-2">
                                                    <Label htmlFor="emergency_contact_address">
                                                        Address
                                                    </Label>
                                                    <Input
                                                        id="emergency_contact_address"
                                                        value={
                                                            personalForm.data
                                                                .emergency_contact
                                                                .address
                                                        }
                                                        onChange={(e) =>
                                                            personalForm.setData(
                                                                "emergency_contact",
                                                                {
                                                                    ...personalForm
                                                                        .data
                                                                        .emergency_contact,
                                                                    address:
                                                                        e.target
                                                                            .value,
                                                                }
                                                            )
                                                        }
                                                        placeholder="Enter emergency contact address"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </section>

                                    {/* Current Address */}
                                    <section>
                                        <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                            Current Address
                                        </h3>

                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    House No. / Street *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .current_address
                                                            .address_line
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "current_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .current_address,
                                                                address_line:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Barangay *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .current_address
                                                            .barangay
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "current_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .current_address,
                                                                barangay:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    City / Municipality *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .current_address
                                                            .city_municipality
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "current_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .current_address,
                                                                city_municipality:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Province *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .current_address
                                                            .province
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "current_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .current_address,
                                                                province:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Postal Code
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .current_address
                                                            .postal_code
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "current_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .current_address,
                                                                postal_code:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Permanent Address */}
                                    <section>
                                        <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                            Permanent Address
                                        </h3>

                                        <label className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                                            <input
                                                type="checkbox"
                                                checked={sameAsCurrentAddress}
                                                onChange={(e) => {
                                                    const checked =
                                                        e.target.checked;
                                                    setSameAsCurrentAddress(
                                                        checked
                                                    );

                                                    if (checked) {
                                                        personalForm.setData(
                                                            "permanent_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .current_address,
                                                            }
                                                        );
                                                    }
                                                }}
                                                className="h-4 w-4 rounded border-gray-300 text-[#367c3c] focus:ring-[#367c3c]"
                                            />
                                            Same as Current Address
                                        </label>

                                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    House No. / Street *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .permanent_address
                                                            .address_line
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "permanent_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .permanent_address,
                                                                address_line:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Barangay *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .permanent_address
                                                            .barangay
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "permanent_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .permanent_address,
                                                                barangay:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    City / Municipality *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .permanent_address
                                                            .city_municipality
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "permanent_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .permanent_address,
                                                                city_municipality:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Province *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .permanent_address
                                                            .province
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "permanent_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .permanent_address,
                                                                province:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    Postal Code
                                                </label>
                                                <input
                                                    type="text"
                                                    value={
                                                        personalForm.data
                                                            .permanent_address
                                                            .postal_code
                                                    }
                                                    onChange={(e) =>
                                                        personalForm.setData(
                                                            "permanent_address",
                                                            {
                                                                ...personalForm
                                                                    .data
                                                                    .permanent_address,
                                                                postal_code:
                                                                    e.target
                                                                        .value,
                                                            }
                                                        )
                                                    }
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                            </div>
                                        </div>
                                    </section>

                                    {/* Profile Picture */}
                                    <section>
                                        <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                            Profile Picture
                                        </h3>

                                        <input
                                            type="file"
                                            accept="image/png,image/jpeg"
                                            onChange={(e) =>
                                                personalForm.setData(
                                                    "picture",
                                                    e.target.files?.[0] ?? null
                                                )
                                            }
                                            className="block w-full text-sm text-gray-600 dark:text-gray-300
                                            file:mr-4 file:cursor-pointer file:rounded-lg
                                            file:border-0 file:bg-[#367c3c]
                                            file:px-4 file:py-2.5
                                            file:text-sm file:font-semibold file:text-white
                                            hover:file:bg-[#2b6330]
                                            file:transition-colors"
                                        />

                                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                            JPG or PNG only. Maximum file size:
                                            2 MB.
                                        </p>

                                        {personalForm.errors.picture && (
                                            <p className="mt-1 text-xs text-red-500">
                                                {personalForm.errors.picture}
                                            </p>
                                        )}
                                    </section>
                                </div>

                                {/* Footer */}
                                <div className="flex justify-end gap-3 border-t border-gray-200 p-5 dark:border-gray-700">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPersonalModal(false)
                                        }
                                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={personalForm.processing}
                                        className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2d6832] disabled:opacity-50"
                                    >
                                        {personalForm.processing
                                            ? "Saving..."
                                            : "Save Changes"}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Personal Information Confirmation Modal */}
                {showPersonalConfirmation && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-900">
                            {/* Header */}
                            <div className="border-b border-gray-200 p-5 dark:border-gray-700">
                                <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                    Confirm Employee Information Update
                                </h2>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Please review the changes before saving.
                                </p>
                            </div>

                            {/* Changes Table */}
                            <div className="max-h-[60vh] overflow-y-auto p-5">
                                {getChangedFields().length > 0 ? (
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="border-b border-gray-200 text-left dark:border-gray-700">
                                                    <th className="px-3 py-3 font-semibold">
                                                        Field
                                                    </th>
                                                    <th className="px-3 py-3 font-semibold">
                                                        Previous Value
                                                    </th>
                                                    <th className="px-3 py-3 text-center">
                                                        {" "}
                                                    </th>
                                                    <th className="px-3 py-3 font-semibold">
                                                        New Value
                                                    </th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {getChangedFields().map(
                                                    (change) => (
                                                        <tr
                                                            key={change.field}
                                                            className="border-b border-gray-100 dark:border-gray-800"
                                                        >
                                                            <td className="px-3 py-3 font-medium text-gray-700 dark:text-gray-300">
                                                                {change.label}
                                                            </td>

                                                            <td className="px-3 py-3 text-gray-500 dark:text-gray-400">
                                                                {
                                                                    change.previous
                                                                }
                                                            </td>

                                                            <td className="px-3 py-3 text-center">
                                                                <span className="font-bold text-[#367c3c]">
                                                                    →
                                                                </span>
                                                            </td>

                                                            <td className="px-3 py-3">
                                                                <span className="inline-block rounded-md bg-[#E5F1E6] px-3 py-1.5 font-semibold text-[#367c3c] dark:bg-[#20382A] dark:text-[#A8D5AE]">
                                                                    {
                                                                        change.updated
                                                                    }
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    )
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                ) : (
                                    <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
                                        No changes detected.
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 p-5 sm:flex-row dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPersonalConfirmation(false)
                                    }
                                    className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={confirmPersonalInformationUpdate}
                                    disabled={
                                        getChangedFields().length === 0 ||
                                        personalForm.processing
                                    }
                                    className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2b6330] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {personalForm.processing
                                        ? "Saving..."
                                        : "Confirm & Save"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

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
                                        Employee ID: {employee.employee_id}
                                    </p>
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
            {/* Employment Details Confirmation Modal */}
            {showEmploymentConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-900">
                        {/* Header */}
                        <div className="border-b border-gray-200 p-5 dark:border-gray-700">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                Confirm Employment Details Update
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Please review the changes before saving.
                            </p>
                        </div>

                        {/* Changes Table */}
                        <div className="max-h-[60vh] overflow-y-auto p-5">
                            {getChangedEmploymentFields().length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-200 text-left dark:border-gray-700">
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    Field
                                                </th>
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    Previous Value
                                                </th>
                                                <th className="px-2 py-3"></th>
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    New Value
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {getChangedEmploymentFields().map(
                                                (change, index) => (
                                                    <tr
                                                        key={index}
                                                        className="border-b border-gray-100 dark:border-gray-800"
                                                    >
                                                        <td className="px-3 py-3 font-medium text-gray-900 dark:text-white">
                                                            {change.label}
                                                        </td>
                                                        <td className="px-3 py-3 text-gray-500 dark:text-gray-400">
                                                            {change.previous}
                                                        </td>

                                                        <td className="px-2 py-3 text-center">
                                                            <span className="font-bold text-[#367c3c]">
                                                                →
                                                            </span>
                                                        </td>

                                                        <td className="px-3 py-3 font-medium text-[#367c3c]">
                                                            {change.updated}
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                    No changes detected.
                                </p>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 p-5 sm:flex-row dark:border-gray-700">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowEmploymentConfirmation(false)
                                }
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={confirmEmploymentDetailsUpdate}
                                disabled={
                                    getChangedEmploymentFields().length === 0 ||
                                    processing
                                }
                                className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2b6330] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {processing ? "Saving..." : "Confirm & Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Government Benefits Add/Update Modal */}
            {showGovernmentModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        {/* Government Benefits Modal Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {employee.government_ids
                                        ? "Update Government Benefits Details"
                                        : "Add Government Benefits Details"}
                                </h2>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Employee ID: {employee.employee_id}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowGovernmentModal(false)}
                                className="text-xl text-gray-500 hover:text-gray-800 dark:hover:text-white"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={submitGovernmentBenefits}>
                            <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
                                {/* Government Identification Fields */}
                                <section>
                                    <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                        Government Identification Numbers
                                    </h3>

                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        {/* SSS Number */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                SSS Number
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    governmentForm.data
                                                        .sss_number
                                                }
                                                onChange={(e) =>
                                                    governmentForm.setData(
                                                        "sss_number",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter SSS Number"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {governmentForm.errors
                                                .sss_number && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        governmentForm.errors
                                                            .sss_number
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        {/* PhilHealth Number */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                PhilHealth Number
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    governmentForm.data
                                                        .philhealth_number
                                                }
                                                onChange={(e) =>
                                                    governmentForm.setData(
                                                        "philhealth_number",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter PhilHealth Number"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {governmentForm.errors
                                                .philhealth_number && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        governmentForm.errors
                                                            .philhealth_number
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        {/* Pag-IBIG Number */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Pag-IBIG Number
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    governmentForm.data
                                                        .pagibig_number
                                                }
                                                onChange={(e) =>
                                                    governmentForm.setData(
                                                        "pagibig_number",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter Pag-IBIG Number"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {governmentForm.errors
                                                .pagibig_number && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        governmentForm.errors
                                                            .pagibig_number
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        {/* TIN */}
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                TIN
                                            </label>
                                            <input
                                                type="text"
                                                value={governmentForm.data.tin}
                                                onChange={(e) =>
                                                    governmentForm.setData(
                                                        "tin",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter TIN"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {governmentForm.errors.tin && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {governmentForm.errors.tin}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    All fields are optional. Leave blank any
                                    government identification number that is not
                                    yet available.
                                </p>
                            </div>

                            {/* Government Benefits Modal Actions */}
                            <div className="flex justify-end gap-3 border-t border-gray-200 p-5 dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowGovernmentModal(false)
                                    }
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={governmentForm.processing}
                                    className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2d6832] disabled:opacity-50"
                                >
                                    {governmentForm.processing
                                        ? "Saving..."
                                        : employee.government_ids
                                        ? "Review Changes"
                                        : "Save Details"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Compensation and Payroll Add/Update Modal */}
            {showCompensationModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-[#171b18]">
                        {/* Compensation Modal Header */}
                        <div className="flex items-center justify-between border-b border-gray-200 p-5 dark:border-gray-700">
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {latestCompensation || primaryBankAccount
                                        ? "Update Compensation & Payroll Details"
                                        : "Add Compensation & Payroll Details"}
                                </h2>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Employee ID: {employee.employee_id}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowCompensationModal(false)}
                                className="text-xl text-gray-500 hover:text-gray-800 dark:hover:text-white"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={submitCompensation}>
                            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-6">
                                {/* Salary Information Fields */}
                                <section>
                                    <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                        Salary Information
                                    </h3>

                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Salary Type
                                            </label>
                                            <select
                                                value={
                                                    compensationForm.data
                                                        .salary_type_id
                                                }
                                                onChange={(e) =>
                                                    compensationForm.setData(
                                                        "salary_type_id",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Salary Type
                                                </option>
                                                {compensationOptions.salaryTypes.map(
                                                    (type) => (
                                                        <option
                                                            key={type.id}
                                                            value={type.id}
                                                        >
                                                            {type.name}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                            {compensationForm.errors
                                                .salary_type_id && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        compensationForm.errors
                                                            .salary_type_id
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Basic Salary
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={
                                                    compensationForm.data
                                                        .basic_salary
                                                }
                                                onChange={(e) =>
                                                    compensationForm.setData(
                                                        "basic_salary",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter Basic Salary"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {compensationForm.errors
                                                .basic_salary && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        compensationForm.errors
                                                            .basic_salary
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Tax Status
                                            </label>
                                            <select
                                                value={
                                                    compensationForm.data
                                                        .tax_status_id
                                                }
                                                onChange={(e) =>
                                                    compensationForm.setData(
                                                        "tax_status_id",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="">
                                                    Select Tax Status
                                                </option>
                                                {compensationOptions.taxStatuses.map(
                                                    (status) => (
                                                        <option
                                                            key={status.id}
                                                            value={status.id}
                                                        >
                                                            {status.name}
                                                        </option>
                                                    )
                                                )}
                                            </select>
                                            {compensationForm.errors
                                                .tax_status_id && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        compensationForm.errors
                                                            .tax_status_id
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                {/* Fixed Allowance Fields */}
                                <section>
                                    <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                        Allowances
                                    </h3>

                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        {(
                                            [
                                                [
                                                    "rice_allowance",
                                                    "Rice Allowance",
                                                ],
                                                [
                                                    "transpo_allowance",
                                                    "Transportation Allowance",
                                                ],
                                                [
                                                    "meal_allowance",
                                                    "Meal Allowance",
                                                ],
                                                [
                                                    "de_minimis_allowance",
                                                    "De minimis Allowance",
                                                ],
                                            ] as const
                                        ).map(([field, label]) => (
                                            <div key={field}>
                                                <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                    {label}
                                                </label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    value={
                                                        compensationForm.data[
                                                            field
                                                        ]
                                                    }
                                                    onChange={(e) =>
                                                        compensationForm.setData(
                                                            field,
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder={`Enter ${label}`}
                                                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                                />
                                                {compensationForm.errors[
                                                    field
                                                ] && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        {
                                                            compensationForm
                                                                .errors[field]
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </section>

                                {/* Bank Account Fields */}
                                <section>
                                    <h3 className="mb-4 border-b border-gray-200 pb-2 font-semibold text-[#367c3c] dark:border-gray-700">
                                        Bank Account Details
                                    </h3>

                                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Bank Name
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    compensationForm.data
                                                        .bank_name
                                                }
                                                onChange={(e) =>
                                                    compensationForm.setData(
                                                        "bank_name",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter Bank Name"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {compensationForm.errors
                                                .bank_name && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        compensationForm.errors
                                                            .bank_name
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Bank Account Number
                                            </label>
                                            <input
                                                type="text"
                                                value={
                                                    compensationForm.data
                                                        .bank_account_number
                                                }
                                                onChange={(e) =>
                                                    compensationForm.setData(
                                                        "bank_account_number",
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Enter Bank Account Number"
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            />
                                            {compensationForm.errors
                                                .bank_account_number && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        compensationForm.errors
                                                            .bank_account_number
                                                    }
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
                                                Bank Account Status
                                            </label>
                                            <select
                                                value={
                                                    compensationForm.data
                                                        .bank_account_status
                                                }
                                                onChange={(e) =>
                                                    compensationForm.setData(
                                                        "bank_account_status",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm dark:border-gray-600 dark:bg-[#202720] dark:text-white"
                                            >
                                                <option value="active">
                                                    Active
                                                </option>
                                                <option value="inactive">
                                                    Inactive
                                                </option>
                                            </select>
                                            {compensationForm.errors
                                                .bank_account_status && (
                                                <p className="mt-1 text-xs text-red-500">
                                                    {
                                                        compensationForm.errors
                                                            .bank_account_status
                                                    }
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </section>

                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    All fields are optional. Enter only the
                                    information available for this employee.
                                </p>
                            </div>

                            {/* Compensation Modal Actions */}
                            <div className="flex justify-end gap-3 border-t border-gray-200 p-5 dark:border-gray-700">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowCompensationModal(false)
                                    }
                                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={compensationForm.processing}
                                    className="rounded-lg bg-[#367c3c] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2d6832] disabled:opacity-50"
                                >
                                    {compensationForm.processing
                                        ? "Saving..."
                                        : latestCompensation ||
                                          primaryBankAccount
                                        ? "Review Changes"
                                        : "Save Details"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Compensation and Payroll Confirmation Preview Modal */}
            {showCompensationConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-900">
                        {/* Compensation Confirmation Header */}
                        <div className="border-b border-gray-200 p-5 dark:border-gray-700">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                Confirm Compensation & Payroll Update
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Please review the changes before saving.
                            </p>
                        </div>

                        {/* Compensation Changes Table */}
                        <div className="max-h-[60vh] overflow-y-auto p-5">
                            {getChangedCompensationFields().length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-200 text-left dark:border-gray-700">
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    Field
                                                </th>
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    Previous Value
                                                </th>
                                                <th className="px-2 py-3"></th>
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    New Value
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {getChangedCompensationFields().map(
                                                (change, index) => (
                                                    <tr
                                                        key={index}
                                                        className="border-b border-gray-100 dark:border-gray-800"
                                                    >
                                                        <td className="px-3 py-3 font-medium text-gray-900 dark:text-white">
                                                            {change.label}
                                                        </td>

                                                        <td className="px-3 py-3 text-gray-500 dark:text-gray-400">
                                                            {change.previous}
                                                        </td>

                                                        <td className="px-2 py-3 text-center">
                                                            <span className="font-bold text-[#367c3c]">
                                                                →
                                                            </span>
                                                        </td>

                                                        <td className="px-3 py-3 font-medium text-[#367c3c]">
                                                            {change.updated}
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                    No changes detected.
                                </p>
                            )}
                        </div>

                        {/* Compensation Confirmation Actions */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 p-5 sm:flex-row">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowCompensationConfirmation(false)
                                }
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={confirmCompensationUpdate}
                                disabled={
                                    getChangedCompensationFields().length ===
                                        0 || compensationForm.processing
                                }
                                className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2b6330] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {compensationForm.processing
                                    ? "Saving..."
                                    : "Confirm & Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Government Benefits Confirmation Preview Modal */}
            {showGovernmentConfirmation && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-900">
                        {/* Government Benefits Confirmation Header */}
                        <div className="border-b border-gray-200 p-5 dark:border-gray-700">
                            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                                Confirm Government Benefits Update
                            </h2>
                            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                Please review the changes before saving.
                            </p>
                        </div>

                        {/* Government Benefits Changes Table */}
                        <div className="max-h-[60vh] overflow-y-auto p-5">
                            {getChangedGovernmentFields().length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-200 text-left dark:border-gray-700">
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    Field
                                                </th>
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    Previous Value
                                                </th>
                                                <th className="px-2 py-3"></th>
                                                <th className="px-3 py-3 font-semibold text-gray-700 dark:text-gray-300">
                                                    New Value
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {getChangedGovernmentFields().map(
                                                (change, index) => (
                                                    <tr
                                                        key={index}
                                                        className="border-b border-gray-100 dark:border-gray-800"
                                                    >
                                                        <td className="px-3 py-3 font-medium text-gray-900 dark:text-white">
                                                            {change.label}
                                                        </td>

                                                        <td className="px-3 py-3 text-gray-500 dark:text-gray-400">
                                                            {change.previous}
                                                        </td>

                                                        <td className="px-2 py-3 text-center">
                                                            <span className="font-bold text-[#367c3c]">
                                                                →
                                                            </span>
                                                        </td>

                                                        <td className="px-3 py-3 font-medium text-[#367c3c]">
                                                            {change.updated}
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <p className="py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                    No changes detected.
                                </p>
                            )}
                        </div>

                        {/* Government Benefits Confirmation Actions */}
                        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-200 p-5 sm:flex-row dark:border-gray-700">
                            <button
                                type="button"
                                onClick={() =>
                                    setShowGovernmentConfirmation(false)
                                }
                                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={confirmGovernmentBenefitsUpdate}
                                disabled={
                                    getChangedGovernmentFields().length === 0 ||
                                    governmentForm.processing
                                }
                                className="rounded-lg bg-[#367c3c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2b6330] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {governmentForm.processing
                                    ? "Saving..."
                                    : "Confirm & Save"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
