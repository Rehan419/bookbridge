"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { BookOpen, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-border bg-muted/30 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 text-xl font-bold text-primary mb-4">
              <BookOpen className="h-6 w-6" />
              <span>Book Bridge</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your trusted platform for buying and selling books. Discover knowledge, share stories.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link href="/books" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("books")}
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("categories")}
                </Link>
              </li>
              <li>
                <Link href="/sell" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("sell")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/categories/new" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("newBooks")}
                </Link>
              </li>
              <li>
                <Link href="/categories/used" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("usedBooks")}
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/academic"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {t("academic")}
                </Link>
              </li>
              <li>
                <Link href="/categories/novels" className="text-muted-foreground hover:text-primary transition-colors">
                  {t("novels")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>info@bookbridge.com</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Lahore, Pakistan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Book Bridge. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
