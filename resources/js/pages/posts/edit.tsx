import { Head, useForm } from '@inertiajs/react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Post = {
    id: number;
    title: string;
    content: string;
};

type Props = {
    post: Post;
};

export default function PostsEdit({ post }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        title: post.title,
        content: post.content,
    });

    const submit = (event: React.FormEvent) => {
        event.preventDefault();
        put(`/posts/${post.id}`);
    };

    return (
        <>
            <Head title="Edit Post" />
            <div className="space-y-6">
                <h1 className="text-2xl font-semibold">Edit post</h1>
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
                            rows={6}
                            value={data.content}
                            onChange={(event) =>
                                setData('content', event.target.value)
                            }
                            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                        />
                        <InputError message={errors.content} />
                    </div>

                    <Button type="submit" disabled={processing}>
                        Save changes
                    </Button>
                    <Button
                        type="button"
                        variant="ghost"
                        onClick={() => window.history.back()}
                    >
                        Cancel
                    </Button>
                </form>
            </div>
        </>
    );
}
