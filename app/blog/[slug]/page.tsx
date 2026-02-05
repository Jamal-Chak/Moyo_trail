import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Metadata } from 'next'

interface Props {
    params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = await (prisma as any).post.findUnique({
        where: { slug }
    })

    if (!post) return { title: 'Post Not Found' }

    return {
        title: `${post.title} | Adventure Guides | Moyo Trail`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.image],
            type: 'article',
        },
    }
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = await (prisma as any).post.findUnique({
        where: { slug }
    })

    if (!post) {
        notFound()
    }

    return (
        <article className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
            <Link href="/blog">
                <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Guides
                </Button>
            </Link>

            <header className="mb-12">
                <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-5xl">
                    {post.title}
                </h1>
                <div className="mt-4 flex items-center text-neutral-500">
                    <span>By {post.author}</span>
                    <span className="mx-2">•</span>
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
            </header>

            {post.image && (
                <div className="mb-12 overflow-hidden rounded-2xl shadow-xl">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover"
                    />
                </div>
            )}

            <div className="prose prose-neutral dark:prose-invert max-w-none">
                {post.content.split('\n').map((line: string, i: number) => {
                    if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold mt-8 mb-4">{line.replace('### ', '')}</h3>
                    if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold mt-10 mb-6">{line.replace('## ', '')}</h2>
                    if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-bold mt-12 mb-8">{line.replace('# ', '')}</h1>
                    if (line.startsWith('* ')) return <li key={i} className="ml-4 list-disc">{line.replace('* ', '')}</li>
                    if (line.trim() === '') return <br key={i} />
                    return <p key={i} className="mb-4 leading-relaxed text-neutral-700 dark:text-neutral-300">{line}</p>
                })}
            </div>

            <div className="mt-24 border-t border-neutral-200 pt-12 text-center">
                <h2 className="text-2xl font-bold mb-4">Gear Up for Your Next Trip</h2>
                <p className="mb-8 text-neutral-600 dark:text-neutral-400">
                    Check out our curated collection of equipment featured in this guide.
                </p>
                <Link href="/shop">
                    <Button size="lg" className="rounded-full px-8">
                        Shop Now
                    </Button>
                </Link>
            </div>
        </article>
    )
}
