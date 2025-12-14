"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useLanguage } from "@/components/language-provider"
import { useCart } from "@/components/cart-provider"
import { Search, BookOpen, Users, ShieldCheck, TrendingUp, Star } from "lucide-react"
import Link from "next/link"

const featuredBooks = [
  {
    id: "1",
    title: "The Alchemist",
    author: "Paulo Coelho",
    price: 1299,
    condition: "new" as const,
    image: "/the-alchemist-book-cover.png",
    rating: 4.8,
  },
  {
    id: "2",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: 899,
    condition: "used" as const,
    image: "/sapiens-book-cover.png",
    rating: 4.9,
  },
  {
    id: "3",
    title: "Atomic Habits",
    author: "James Clear",
    price: 1499,
    condition: "new" as const,
    image: "/atomic-habits-inspired-cover.png",
    rating: 4.7,
  },
  {
    id: "4",
    title: "The 48 Laws of Power",
    author: "Robert Greene",
    price: 1199,
    condition: "new" as const,
    image: "/48-laws-of-power-book-cover.jpg",
    rating: 4.6,
  },
]

const categories = [
  { name: "newBooks", icon: BookOpen, count: 1200 },
  { name: "usedBooks", icon: BookOpen, count: 850 },
  { name: "academic", icon: BookOpen, count: 450 },
  { name: "novels", icon: BookOpen, count: 680 },
  { name: "islamic", icon: BookOpen, count: 320 },
  { name: "children", icon: BookOpen, count: 290 },
]

export default function HomePage() {
  const { t } = useLanguage()
  const { addToCart } = useCart()

  const handleAddToCart = (book: (typeof featuredBooks)[0]) => {
    addToCart(book)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">{t("heroTitle")}</h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty leading-relaxed">
              {t("heroSubtitle")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/books">
                <Button size="lg" className="w-full sm:w-auto">
                  {t("explorebooks")}
                </Button>
              </Link>
              <Link href="/sell">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  {t("sellYourBooks")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-8 -mt-8 relative z-10">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder={t("search")} className="pl-10 h-12 bg-card shadow-lg" />
              </div>
              <Button size="lg" className="px-8">
                {t("search").split(" ")[0]}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">{t("categories")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link key={category.name} href={`/categories/${category.name}`}>
                <Card className="hover:shadow-lg transition-all hover:scale-105 cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <category.icon className="h-10 w-10 mx-auto mb-3 text-primary" />
                    <h3 className="font-semibold mb-1 text-sm">{t(category.name)}</h3>
                    <p className="text-xs text-muted-foreground">{category.count} books</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Books</h2>
            <Link href="/books">
              <Button variant="ghost">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBooks.map((book) => (
              <Card key={book.id} className="group hover:shadow-xl transition-all overflow-hidden">
                <div className="aspect-[3/4] overflow-hidden bg-muted">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <Badge variant={book.condition === "new" ? "default" : "secondary"} className="mb-2">
                    {book.condition === "new" ? t("newBooks") : t("usedBooks")}
                  </Badge>
                  <h3 className="font-bold text-lg mb-1 line-clamp-1">{book.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{book.author}</p>
                  <div className="flex items-center gap-1 mb-3">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{book.rating}</span>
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
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Why Choose Kitaabistan?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Vast Collection</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Browse thousands of books across all genres and categories
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Community Driven</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Buy from and sell to fellow book lovers in your community
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <ShieldCheck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Secure Transactions</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Safe and secure payment options with buyer protection
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Best Prices</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Competitive prices on new books and great deals on used ones
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of book lovers who trust Kitaabistan for their reading needs
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="font-semibold">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  )
}
