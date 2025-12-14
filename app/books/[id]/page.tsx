"use client"

import { use } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/components/language-provider"
import { useCart } from "@/components/cart-provider"
import { allBooks } from "@/lib/books"
import { Star, ShoppingCart, Package, Shield, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

export default function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params)
  const { t } = useLanguage()
  const { addToCart } = useCart()
  const { toast } = useToast()

  const book = allBooks.find((b) => b.id === resolvedParams.id)

  if (!book) {
    notFound()
  }

  const handleAddToCart = () => {
    addToCart(book)
    toast({
      title: "Added to Cart",
      description: `${book.title} has been added to your cart.`,
    })
  }

  const relatedBooks = allBooks.filter((b) => b.category === book.category && b.id !== book.id).slice(0, 4)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Link
          href="/books"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Books
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Book Image */}
          <div className="aspect-[3/4] bg-muted rounded-lg overflow-hidden">
            <img src={book.image || "/placeholder.svg"} alt={book.title} className="w-full h-full object-cover" />
          </div>

          {/* Book Details */}
          <div className="space-y-6">
            <div>
              <Badge variant={book.condition === "new" ? "default" : "secondary"} className="mb-3">
                {book.condition === "new" ? t("newBooks") : t("usedBooks")}
              </Badge>
              <h1 className="text-4xl font-bold mb-2">{book.title}</h1>
              <p className="text-xl text-muted-foreground mb-4">by {book.author}</p>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 fill-accent text-accent" />
                  <span className="text-lg font-semibold">{book.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">({book.reviews} reviews)</span>
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="text-sm font-semibold text-muted-foreground mb-2">DESCRIPTION</h2>
              <p className="text-lg leading-relaxed">{book.description}</p>
            </div>

            <Separator />

            <div className="space-y-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-bold text-primary">Rs. {book.price}</span>
              </div>

              <div className="flex gap-3">
                <Button size="lg" className="flex-1" onClick={handleAddToCart}>
                  <ShoppingCart className="mr-2 h-5 w-5" />
                  {t("addToCart")}
                </Button>
                <Button size="lg" variant="outline" className="flex-1 bg-transparent">
                  {t("buyNow")}
                </Button>
              </div>
            </div>

            <Separator />

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Fast Delivery</p>
                  <p className="text-xs text-muted-foreground">2-3 business days</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">Secure Payment</p>
                  <p className="text-xs text-muted-foreground">100% protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Books</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedBooks.map((relatedBook) => (
                <Link key={relatedBook.id} href={`/books/${relatedBook.id}`}>
                  <Card className="group hover:shadow-lg transition-all overflow-hidden">
                    <div className="aspect-[3/4] overflow-hidden bg-muted">
                      <img
                        src={relatedBook.image || "/placeholder.svg"}
                        alt={relatedBook.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-3">
                      <h3 className="font-semibold text-sm mb-1 line-clamp-2">{relatedBook.title}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{relatedBook.author}</p>
                      <p className="text-lg font-bold text-primary">Rs. {relatedBook.price}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}
