import { notFound } from "next/navigation"
import { prisma } from "@/lib/prisma"

export async function generateStaticParams() {
  const pages = await prisma.page.findMany({
    where: { status: "published" },
    select: { slug: true },
  })

  return pages.map((page) => ({
    slug: page.slug,
  }))
}

export default async function PublicPage({ params }: { params: { slug: string } }) {
  const page = await prisma.page.findUnique({
    where: { slug: params.slug },
  })

  if (!page || page.status !== "published") {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <article className="bg-white rounded-lg shadow-lg p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
            {page.title}
          </h1>
          <div className="text-sm text-slate-500 mb-8">
            Published on {new Date(page.publishedAt!).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <div
            className="prose prose-slate max-w-none prose-headings:text-slate-900 prose-p:text-slate-700 prose-a:text-blue-600 prose-strong:text-slate-900"
            dangerouslySetInnerHTML={{ __html: page.content || "" }}
          />
        </article>
      </div>
    </main>
  )
}
