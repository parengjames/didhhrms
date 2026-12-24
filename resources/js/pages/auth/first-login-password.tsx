import { Form, Head } from "@inertiajs/react";
import { useRef } from "react";
import InputError from "@/components/input-error";
import PasswordInput from "@/components/password-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export default function FirstLoginPassword() {
    const passwordInput = useRef<HTMLInputElement>(null);

    return (
        <>
            <Head title="Change Temporary Password" />
            {/* Keep the password form compact instead of stretching to full screen height. */}
            <div className="flex w-full justify-center px-4 py-10">
                {/* Compact password form card. */}
                <div className="w-full max-w-md space-y-6 rounded-2xl border border-gray-200 bg-white p-7 shadow-lg dark:border-gray-700 dark:bg-[#202720]">
                    {/* Explain why the password must be changed. */}
                    <div className="space-y-2 text-center">
                        <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                            Change Your Password
                        </h1>

                        <p className="text-sm text-gray-600 dark:text-gray-300">
                            Your account was created using a temporary password.
                            Please create a new password to continue to the
                            HRMS.
                        </p>
                    </div>

                    {/* Submit the new password and confirmation. */}
                    <Form
                        action="/first-login/change-password"
                        method="post"
                        options={{
                            preserveScroll: true,
                        }}
                        resetOnError={["password", "password_confirmation"]}
                        onError={(errors) => {
                            if (errors.password) {
                                passwordInput.current?.focus();
                            }
                        }}
                        className="space-y-5"
                    >
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-2">
                                    <Label htmlFor="password">
                                        New Password
                                    </Label>

                                    <PasswordInput
                                        id="password"
                                        ref={passwordInput}
                                        name="password"
                                        autoComplete="new-password"
                                        placeholder="Enter new password"
                                    />

                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="password_confirmation">
                                        Confirm New Password
                                    </Label>

                                    <PasswordInput
                                        id="password_confirmation"
                                        name="password_confirmation"
                                        autoComplete="new-password"
                                        placeholder="Confirm new password"
                                    />

                                    <InputError
                                        message={errors.password_confirmation}
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full"
                                >
                                    {processing
                                        ? "Updating Password..."
                                        : "Save New Password"}
                                </Button>
                            </>
                        )}
                    </Form>
                </div>
            </div>
        </>
    );
}
