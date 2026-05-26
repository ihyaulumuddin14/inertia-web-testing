import { Form, Link, usePage } from '@inertiajs/react';
import { logout } from '@/routes';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props;

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="border-b border-border">
                <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
                    <Link href="/" className="text-sm font-semibold">
                        Simple Social
                    </Link>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        {auth?.user && <span>{auth.user.name}</span>}
                        <Form {...logout.form()}>
                            <button
                                type="submit"
                                className="rounded-md border border-border px-3 py-1 text-sm text-foreground hover:bg-muted"
                            >
                                Log out
                            </button>
                        </Form>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-4xl px-6 py-10">{children}</main>
        </div>
    );
}
