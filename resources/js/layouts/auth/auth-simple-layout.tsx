
import { Link } from '@inertiajs/react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSimpleLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="flex min-h-svh flex-col items-center justify-center bg-background px-4 py-8 sm:px-6 md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-6 sm:gap-8">

                    {/* Hospital Logo and Page Heading */}
                    <div className="flex flex-col items-center gap-4">
                        <Link
                            href={home()}
                            className="flex flex-col items-center gap-2 font-medium"
                        >
                            <div className="flex size-24 items-center justify-center sm:size-28 md:size-30">
                                <AppLogoIcon className="size-full object-contain" />
                            </div>

                            <span className="sr-only">{title}</span>
                        </Link>

                        <div className="w-full space-y-2 text-center">
                            <h1 className="text-xl font-semibold sm:text-2xl">
                                {title}
                            </h1>

                            <p className="text-sm text-muted-foreground">
                                {description}
                            </p>
                        </div>
                    </div>

                    {/* Authentication Form */}
                    <div className="w-full">
                        {children}
                    </div>

                </div>
            </div>
        </div>
    );
}
