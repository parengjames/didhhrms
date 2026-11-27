import { Head, Link } from '@inertiajs/react';
import { Clock, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
//import { logout } from "@/routes/logout";

export default function AccountPending() {
    return (
        <>
            <Head title="Account Pending Approval" />

            <div className="flex flex-col items-center gap-6 text-center">
                <div className="flex size-20 items-center justify-center rounded-full bg-accent text-primary">
                    <Clock className="size-10" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold">
                        Account Pending Approval
                    </h1>

                    <p className="text-sm text-muted-foreground">
                        Your employee account has been successfully registered.
                        However, it is currently waiting for approval from the
                        HR Administrator.
                    </p>
                </div>

                <div className="w-full rounded-lg border bg-muted/50 p-4">
                    <p className="text-sm font-medium">What happens next?</p>

                    <p className="mt-2 text-sm text-muted-foreground">
                        The HR Administrator will review your registration. You
                        will be able to access the HRMS once your account has
                        been approved.
                    </p>
                </div>

                <Button asChild variant="outline" className="w-full">
                    <Link href="/logout" method="post">
                        <LogOut className="mr-2 size-4" />
                        Log Out
                    </Link>
                </Button>
            </div>
        </>
    );
}
