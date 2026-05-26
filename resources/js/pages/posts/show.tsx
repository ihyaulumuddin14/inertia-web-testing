import { Head, Link, useForm } from '@inertiajs/react';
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
    post: Post;
    can: {
        update: boolean;
        delete: boolean;
    };
};

export default function PostsShow({ post, can }: Props) {
    const { delete: destroy, processing } = useForm({});

    const formatDate = (value: string) => {
        const date = new Date(value);
        return new Intl.DateTimeFormat('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        }).format(date);
    };

    const handleDelete = () => {
        if (!window.confirm('Delete this post? This cannot be undone.')) {
            return;
        }

        destroy(`/posts/${post.id}`);
    };

    return (
        <>
            <Head title={post.title} />
            <div className="space-y-6">
                <div className="space-y-1">
                    <h1 className="text-2xl font-semibold">{post.title}</h1>
                    <p className="text-xs text-muted-foreground">
                        By {post.user.name} • {formatDate(post.created_at)}
                    </p>
                </div>

                <p className="text-sm leading-relaxed">{post.content}</p>

                <div className="flex flex-wrap items-center gap-3">
                    <Button variant="ghost" asChild>
                        <Link href="/posts">Back</Link>
                    </Button>
                    {can.update && can.delete && (
                        <>
                            <Button asChild>
                                <Link href={`/posts/${post.id}/edit`}>
                                    Edit
                                </Link>
                            </Button>
                            <Button
                                type="button"
                                variant="destructive"
                                onClick={handleDelete}
                                disabled={processing}
                            >
                                Delete
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}
