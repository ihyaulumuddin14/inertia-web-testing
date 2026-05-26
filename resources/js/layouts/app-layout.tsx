import { Form, Link, usePage } from '@inertiajs/react';
import { logout } from '@/routes';

export default function AppLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props;
    const initials = auth?.user?.name
        ? auth.user.name
              .split(' ')
              .map((part: string) => part.charAt(0))
              .join('')
              .slice(0, 2)
              .toUpperCase()
        : '';

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="border-b border-border">
                <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-3 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="text-sm font-semibold">
                            Simple Social
                        </Link>
                        <Link
                            href="/posts"
                            className="rounded-md px-2 py-1 text-sm text-muted-foreground hover:text-foreground"
                        >
                            Posts
                        </Link>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        {auth?.user && (
                            <Link
                                href="/dashboard"
                                className="flex items-center gap-2 rounded-full border border-border px-2.5 py-1 text-xs font-semibold text-foreground hover:bg-muted"
                            >
                                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-[11px]">
                                    {initials}
                                </span>
                                <span className="hidden sm:inline">
                                    Dashboard
                                </span>
                            </Link>
                        )}
                        {auth?.user && (
                            <Form {...logout.form()}>
                                <button
                                    type="submit"
                                    className="rounded-md border border-border px-3 py-1 text-sm text-foreground hover:bg-muted"
                                >
                                    Log out
                                </button>
                            </Form>
                        )}
                        {!auth?.user && (
                            <Link
                                href="/login"
                                className="rounded-md border border-border px-3 py-1 text-sm text-foreground hover:bg-muted"
                            >
                                Log in
                            </Link>
                        )}
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-4xl px-6 py-10">{children}</main>
        </div>
    );
}
