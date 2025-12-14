"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import { allBooks } from "@/lib/books"
import Link from "next/link"

const categories = [
  { id: "academic", name: "academic", icon: "📚" },
  { id: "novels", name: "novels", icon: "📖" },
  { id: "islamic", name: "islamic", icon: "🕌" },
  { id: "children", name: "children", icon: "🧸" },
  { id: "new", name: "newBooks", icon: "✨" },
  { id: "used", name: "usedBooks", icon: "♻️" },
]

export default function CategoriesPage() {
  const { t } = useLanguage()

  const getCategoryCount = (categoryId: string) => {
    if (categoryId === "new") return allBooks.filter((b) => b.condition === "new").length
    if (categoryId === "used") return allBooks.filter((b) => b.condition === "used").length
    return allBooks.filter((b) => b.category === categoryId).length
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">{t("categories")}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our diverse collection of books across different genres and categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`}>
              <Card className="group hover:shadow-xl transition-all hover:scale-105 cursor-pointer h-full">
                <CardContent className="p-8 text-center">
                  <div className="text-6xl mb-4">{category.icon}</div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {t(category.name)}
                  </h3>
                  <p className="text-muted-foreground">{getCategoryCount(category.id)} books available</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
