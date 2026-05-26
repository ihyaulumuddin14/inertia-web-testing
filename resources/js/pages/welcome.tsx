import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-screen items-center justify-center bg-background px-6 py-12 text-foreground">
                <div className="w-full max-w-md space-y-6 text-center">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-semibold">
                            Simple Social
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Minimal starter for a CRUD-focused assignment.
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-3">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                            >
                                Go to dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href={register()}
                                    className="rounded-md border border-border px-4 py-2 text-sm font-medium hover:bg-muted"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}
