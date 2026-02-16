"use client"

import { MapPin, Clock, DollarSign, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const categories = [
  {
    id: "char-dham",
    name: "Char Dham Yatra",
    description: "Sacred pilgrimage to the four holy shrines",
    image: "/kedarnath-temple-mountain-view.jpg",
    packageCount: 25,
    priceRange: "₹10,000 - ₹50,000",
  },
  {
    id: "south-india",
    name: "South India Temples",
    description: "Explore ancient Dravidian architecture",
    image: "/tirupati-temple-golden-architecture.jpg",
    packageCount: 18,
    priceRange: "₹5,000 - ₹25,000",
  },
  {
    id: "north-india",
    name: "North India Pilgrimage",
    description: "Spiritual journey through northern temples",
    image: "/golden-temple-amritsar-peaceful-evening.jpg",
    packageCount: 22,
    priceRange: "₹6,000 - ₹30,000",
  },
  {
    id: "west-india",
    name: "West India Sacred Sites",
    description: "Divine destinations in western states",
    image: "/beautiful-golden-temple-at-sunrise.jpg",
    packageCount: 15,
    priceRange: "₹4,000 - ₹20,000",
  },
]

const featuredPackages = [
  {
    id: 1,
    title: "Kedarnath Yatra Bus Tour",
    description: "5-day spiritual journey to Lord Shiva's abode",
    image: "/kedarnath-temple-mountain-view.jpg",
    price: { min: 12000, max: 18000 },
    duration: "5 Days",
    operator: "Himalayan Tours",
    rating: 4.8,
    location: "Kedarnath",
    category: "Char Dham",
  },
  {
    id: 2,
    title: "Tirupati Balaji Darshan",
    description: "2-day blessed journey with VIP darshan",
    image: "/tirupati-temple-golden-architecture.jpg",
    price: { min: 8000, max: 15000 },
    duration: "2 Days",
    operator: "Divine Travels",
    rating: 4.9,
    location: "Tirupati",
    category: "South India",
  },
  {
    id: 3,
    title: "Golden Temple Amritsar",
    description: "3-day peaceful pilgrimage with langar experience",
    image: "/golden-temple-amritsar-peaceful-evening.jpg",
    price: { min: 6000, max: 12000 },
    duration: "3 Days",
    operator: "Punjab Tours",
    rating: 4.7,
    location: "Amritsar",
    category: "North India",
  },
]

export default function CategoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">O</span>
              </div>
              <span className="text-xl font-bold text-foreground">OGOD</span>
            </Link>

            <div className="flex items-center space-x-4">
              <Button variant="outline" className="hidden sm:flex bg-transparent">
                Login
              </Button>
              <Link href="/post-package">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Post a Package</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Temple Tour Categories</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover spiritual journeys across India's most sacred destinations
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {categories.map((category) => (
            <Link key={category.id} href={`/search?category=${category.id}`}>
              <Card className="bg-card border-border hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <h3 className="text-lg font-semibold">{category.name}</h3>
                      <p className="text-sm opacity-90">{category.packageCount} packages</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <CardDescription className="text-muted-foreground mb-2">{category.description}</CardDescription>
                  <div className="text-sm font-medium text-primary">{category.priceRange}</div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Featured Packages */}
        <section>
          <h2 className="text-3xl font-bold text-center text-foreground mb-8">Featured Packages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPackages.map((pkg) => (
              <Link key={pkg.id} href={`/packages/${pkg.id}`}>
                <Card className="bg-card border-border hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="p-0">
                    <div className="relative">
                      <img
                        src={pkg.image || "/placeholder.svg"}
                        alt={pkg.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">{pkg.category}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="text-lg font-semibold text-card-foreground mb-2">{pkg.title}</CardTitle>
                    <CardDescription className="text-muted-foreground mb-3">{pkg.description}</CardDescription>
                    <div className="flex items-center space-x-1 mb-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{pkg.location}</span>
                    </div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="font-semibold text-foreground">
                          ₹{pkg.price.min.toLocaleString()} - ₹{pkg.price.max.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{pkg.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{pkg.operator}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{pkg.rating}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
