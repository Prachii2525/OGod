"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Search, Filter, SlidersHorizontal, MapPin, Clock, DollarSign, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import Link from "next/link"

// Mock data for search results
const mockPackages = [
  {
    id: 1,
    title: "Kedarnath Yatra Bus Tour",
    description: "5-day spiritual journey to Lord Shiva's abode with comfortable accommodation",
    image: "/kedarnath-temple-mountain-view.jpg",
    price: { min: 12000, max: 18000 },
    duration: "5 Days",
    operator: "Himalayan Tours",
    rating: 4.8,
    location: "Kedarnath",
    category: "Char Dham",
    badges: ["Popular"],
  },
  {
    id: 2,
    title: "Tirupati Balaji Darshan",
    description: "2-day blessed journey with VIP darshan and comfortable stay",
    image: "/tirupati-temple-golden-architecture.jpg",
    price: { min: 8000, max: 15000 },
    duration: "2 Days",
    operator: "Divine Travels",
    rating: 4.9,
    location: "Tirupati",
    category: "South India",
    badges: ["Best Value"],
  },
  {
    id: 3,
    title: "Golden Temple Amritsar",
    description: "3-day peaceful pilgrimage with langar experience and city tour",
    image: "/golden-temple-amritsar-peaceful-evening.jpg",
    price: { min: 6000, max: 12000 },
    duration: "3 Days",
    operator: "Punjab Tours",
    rating: 4.7,
    location: "Amritsar",
    category: "North India",
    badges: [],
  },
  {
    id: 4,
    title: "Vaishno Devi Yatra",
    description: "4-day divine journey with helicopter option and guided trek",
    image: "/vaishno-devi-temple-mountain-pilgrimage.jpg",
    price: { min: 10000, max: 25000 },
    duration: "4 Days",
    operator: "Mata Tours",
    rating: 4.6,
    location: "Jammu",
    category: "North India",
    badges: ["Trending"],
  },
  {
    id: 5,
    title: "Badrinath Dham Yatra",
    description: "6-day complete Char Dham experience with luxury accommodation",
    image: "/beautiful-golden-temple-at-sunrise.jpg",
    price: { min: 15000, max: 30000 },
    duration: "6 Days",
    operator: "Himalayan Tours",
    rating: 4.8,
    location: "Badrinath",
    category: "Char Dham",
    badges: ["Premium"],
  },
  {
    id: 6,
    title: "Shirdi Sai Baba Darshan",
    description: "2-day peaceful visit to Sai Baba's holy shrine with guided tour",
    image: "/beautiful-golden-temple-at-sunrise.jpg",
    price: { min: 5000, max: 10000 },
    duration: "2 Days",
    operator: "Maharashtra Tours",
    rating: 4.5,
    location: "Shirdi",
    category: "West India",
    badges: [],
  },
]

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "")
  const [filteredPackages, setFilteredPackages] = useState(mockPackages)
  const [sortBy, setSortBy] = useState("relevance")
  const [priceRange, setPriceRange] = useState([0, 50000])
  const [selectedDurations, setSelectedDurations] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [minRating, setMinRating] = useState(0)

  // Filter and sort packages
  useEffect(() => {
    const filtered = mockPackages.filter((pkg) => {
      const matchesSearch =
        searchQuery === "" ||
        pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.operator.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesPrice = pkg.price.min >= priceRange[0] && pkg.price.max <= priceRange[1]
      const matchesDuration = selectedDurations.length === 0 || selectedDurations.includes(pkg.duration)
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(pkg.category)
      const matchesRating = pkg.rating >= minRating

      return matchesSearch && matchesPrice && matchesDuration && matchesCategory && matchesRating
    })

    // Sort packages
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.price.min - b.price.min)
        break
      case "price-high":
        filtered.sort((a, b) => b.price.min - a.price.min)
        break
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case "duration":
        filtered.sort((a, b) => Number.parseInt(a.duration) - Number.parseInt(b.duration))
        break
      default:
        // Keep original order for relevance
        break
    }

    setFilteredPackages(filtered)
  }, [searchQuery, sortBy, priceRange, selectedDurations, selectedCategories, minRating])

  const handleDurationChange = (duration: string, checked: boolean) => {
    if (checked) {
      setSelectedDurations([...selectedDurations, duration])
    } else {
      setSelectedDurations(selectedDurations.filter((d) => d !== duration))
    }
  }

  const handleCategoryChange = (category: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, category])
    } else {
      setSelectedCategories(selectedCategories.filter((c) => c !== category))
    }
  }

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Price Range</h3>
        <div className="px-2">
          <Slider value={priceRange} onValueChange={setPriceRange} max={50000} min={0} step={1000} className="mb-2" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹{priceRange[0].toLocaleString()}</span>
            <span>₹{priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Duration */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Duration</h3>
        <div className="space-y-2">
          {["1 Day", "2 Days", "3 Days", "4 Days", "5 Days", "6 Days"].map((duration) => (
            <div key={duration} className="flex items-center space-x-2">
              <Checkbox
                id={duration}
                checked={selectedDurations.includes(duration)}
                onCheckedChange={(checked) => handleDurationChange(duration, checked as boolean)}
              />
              <label htmlFor={duration} className="text-sm text-foreground cursor-pointer">
                {duration}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Categories</h3>
        <div className="space-y-2">
          {["Char Dham", "North India", "South India", "West India", "East India"].map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={category}
                checked={selectedCategories.includes(category)}
                onCheckedChange={(checked) => handleCategoryChange(category, checked as boolean)}
              />
              <label htmlFor={category} className="text-sm text-foreground cursor-pointer">
                {category}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Minimum Rating</h3>
        <Select value={minRating.toString()} onValueChange={(value) => setMinRating(Number(value))}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">Any Rating</SelectItem>
            <SelectItem value="3">3+ Stars</SelectItem>
            <SelectItem value="4">4+ Stars</SelectItem>
            <SelectItem value="4.5">4.5+ Stars</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">O</span>
              </div>
              <span className="text-xl font-bold text-foreground">OGOD</span>
            </div>

            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tours by destination, temple, or operator..."
                  className="pl-10 bg-card border-border"
                />
              </div>
            </div>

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

      <div className="container mx-auto px-4 py-6">
        <div className="flex gap-6">
          {/* Desktop Filters Sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24">
              <div className="flex items-center space-x-2 mb-4">
                <Filter className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold text-foreground">Filters</h2>
              </div>
              <FilterSidebar />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-foreground">
                  {searchQuery ? `Search results for "${searchQuery}"` : "All Temple Tour Packages"}
                </h1>
                <p className="text-muted-foreground mt-1">{filteredPackages.length} packages found</p>
              </div>

              <div className="flex items-center space-x-4">
                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="lg:hidden bg-transparent">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <SheetHeader>
                      <SheetTitle>Filters</SheetTitle>
                      <SheetDescription>Refine your search results</SheetDescription>
                    </SheetHeader>
                    <div className="mt-6">
                      <FilterSidebar />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Sort Dropdown */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Sort by Relevance</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="duration">Duration</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredPackages.map((pkg) => (
                <Card key={pkg.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                  <CardHeader className="p-0">
                    <div className="relative">
                      <img
                        src={pkg.image || "/placeholder.svg"}
                        alt={pkg.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      {pkg.badges.map((badge) => (
                        <Badge key={badge} className="absolute top-2 right-2 bg-accent text-accent-foreground">
                          {badge}
                        </Badge>
                      ))}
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
                  <CardFooter className="p-4 pt-0">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            {/* No Results */}
            {filteredPackages.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">No packages found</h3>
                <p className="text-muted-foreground mb-4">Try adjusting your search criteria or filters</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setPriceRange([0, 50000])
                    setSelectedDurations([])
                    setSelectedCategories([])
                    setMinRating(0)
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
