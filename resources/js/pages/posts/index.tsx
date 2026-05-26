import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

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
    posts: {
        data: Post[];
    };
};

export default function PostsIndex({ posts }: Props) {
    const { auth } = usePage().props;

    const formatDate = (value: string) => {
        const date = new Date(value);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        }).format(date);
    };

    const previewContent = (content: string) => {
        if (content.length <= 160) {
            return content;
        }

        return `${content.slice(0, 160)}...`;
    };

    return (
        <>
            <Head title="Posts" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Posts</h1>
                    {auth?.user ? (
                        <Button asChild>
                            <Link href="/posts/create">New post</Link>
                        </Button>
                    ) : (
                        <Link
                            href="/login"
                            className="text-sm font-medium text-muted-foreground hover:text-foreground"
                        >
                            Sign in to post
                        </Link>
                    )}
                </div>

                <div className="space-y-4">
                    {posts.data.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            No posts yet.
                        </p>
                    ) : (
                        posts.data.map((post) => (
                            <Link
                                key={post.id}
                                href={`/posts/${post.id}`}
                                className="group block rounded-lg border border-border p-4 transition hover:-translate-y-0.5 hover:border-foreground/20 hover:bg-muted/40"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h2 className="text-lg font-semibold group-hover:text-foreground">
                                            {post.title}
                                        </h2>
                                        <p className="text-xs text-muted-foreground">
                                            {post.user.name} •{' '}
                                            {formatDate(post.created_at)}
                                        </p>
                                    </div>
                                    <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
                                        View
                                    </span>
                                </div>
                                <p className="mt-3 text-sm text-muted-foreground">
                                    {previewContent(post.content)}
                                </p>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
