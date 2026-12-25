import { Head, Link, usePage } from "@inertiajs/react";
import { dashboard, login } from "@/routes";
import {
    ArrowRight,
    ShieldCheck,
    Users,
    CalendarDays,
    FileText,
    HeartPulse,
} from "lucide-react";

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="DIDH HRMS - Human Resource Management System" />

            <div className="min-h-screen bg-white text-gray-900 dark:bg-[#0b0d0b] dark:text-white">
                {/* Navigation */}
                <header className="border-b border-gray-200 bg-white dark:border-[#343934] dark:bg-[#191c19]">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-100 dark:bg-lime-900/30">
                                <img
                                    src="/images/didhlogo.png"
                                    alt="DIDH Official Hospital Logo"
                                    className="h-12 w-12 rounded-full object-contain"
                                />
                            </div>

                            <div>
                                <h1 className="text-lg font-bold">DIDH HRMS</h1>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                    Human Resource Management System
                                </p>
                            </div>
                        </div>

                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900 dark:bg-lime-700 dark:hover:bg-lime-600"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <Link
                                href={login()}
                                className="rounded-lg bg-green-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-900 dark:bg-lime-700 dark:hover:bg-lime-600"
                            >
                                Log In
                            </Link>
                        )}
                    </div>
                </header>

                {/* Hero Section */}
                <main className="mx-auto max-w-7xl px-6 py-12 lg:py-20">
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        {/* Hero Text */}
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-medium text-green-800 dark:border-green-900 dark:bg-green-900/20 dark:text-lime-300">
                                <ShieldCheck className="h-4 w-4" />
                                Hospital Human Resource Management
                            </div>

                            <h2 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl dark:text-white">
                                Managing People.
                                <span className="block text-green-800 dark:text-lime-400">
                                    Supporting Better Healthcare.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 dark:text-gray-400">
                                Welcome to the DIDH Human Resource Management
                                System. A centralized platform designed to
                                support hospital workforce management, employee
                                records, leave applications, and important HR
                                services.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-4">
                                {auth.user ? (
                                    <Link
                                        href={dashboard()}
                                        className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900 dark:bg-lime-700 dark:hover:bg-lime-600"
                                    >
                                        Go to Dashboard
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                ) : (
                                    <Link
                                        href={login()}
                                        className="inline-flex items-center gap-2 rounded-lg bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900 dark:bg-lime-700 dark:hover:bg-lime-600"
                                    >
                                        Access HRMS
                                        <ArrowRight className="h-4 w-4" />
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Hospital HR Image */}
                        <div className="relative">
                            <div className="absolute -inset-3 rounded-3xl bg-green-100 dark:bg-green-900/20" />

                            <img
                                src="/images/hospital-hr-team.png"
                                alt="Hospital administrative team collaborating in a modern hospital"
                                className="relative h-[320px] w-full rounded-2xl object-cover shadow-xl sm:h-[420px]"
                            />
                        </div>
                    </div>

                    {/* Features Section */}
                    <section className="mt-20">
                        <div className="mb-8 text-center">
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                HR Services and Features
                            </h3>

                            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                Supporting efficient and organized hospital
                                workforce management.
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                                <Users className="mb-4 h-7 w-7 text-green-700 dark:text-lime-400" />
                                <h4 className="font-semibold">
                                    Employee Records
                                </h4>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Centralized employee information and
                                    records.
                                </p>
                            </div>

                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                                <CalendarDays className="mb-4 h-7 w-7 text-green-700 dark:text-lime-400" />
                                <h4 className="font-semibold">
                                    Leave Management
                                </h4>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Submit and monitor employee leave
                                    applications.
                                </p>
                            </div>

                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                                <FileText className="mb-4 h-7 w-7 text-green-700 dark:text-lime-400" />
                                <h4 className="font-semibold">HR Documents</h4>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Access important HR documents and forms.
                                </p>
                            </div>

                            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-[#3b403b] dark:bg-[#191c19]">
                                <ShieldCheck className="mb-4 h-7 w-7 text-green-700 dark:text-lime-400" />
                                <h4 className="font-semibold">Secure Access</h4>
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    Role-based access for authorized users.
                                </p>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-gray-200 bg-gray-50 dark:border-[#343934] dark:bg-[#191c19]">
                    <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-6 py-6 text-center text-sm text-gray-500 dark:text-gray-400 sm:flex-row sm:justify-between">
                        <p>
                            © {new Date().getFullYear()} DIDH HRMS. All rights
                            reserved.
                        </p>

                        <p>
                            System Developed by{" "}
                            <span className="font-semibold text-green-800 dark:text-lime-400">
                                James Tuling
                            </span>
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}
