"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RichTextEditor } from "@/components/admin/rich-text-editor"
import { useToast } from "@/components/ui/use-toast"

export default function EditPagePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    status: "draft" as "draft" | "published",
  })

  useEffect(() => {
    async function fetchPage() {
      try {
        const res = await fetch(`/api/pages/${params.id}`)
        const data = await res.json()

        if (data.success) {
          setFormData({
            title: data.data.title,
            slug: data.data.slug,
            content: data.data.content || "",
            status: data.data.status,
          })
        }
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to fetch page",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchPage()
  }, [params.id, toast])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)

    try {
      const res = await fetch(`/api/pages/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (res.ok) {
        toast({
          title: "Success",
          description: "Page updated successfully",
        })
        router.push("/admin/content")
      } else {
        throw new Error(data.error || "Failed to update page")
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update page",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Edit Page</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Page Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Enter page title"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="page-url-slug"
                required
              />
              <p className="text-xs text-muted-foreground">
                URL: /{formData.slug}
              </p>
            </div>

            <div className="space-y-2">
              <Label>Content</Label>
              <RichTextEditor
                content={formData.content}
                onChange={(content) => setFormData({ ...formData, content })}
              />
            </div>

            <div className="space-y-2">
              <Label>Status</Label>
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant={formData.status === "draft" ? "default" : "outline"}
                  onClick={() => setFormData({ ...formData, status: "draft" })}
                >
                  Draft
                </Button>
                <Button
                  type="button"
                  variant={formData.status === "published" ? "default" : "outline"}
                  onClick={() => setFormData({ ...formData, status: "published" })}
                >
                  Published
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button type="submit" disabled={saving}>
            {saving ? "Saving..." : "Save Changes"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/content")}
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
