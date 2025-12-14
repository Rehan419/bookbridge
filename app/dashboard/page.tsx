"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { useAuth } from "@/lib/auth"
import { Package, ShoppingBag, UserIcon, BookOpen } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const mockOrders = [
  {
    id: "ORD001",
    date: "2025-01-10",
    items: 3,
    total: 3599,
    status: "delivered",
  },
  {
    id: "ORD002",
    date: "2025-01-12",
    items: 2,
    total: 2299,
    status: "in-transit",
  },
  {
    id: "ORD003",
    date: "2025-01-15",
    items: 1,
    total: 1299,
    status: "processing",
  },
]

const mockListedBooks = [
  {
    id: "SB001",
    title: "Clean Code",
    author: "Robert Martin",
    price: 1599,
    condition: "used",
    status: "active",
    views: 45,
  },
  {
    id: "SB002",
    title: "Design Patterns",
    author: "Gang of Four",
    price: 2199,
    condition: "new",
    status: "pending",
    views: 12,
  },
]

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("orders")

  if (!isAuthenticated) {
    router.push("/login")
    return null
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "in-transit":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "processing":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Profile Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="text-2xl bg-primary text-primary-foreground">
                  {user?.name?.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-1">{user?.name}</h1>
                <p className="text-muted-foreground mb-2">{user?.email}</p>
                <Badge variant="secondary" className="capitalize">
                  {user?.role}
                </Badge>
              </div>
              <Link href="/dashboard/settings">
                <Button variant="outline" className="bg-transparent">
                  <UserIcon className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Orders</CardTitle>
              <ShoppingBag className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">3 this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Books Purchased</CardTitle>
              <BookOpen className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">28</div>
              <p className="text-xs text-muted-foreground mt-1">6 this month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {user?.role === "seller" ? "Books Listed" : "Wishlist"}
              </CardTitle>
              <Package className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{user?.role === "seller" ? "8" : "15"}</div>
              <p className="text-xs text-muted-foreground mt-1">{user?.role === "seller" ? "2 sold" : "4 purchased"}</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="orders">My Orders</TabsTrigger>
            <TabsTrigger value="profile">Profile Settings</TabsTrigger>
            {user?.role === "seller" && <TabsTrigger value="listings">My Listings</TabsTrigger>}
            {user?.role === "buyer" && <TabsTrigger value="wishlist">Wishlist</TabsTrigger>}
          </TabsList>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>Recent Orders</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold">{order.id}</h3>
                          <Badge className={getStatusColor(order.status)}>{order.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {order.items} items • Ordered on {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-primary">Rs. {order.total}</p>
                        <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                    <p className="text-lg font-medium mt-1">{user?.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Email</label>
                    <p className="text-lg font-medium mt-1">{user?.email}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">User Type</label>
                    <p className="text-lg font-medium mt-1 capitalize">{user?.role}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground">Member Since</label>
                    <p className="text-lg font-medium mt-1">January 2025</p>
                  </div>
                </div>
                <Button className="mt-4">Update Profile</Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Seller Listings Tab */}
          {user?.role === "seller" && (
            <TabsContent value="listings">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>My Book Listings</CardTitle>
                  <Link href="/sell">
                    <Button>Add New Book</Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockListedBooks.map((book) => (
                      <div key={book.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{book.title}</h3>
                            <Badge className={getStatusColor(book.status)}>{book.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{book.author}</p>
                          <p className="text-xs text-muted-foreground capitalize">Condition: {book.condition}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">Rs. {book.price}</p>
                          <p className="text-xs text-muted-foreground mt-1">{book.views} views</p>
                          <div className="flex gap-2 mt-2">
                            <Button variant="outline" size="sm" className="bg-transparent">
                              Edit
                            </Button>
                            <Button variant="ghost" size="sm" className="text-destructive">
                              Delete
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}

          {/* Wishlist Tab */}
          {user?.role === "buyer" && (
            <TabsContent value="wishlist">
              <Card>
                <CardHeader>
                  <CardTitle>My Wishlist</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-12">
                    <BookOpen className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">Your wishlist is empty</p>
                    <Link href="/books">
                      <Button>Browse Books</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          )}
        </Tabs>
      </main>
      <Footer />
    </div>
  )
}
