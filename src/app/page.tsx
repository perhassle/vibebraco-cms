import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
          VibeBraco CMS
        </h1>
        <p className="text-xl text-slate-600 mb-8">
          A modern content management system built with AI. Clean code, good vibes.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/login">
            <Button size="lg">
              Admin Panel
            </Button>
          </Link>
          <Link href="/home">
            <Button size="lg" variant="outline">
              View Sample Page
            </Button>
          </Link>
        </div>
        <div className="mt-12 text-sm text-slate-500">
          <p>Default admin credentials:</p>
          <p className="font-mono">admin@example.com / admin123</p>
        </div>
      </div>
    </main>
  )
}
