"use client"

import { useState } from "react"
import Link from "next/link"
import { Phone, MapPin, Calendar, Settings, Heart, Package, Star, Edit } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

// Mock user data
const mockUser = {
  id: 1,
  name: "Rajesh Kumar",
  email: "rajesh.kumar@email.com",
  phone: "+91 98765 43210",
  location: "Delhi, India",
  joinDate: "January 2024",
  avatar: "/male-traveler.png",
  type: "traveler",
  stats: {
    bookings: 5,
    reviews: 3,
    wishlist: 8,
  },
}

const mockBookings = [
  {
    id: 1,
    title: "Kedarnath Yatra Bus Tour",
    operator: "Himalayan Tours",
    date: "2024-03-15",
    status: "completed",
    price: 15000,
    image: "/kedarnath-temple-mountain-view.jpg",
  },
  {
    id: 2,
    title: "Tirupati Balaji Darshan",
    operator: "Divine Travels",
    date: "2024-04-20",
    status: "upcoming",
    price: 12000,
    image: "/tirupati-temple-golden-architecture.jpg",
  },
]

const mockWishlist = [
  {
    id: 3,
    title: "Golden Temple Amritsar",
    operator: "Punjab Tours",
    price: { min: 6000, max: 12000 },
    rating: 4.7,
    image: "/golden-temple-amritsar-peaceful-evening.jpg",
  },
  {
    id: 4,
    title: "Vaishno Devi Yatra",
    operator: "Mata Tours",
    price: { min: 10000, max: 25000 },
    rating: 4.6,
    image: "/vaishno-devi-temple-mountain-pilgrimage.jpg",
  },
]

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: mockUser.name,
    email: mockUser.email,
    phone: mockUser.phone,
    location: mockUser.location,
  })

  const handleSave = () => {
    console.log("[v0] Saving profile data:", profileData)
    setIsEditing(false)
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
              <Button variant="outline" className="bg-transparent">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Link href="/post-package">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Post a Package</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Profile Sidebar */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border">
              <CardContent className="p-6 text-center">
                <Avatar className="w-24 h-24 mx-auto mb-4">
                  <AvatarImage src={mockUser.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-2xl">{mockUser.name[0]}</AvatarFallback>
                </Avatar>

                {isEditing ? (
                  <div className="space-y-3">
                    <Input
                      value={profileData.name}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
                      className="text-center"
                    />
                    <Input
                      value={profileData.email}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
                      className="text-center"
                    />
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
                      className="text-center"
                    />
                    <Input
                      value={profileData.location}
                      onChange={(e) => setProfileData((prev) => ({ ...prev, location: e.target.value }))}
                      className="text-center"
                    />
                    <div className="flex space-x-2">
                      <Button onClick={handleSave} size="sm" className="flex-1">
                        Save
                      </Button>
                      <Button onClick={() => setIsEditing(false)} variant="outline" size="sm" className="flex-1">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h2 className="text-xl font-bold text-foreground mb-1">{profileData.name}</h2>
                    <p className="text-muted-foreground mb-2">{profileData.email}</p>
                    <div className="space-y-2 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center justify-center space-x-1">
                        <Phone className="h-4 w-4" />
                        <span>{profileData.phone}</span>
                      </div>
                      <div className="flex items-center justify-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{profileData.location}</span>
                      </div>
                      <div className="flex items-center justify-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Joined {mockUser.joinDate}</span>
                      </div>
                    </div>
                    <Button onClick={() => setIsEditing(true)} variant="outline" size="sm" className="w-full">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card className="bg-card border-border mt-6">
              <CardHeader>
                <CardTitle className="text-lg">Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Package className="h-4 w-4 text-primary" />
                    <span className="text-sm">Bookings</span>
                  </div>
                  <Badge variant="secondary">{mockUser.stats.bookings}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm">Reviews</span>
                  </div>
                  <Badge variant="secondary">{mockUser.stats.reviews}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Heart className="h-4 w-4 text-red-500" />
                    <span className="text-sm">Wishlist</span>
                  </div>
                  <Badge variant="secondary">{mockUser.stats.wishlist}</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="bookings" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="bookings">My Bookings</TabsTrigger>
                <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="bookings" className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-6">My Bookings</h3>
                  <div className="space-y-4">
                    {mockBookings.map((booking) => (
                      <Card key={booking.id} className="bg-card border-border">
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <img
                              src={booking.image || "/placeholder.svg"}
                              alt={booking.title}
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h4 className="text-lg font-semibold text-foreground">{booking.title}</h4>
                                  <p className="text-muted-foreground">{booking.operator}</p>
                                </div>
                                <Badge
                                  variant={booking.status === "completed" ? "default" : "secondary"}
                                  className={booking.status === "completed" ? "bg-green-500" : ""}
                                >
                                  {booking.status}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between">
                                <div className="text-sm text-muted-foreground">
                                  <Calendar className="h-4 w-4 inline mr-1" />
                                  {booking.date}
                                </div>
                                <div className="text-lg font-semibold text-primary">
                                  ₹{booking.price.toLocaleString()}
                                </div>
                              </div>
                              <div className="mt-4 flex space-x-2">
                                <Button size="sm" variant="outline">
                                  View Details
                                </Button>
                                {booking.status === "completed" && (
                                  <Button size="sm" variant="outline">
                                    Write Review
                                  </Button>
                                )}
                                {booking.status === "upcoming" && (
                                  <Button size="sm" variant="outline">
                                    Modify Booking
                                  </Button>
                                )}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="wishlist" className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-6">My Wishlist</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {mockWishlist.map((item) => (
                      <Card key={item.id} className="bg-card border-border hover:shadow-lg transition-shadow">
                        <CardHeader className="p-0">
                          <div className="relative">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.title}
                              className="w-full h-48 object-cover rounded-t-lg"
                            />
                            <Button size="sm" variant="outline" className="absolute top-2 right-2 bg-background/80">
                              <Heart className="h-4 w-4 fill-red-500 text-red-500" />
                            </Button>
                          </div>
                        </CardHeader>
                        <CardContent className="p-4">
                          <CardTitle className="text-lg font-semibold text-card-foreground mb-2">
                            {item.title}
                          </CardTitle>
                          <div className="flex items-center justify-between mb-4">
                            <div className="text-sm text-muted-foreground">{item.operator}</div>
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{item.rating}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="text-lg font-semibold text-primary">
                              ₹{item.price.min.toLocaleString()} - ₹{item.price.max.toLocaleString()}
                            </div>
                            <Button size="sm">Book Now</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-6">My Reviews</h3>
                  <div className="text-center py-12">
                    <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h4 className="text-lg font-semibold text-foreground mb-2">No reviews yet</h4>
                    <p className="text-muted-foreground mb-4">Complete your first booking to leave a review</p>
                    <Link href="/search">
                      <Button>Browse Packages</Button>
                    </Link>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
