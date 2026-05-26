import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

type Post = {
    id: number;
    title: string;
    content: string;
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
    return (
        <>
            <Head title="Posts" />
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Posts</h1>
                    <Button asChild>
                        <Link href="/posts/create">New post</Link>
                    </Button>
                </div>

                <div className="space-y-4">
                    {posts.data.length === 0 ? (
                        <p className="text-sm text-muted-foreground">
                            No posts yet.
                        </p>
                    ) : (
                        posts.data.map((post) => (
                            <div
                                key={post.id}
                                className="rounded-lg border border-border p-4"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <Link
                                            href={`/posts/${post.id}`}
                                            className="text-lg font-semibold"
                                        >
                                            {post.title}
                                        </Link>
                                        <p className="text-xs text-muted-foreground">
                                            By {post.user.name}
                                        </p>
                                    </div>
                                    <Button variant="ghost" asChild>
                                        <Link href={`/posts/${post.id}`}>
                                            View
                                        </Link>
                                    </Button>
                                </div>
                                <p className="mt-3 text-sm text-muted-foreground">
                                    {post.content.slice(0, 160)}
                                    {post.content.length > 160 ? '...' : ''}
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
