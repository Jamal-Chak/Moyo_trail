import { prisma } from '@/lib/db'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default async function BlogPage() {
    const posts = await (prisma as any).post.findMany({
        where: { published: true },
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-6xl">
                    Adventure Guides & Tips
                </h1>
                <p className="mt-4 text-xl text-neutral-600 dark:text-neutral-400">
                    Get the most out of your African adventures with our expert guides.
                </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post: any) => (
                    <Link key={post.id} href={`/blog/${post.slug}`}>
                        <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="relative h-48 w-full">
                                {post.image ? (
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-full w-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                                        <span className="text-neutral-400">No image</span>
                                    </div>
                                )}
                            </div>
                            <CardHeader>
                                <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                                <p className="text-sm text-neutral-500">{new Date(post.createdAt).toLocaleDateString()}</p>
                            </CardHeader>
                            <CardContent>
                                <p className="text-neutral-600 dark:text-neutral-400 line-clamp-3">
                                    {post.excerpt}
                                </p>
                                <Button variant="link" className="px-0 mt-4 text-primary">
                                    Read More &rarr;
                                </Button>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            {posts.length === 0 && (
                <div className="text-center py-24">
                    <p className="text-neutral-500">No posts found. Check back soon!</p>
                </div>
            )}
        </div>
    )
}
