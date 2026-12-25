import { Link } from "@inertiajs/react";
import {
    BookOpen,
    BriefcaseBusiness,
    Building2,
    CalendarCheck,
    ClipboardCheck,
    Clock,
    File,
    FolderGit2,
    Layers,
    LayoutGrid,
    Network,
    Settings,
    UserCheck,
    UserCog,
    Users,
    BarChart3,
    Megaphone,
} from "lucide-react";

import AppLogo from "@/components/app-logo";
import { NavFooter } from "@/components/nav-footer";
import { NavMain } from "@/components/nav-main";
import { NavUser } from "@/components/nav-user";

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar";

import { dashboard } from "@/routes";
import type { NavItem } from "@/types";

const mainNavItems: NavItem[] = [
    {
        title: "Dashboard",
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: "Employees",
        href: "/employees",
        icon: Users,
    },
    {
        title: "Leave Management",
        href: "/leaves",
        icon: CalendarCheck,
    },
    {
        title: "Announcement",
        href: "/announcements",
        icon: Megaphone,
    },
    {
        title: "Document Management",
        href: "/hr-documents",
        icon: File,
    },
    {
        title: "User Management",
        href: "/user-management",
        icon: UserCog,
    },
    {
        title: "Reports",
        href: "/hr-reports",
        icon: BarChart3,
    },
    {
        title: "Configurations",
        href: "/configurations",
        icon: Settings,
        children: [
            {
                title: "Departments",
                href: "/configurations/departments",
                icon: Building2,
            },
            {
                title: "Divisions",
                href: "/configurations/divisions",
                icon: Network,
            },
            {
                title: "Positions / Job Titles",
                href: "/configurations/positions",
                icon: BriefcaseBusiness,
            },
            {
                title: "Job Levels / Ranks",
                href: "/configurations/job-levels",
                icon: Layers,
            },
            {
                title: "Shift Schedules",
                href: "/configurations/shift-schedules",
                icon: Clock,
            },
            {
                title: "Employment Statuses",
                href: "/configurations/employment-statuses",
                icon: ClipboardCheck,
            },
            {
                title: "Employee Statuses",
                href: "/configurations/employee-statuses",
                icon: UserCheck,
            },
            {
                title: "Tax Statuses",
                href: "/configurations/tax-statuses",
                icon: ClipboardCheck,
            },
            {
                title: "Salary Types",
                href: "/configurations/salary-types",
                icon: ClipboardCheck,
            },
        ],
    },
];

const footerNavItems: NavItem[] = [
    // {
    //     title: 'Repository',
    //     href: 'https://github.com/laravel/react-starter-kit',
    //     icon: FolderGit2,
    // },
    // {
    //     title: 'Documentation',
    //     href: 'https://laravel.com/docs/starter-kits#react',
    //     icon: BookOpen,
    // },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
