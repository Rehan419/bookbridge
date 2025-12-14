"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "ur"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  en: {
    // Navigation
    home: "Home",
    books: "Books",
    categories: "Categories",
    sell: "Sell Books",
    cart: "Cart",
    login: "Login",
    register: "Register",
    dashboard: "Dashboard",
    logout: "Logout",

    // Hero
    heroTitle: "Discover Your Next Great Read",
    heroSubtitle: "Buy and sell books effortlessly. From classics to contemporary, find books that inspire.",
    explorebooks: "Explore Books",
    sellYourBooks: "Sell Your Books",

    // Categories
    newBooks: "New Books",
    usedBooks: "Used Books",
    academic: "Academic",
    novels: "Novels",
    islamic: "Islamic Books",
    children: "Children's Books",

    // Common
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    condition: "Condition",
    price: "Price",
    author: "Author",
    search: "Search books...",
  },
  ur: {
    // Navigation
    home: "ہوم",
    books: "کتابیں",
    categories: "زمرے",
    sell: "کتابیں فروخت کریں",
    cart: "ٹوکری",
    login: "لاگ ان",
    register: "رجسٹر",
    dashboard: "ڈیش بورڈ",
    logout: "لاگ آؤٹ",

    // Hero
    heroTitle: "اپنی اگلی بہترین کتاب دریافت کریں",
    heroSubtitle: "آسانی سے کتابیں خریدیں اور فروخت کریں۔ کلاسک سے لے کر عصری تک، ایسی کتابیں تلاش کریں جو متاثر کریں۔",
    explorebooks: "کتابیں دریافت کریں",
    sellYourBooks: "اپنی کتابیں فروخت کریں",

    // Categories
    newBooks: "نئی کتابیں",
    usedBooks: "پرانی کتابیں",
    academic: "تعلیمی",
    novels: "ناول",
    islamic: "اسلامی کتابیں",
    children: "بچوں کی کتابیں",

    // Common
    addToCart: "ٹوکری میں شامل کریں",
    buyNow: "ابھی خریدیں",
    condition: "حالت",
    price: "قیمت",
    author: "مصنف",
    search: "کتابیں تلاش کریں...",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      <div dir={language === "ur" ? "rtl" : "ltr"} className={language === "ur" ? "font-mono" : ""}>
        {children}
      </div>
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
