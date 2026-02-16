"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import {
  MapPin,
  Clock,
  DollarSign,
  Star,
  Phone,
  Mail,
  Share2,
  Heart,
  CheckCircle,
  AlertCircle,
  Camera,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

// Mock package data
const mockPackage = {
  id: 1,
  title: "Kedarnath Yatra Bus Tour",
  description:
    "Experience the divine journey to Lord Shiva's sacred abode with our comprehensive 5-day Kedarnath Yatra package. This spiritual pilgrimage includes comfortable accommodation, guided tours, and all necessary arrangements for a memorable and hassle-free journey.",
  images: [
    "/kedarnath-temple-mountain-view.jpg",
    "/beautiful-golden-temple-at-sunrise.jpg",
    "/tirupati-temple-golden-architecture.jpg",
    "/golden-temple-amritsar-peaceful-evening.jpg",
  ],
  price: { min: 12000, max: 18000 },
  duration: "5 Days / 4 Nights",
  location: "Kedarnath, Uttarakhand",
  category: "Char Dham",
  rating: 4.8,
  reviewCount: 156,
  badges: ["Popular", "Best Seller"],
  operator: {
    name: "Himalayan Tours",
    rating: 4.9,
    experience: "15+ Years",
    packages: 45,
    phone: "+91 98765 43210",
    email: "info@himalayantours.com",
    avatar: "/tour-operator.jpg",
  },
  highlights: [
    "Comfortable AC Bus Transportation",
    "3-star Hotel Accommodation",
    "All Meals Included",
    "Professional Guide",
    "Temple Darshan Arrangements",
    "Medical Support Available",
  ],
  itinerary: [
    {
      day: 1,
      title: "Delhi to Haridwar",
      description:
        "Departure from Delhi early morning. Reach Haridwar by evening. Check-in to hotel. Evening Ganga Aarti at Har Ki Pauri.",
    },
    {
      day: 2,
      title: "Haridwar to Guptkashi",
      description:
        "Early morning departure to Guptkashi via Rishikesh and Devprayag. Check-in to hotel. Rest and acclimatization.",
    },
    {
      day: 3,
      title: "Guptkashi to Kedarnath",
      description:
        "Early morning drive to Gaurikund. Trek or helicopter to Kedarnath. Darshan at Kedarnath Temple. Overnight stay.",
    },
    {
      day: 4,
      title: "Kedarnath to Guptkashi",
      description: "Morning darshan. Return trek to Gaurikund. Drive back to Guptkashi. Overnight stay.",
    },
    {
      day: 5,
      title: "Return to Delhi",
      description: "Early morning departure. Reach Delhi by evening. Tour concludes with beautiful memories.",
    },
  ],
  inclusions: [
    "AC Bus Transportation",
    "Hotel Accommodation (3-star)",
    "All Meals (Breakfast, Lunch, Dinner)",
    "Professional Guide",
    "All Permits and Entry Fees",
    "Medical Kit and Oxygen Cylinder",
  ],
  exclusions: [
    "Personal Expenses",
    "Helicopter Charges (Optional)",
    "Travel Insurance",
    "Tips and Gratuities",
    "Any Additional Activities",
  ],
  reviews: [
    {
      id: 1,
      name: "Rajesh Kumar",
      rating: 5,
      date: "2024-01-15",
      comment:
        "Excellent service and well-organized trip. The guide was very knowledgeable and helpful throughout the journey.",
      avatar: "/male-traveler.png",
    },
    {
      id: 2,
      name: "Priya Sharma",
      rating: 4,
      date: "2024-01-10",
      comment: "Great experience overall. The accommodation was comfortable and the food was good. Highly recommended!",
      avatar: "/female-traveler.png",
    },
    {
      id: 3,
      name: "Amit Patel",
      rating: 5,
      date: "2024-01-05",
      comment: "Perfect pilgrimage experience. Everything was well-planned and executed. Thank you Himalayan Tours!",
      avatar: "/male-pilgrim.jpg",
    },
  ],
}

export default function PackageDetailPage() {
  const params = useParams()
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [selectedDate, setSelectedDate] = useState("")
  const [travelers, setTravelers] = useState("2")

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % mockPackage.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + mockPackage.images.length) % mockPackage.images.length)
  }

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

      <div className="container mx-auto px-4 py-6">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">
            Home
          </Link>
          <span>/</span>
          <Link href="/search" className="hover:text-foreground">
            Packages
          </Link>
          <span>/</span>
          <span className="text-foreground">{mockPackage.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Package Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">{mockPackage.title}</h1>
                  <div className="flex items-center space-x-4 text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{mockPackage.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{mockPackage.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span>
                        {mockPackage.rating} ({mockPackage.reviewCount} reviews)
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setIsLiked(!isLiked)}>
                    <Heart className={`h-4 w-4 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {mockPackage.badges.map((badge) => (
                  <Badge key={badge} className="bg-accent text-accent-foreground">
                    {badge}
                  </Badge>
                ))}
                <Badge variant="outline">{mockPackage.category}</Badge>
              </div>
            </div>

            {/* Image Gallery */}
            <div className="relative">
              <div className="relative h-96 rounded-lg overflow-hidden">
                <img
                  src={mockPackage.images[currentImageIndex] || "/placeholder.svg"}
                  alt={mockPackage.title}
                  className="w-full h-full object-cover"
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-background/80"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-background/80"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <div className="absolute bottom-4 right-4 bg-background/80 px-2 py-1 rounded text-sm">
                  <Camera className="h-4 w-4 inline mr-1" />
                  {currentImageIndex + 1} / {mockPackage.images.length}
                </div>
              </div>
              <div className="flex space-x-2 mt-4 overflow-x-auto">
                {mockPackage.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      index === currentImageIndex ? "border-primary" : "border-transparent"
                    }`}
                  >
                    <img src={image || "/placeholder.svg"} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Package Details Tabs */}
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
                <TabsTrigger value="inclusions">Inclusions</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>About This Package</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{mockPackage.description}</p>
                    <div>
                      <h4 className="font-semibold mb-2">Package Highlights</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {mockPackage.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="itinerary" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Day-wise Itinerary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockPackage.itinerary.map((day) => (
                        <div key={day.day} className="border-l-2 border-primary pl-4">
                          <h4 className="font-semibold">
                            Day {day.day}: {day.title}
                          </h4>
                          <p className="text-muted-foreground text-sm mt-1">{day.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="inclusions" className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-green-600">Inclusions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {mockPackage.inclusions.map((item, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4 text-green-500" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-red-600">Exclusions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {mockPackage.exclusions.map((item, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <AlertCircle className="h-4 w-4 text-red-500" />
                            <span className="text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Customer Reviews</CardTitle>
                    <CardDescription>
                      {mockPackage.reviewCount} reviews • Average rating: {mockPackage.rating}/5
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {mockPackage.reviews.map((review) => (
                        <div key={review.id} className="border-b border-border pb-4 last:border-b-0">
                          <div className="flex items-start space-x-3">
                            <Avatar>
                              <AvatarImage src={review.avatar || "/placeholder.svg"} />
                              <AvatarFallback>{review.name[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h5 className="font-semibold">{review.name}</h5>
                                <span className="text-sm text-muted-foreground">{review.date}</span>
                              </div>
                              <div className="flex items-center space-x-1 mb-2">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                              <p className="text-muted-foreground text-sm">{review.comment}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Booking Sidebar */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card className="sticky top-24">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="h-5 w-5 text-primary" />
                      <span className="text-2xl font-bold text-foreground">
                        ₹{mockPackage.price.min.toLocaleString()} - ₹{mockPackage.price.max.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">per person</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Travel Date</label>
                    <Input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Number of Travelers</label>
                    <Select value={travelers} onValueChange={setTravelers}>
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Person</SelectItem>
                        <SelectItem value="2">2 People</SelectItem>
                        <SelectItem value="3">3 People</SelectItem>
                        <SelectItem value="4">4 People</SelectItem>
                        <SelectItem value="5+">5+ People</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Book Now</Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    Send Inquiry
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  Free cancellation up to 24 hours before departure
                </div>
              </CardContent>
            </Card>

            {/* Operator Card */}
            <Card>
              <CardHeader>
                <CardTitle>Tour Operator</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-3">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={mockPackage.operator.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{mockPackage.operator.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-semibold">{mockPackage.operator.name}</h4>
                    <div className="flex items-center space-x-1 mb-2">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{mockPackage.operator.rating}</span>
                      <span className="text-sm text-muted-foreground">• {mockPackage.operator.experience}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {mockPackage.operator.packages} packages available
                    </p>
                    <div className="space-y-2">
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                      <Button variant="outline" size="sm" className="w-full bg-transparent">
                        <Mail className="h-4 w-4 mr-2" />
                        Send Message
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
