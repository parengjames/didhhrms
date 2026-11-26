
import { usePage } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';

export default function AppLogo() {
    const { name } = usePage().props;

    return (
        <>
            <div className="flex size-15 shrink-0 items-center justify-center">
                <AppLogoIcon className="size-15 object-contain" />
            </div>

            <div className="ml-2 grid flex-1 text-left text-sm">
                <span className="truncate font-semibold leading-tight">
                    {name}
                </span>
            </div>
        </>
    );
}
