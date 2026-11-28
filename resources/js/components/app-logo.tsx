
import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <div className="flex size-12 shrink-0 items-center justify-center group-data-[collapsible=icon]:size-8">
                <AppLogoIcon className="size-12 object-contain group-data-[collapsible=icon]:size-8" />
            </div>

            <div className="ml-2 grid flex-1 text-left text-sm group-data-[collapsible=icon]:hidden">
                <span className="truncate leading-tight font-semibold">
                    DiDH HRMS
                </span>
            </div>
        </>
    );
}
