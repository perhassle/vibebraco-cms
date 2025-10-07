"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, Image } from "lucide-react"

export default function DashboardPage() {
  const [stats, setStats] = useState({
    pages: 0,
    media: 0,
  })

  useEffect(() => {
    async function fetchStats() {
      try {
        const [pagesRes, mediaRes] = await Promise.all([
          fetch("/api/pages"),
          fetch("/api/media"),
        ])

        const pagesData = await pagesRes.json()
        const mediaData = await mediaRes.json()

        setStats({
          pages: pagesData.data?.length || 0,
          media: mediaData.data?.length || 0,
        })
      } catch (error) {
        console.error("Failed to fetch stats:", error)
      }
    }

    fetchStats()
  }, [])

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Pages</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pages}</div>
            <p className="text-xs text-muted-foreground">
              Content pages in your CMS
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Media Files</CardTitle>
            <Image className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.media}</div>
            <p className="text-xs text-muted-foreground">
              Images and files uploaded
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
