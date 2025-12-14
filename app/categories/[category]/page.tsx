"use client"

import { use } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { useCart } from "@/components/cart-provider"
import { allBooks } from "@/lib/books"
import { Star, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = use(params)
  const { t } = useLanguage()
  const { addToCart } = useCart()
  const { toast } = useToast()

  const categoryBooks =
    resolvedParams.category === "new"
      ? allBooks.filter((b) => b.condition === "new")
      : resolvedParams.category === "used"
        ? allBooks.filter((b) => b.condition === "used")
        : allBooks.filter((b) => b.category === resolvedParams.category)

  if (
    categoryBooks.length === 0 &&
    !["new", "used", "academic", "novels", "islamic", "children"].includes(resolvedParams.category)
  ) {
    notFound()
  }

  const handleAddToCart = (book: (typeof allBooks)[0]) => {
    addToCart(book)
    toast({
      title: "Added to Cart",
      description: `${book.title} has been added to your cart.`,
    })
  }

  const getCategoryTitle = () => {
    if (resolvedParams.category === "new") return t("newBooks")
    if (resolvedParams.category === "used") return t("usedBooks")
    return t(resolvedParams.category)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link
          href="/categories"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Categories
        </Link>

        <h1 className="text-4xl font-bold mb-2">{getCategoryTitle()}</h1>
        <p className="text-lg text-muted-foreground mb-8">{categoryBooks.length} books available in this category</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categoryBooks.map((book) => (
            <Card key={book.id} className="group hover:shadow-xl transition-all overflow-hidden">
              <Link href={`/books/${book.id}`}>
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </Link>
              <CardContent className="p-4">
                <Badge variant={book.condition === "new" ? "default" : "secondary"} className="mb-2">
                  {book.condition === "new" ? t("newBooks") : t("usedBooks")}
                </Badge>
                <Link href={`/books/${book.id}`}>
                  <h3 className="font-bold text-lg mb-1 line-clamp-1 hover:text-primary cursor-pointer">
                    {book.title}
                  </h3>
                </Link>
                <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="text-sm font-medium">{book.rating}</span>
                  <span className="text-xs text-muted-foreground">({book.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">Rs. {book.price}</span>
                  <Button size="sm" onClick={() => handleAddToCart(book)}>
                    {t("addToCart")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
