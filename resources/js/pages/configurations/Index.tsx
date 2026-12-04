
import { Head, Link } from "@inertiajs/react";
import {
    Building2,
    Network,
    BriefcaseBusiness,
    Layers,
    Clock,
    ClipboardCheck,
    UserCheck,
    ChevronRight,
} from "lucide-react";

const configurationItems = [
    {
        title: "Departments",
        description: "Manage hospital departments.",
        href: "/configurations/departments",
        icon: Building2,
    },
    {
        title: "Divisions",
        description: "Manage divisions under each department.",
        href: "/configurations/divisions",
        icon: Network,
    },
    {
        title: "Positions / Job Titles",
        description: "Manage employee positions and job titles.",
        href: "/configurations/positions",
        icon: BriefcaseBusiness,
    },
    {
        title: "Job Levels / Ranks",
        description: "Manage job levels and organizational ranks.",
        href: "/configurations/job-levels",
        icon: Layers,
    },
    {
        title: "Shift Schedules",
        description: "Manage employee work schedules.",
        href: "/configurations/shift-schedules",
        icon: Clock,
    },
    {
        title: "Employment Statuses",
        description: "Manage employment classifications.",
        href: "/configurations/employment-statuses",
        icon: ClipboardCheck,
    },
    {
        title: "Employee Statuses",
        description: "Manage employee record statuses.",
        href: "/configurations/employee-statuses",
        icon: UserCheck,
    },
    {
        title: "Tax Statuses",
        description: "Manage employee tax classifications.",
        href: "/configurations/tax-statuses",
        icon: ClipboardCheck,
    }
];

export default function ConfigurationsIndex() {
    return (
        <>
            <Head title="Configurations" />

            <div className="space-y-6 p-4 md:p-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Configurations
                    </h1>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Manage the reference data and settings used throughout
                        the HR Management System.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {configurationItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group flex items-start gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition hover:border-[#A8CBAA] hover:shadow-md dark:border-gray-700 dark:bg-[#171b18] dark:hover:border-[#477B53]"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#E5F1E6] text-[#367c3c] dark:bg-[#20382A] dark:text-green-400">
                                    <Icon size={24} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h2 className="font-semibold text-gray-900 group-hover:text-[#367c3c] dark:text-white dark:group-hover:text-green-400">
                                        {item.title}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                        {item.description}
                                    </p>
                                </div>

                                <ChevronRight
                                    size={18}
                                    className="mt-1 shrink-0 text-gray-400 transition group-hover:translate-x-1 group-hover:text-[#367c3c]"
                                />
                            </Link>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
