import { Form, Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { logout } from '@/routes';

type Post = {
    id: number;
    title: string;
    content: string;
    created_at: string;
    user: {
        id: number;
        name: string;
    };
};

type Props = {
    posts: Post[];
    auth: {
        user: {
            id: number;
            name: string;
        } | null;
    };
};

type FormData = {
    title: string;
    content: string;
};

export default function Dashboard({ posts, auth }: Props) {
    const { data, setData, post, processing, errors, reset } =
        useForm<FormData>({
            title: '',
            content: '',
        });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        post('/posts', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    };

    const formatDate = (value: string) => {
        const date = new Date(value);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        }).format(date);
    };

    const previewContent = (content: string) => {
        if (content.length <= 180) {
            return content;
        }

        return `${content.slice(0, 180)}...`;
    };

    return (
        <>
            <Head title="Dashboard" />
            <div className="space-y-8">
                <section className="space-y-4 rounded-xl border border-border bg-background p-6 shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-semibold">
                                Dashboard
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Share a quick update with your classmates.
                            </p>
                        </div>

                        {auth?.user && (
                            <Form {...logout.form()}>
                                <Button variant={"destructive"} type="submit">Log out</Button>
                            </Form>
                        )}
                    </div>

                    <form onSubmit={submit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="title">Title</Label>
                            <Input
                                id="title"
                                name="title"
                                value={data.title}
                                onChange={(event) =>
                                    setData('title', event.target.value)
                                }
                            />
                            <InputError message={errors.title} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="content">Content</Label>
                            <textarea
                                id="content"
                                name="content"
                                rows={4}
                                value={data.content}
                                onChange={(event) =>
                                    setData('content', event.target.value)
                                }
                                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                            />
                            <InputError message={errors.content} />
                        </div>

                        <Button type="submit" disabled={processing}>
                            {processing ? 'Posting...' : 'Post'}
                        </Button>
                    </form>
                </section>

                <section className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold">Latest posts</h2>
                        <span className="text-xs text-muted-foreground">
                            {posts.length} total
                        </span>
                    </div>

                    {posts.length === 0 ? (
                        <p className="rounded-lg border border-dashed border-border p-6 text-sm text-muted-foreground">
                            No posts yet. Be the first to share something.
                        </p>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2">
                            {posts.map((postItem) => (
                                <article
                                    key={postItem.id}
                                    className="flex h-full flex-col justify-between rounded-xl border border-border bg-background p-5 shadow-sm"
                                >
                                    <div className="space-y-3">
                                        <div className="space-y-1">
                                            <Link
                                                href={`/posts/${postItem.id}`}
                                                className="text-lg font-semibold hover:underline"
                                            >
                                                {postItem.title}
                                            </Link>
                                            <p className="text-xs text-muted-foreground">
                                                {postItem.user.name} •{' '}
                                                {formatDate(
                                                    postItem.created_at,
                                                )}
                                            </p>
                                        </div>
                                        <p className="text-sm text-muted-foreground">
                                            {previewContent(postItem.content)}
                                        </p>
                                    </div>
                                    <div className="pt-4">
                                        <Link
                                            href={`/posts/${postItem.id}`}
                                            className="text-sm font-medium text-foreground hover:underline"
                                        >
                                            View details
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}
