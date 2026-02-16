import { Search, Clock, DollarSign, Star, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header / Navbar */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">O</span>
              </div>
              <span className="text-xl font-bold text-foreground">OGOD</span>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <form action="/search" method="GET" className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  name="q"
                  placeholder="Search tours by destination, temple, or operator..."
                  className="pl-10 bg-card border-border"
                />
              </form>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="outline" className="hidden sm:flex bg-transparent">
                  Login
                </Button>
              </Link>
              <Link href="/post-package">
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Post a Package</Button>
              </Link>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-4">
            <form action="/search" method="GET" className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                name="q"
                placeholder="Search tours by destination, temple, or operator..."
                className="pl-10 bg-card border-border"
              />
            </form>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-accent/10 py-20">
        <div className="absolute inset-0 bg-[url('/beautiful-golden-temple-at-sunrise.jpg')] bg-cover bg-center opacity-20"></div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Discover Temple Tour Packages from Trusted Operators
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">Compare, Connect, and Book with ease.</p>

          {/* Search Filters */}
          <div className="bg-card/80 backdrop-blur rounded-lg p-6 max-w-4xl mx-auto shadow-lg border border-border">
            <form action="/search" method="GET" className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select name="destination">
                <SelectTrigger className="bg-background border-border">
                  <SelectValue placeholder="Temple / Destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="kedarnath">Kedarnath</SelectItem>
                  <SelectItem value="tirupati">Tirupati</SelectItem>
                  <SelectItem value="golden-temple">Golden Temple</SelectItem>
                  <SelectItem value="vaishno-devi">Vaishno Devi</SelectItem>
                  <SelectItem value="badrinath">Badrinath</SelectItem>
                </SelectContent>
              </Select>

              <Select name="duration">
                <SelectTrigger className="bg-background border-border">
                  <SelectValue placeholder="Duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-day">1 Day</SelectItem>
                  <SelectItem value="2-5-days">2-5 Days</SelectItem>
                  <SelectItem value="7-plus-days">7+ Days</SelectItem>
                </SelectContent>
              </Select>

              <Select name="budget">
                <SelectTrigger className="bg-background border-border">
                  <SelectValue placeholder="Budget" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="under-5000">Under ₹5,000</SelectItem>
                  <SelectItem value="5000-15000">₹5,000 - ₹15,000</SelectItem>
                  <SelectItem value="15000-30000">₹15,000 - ₹30,000</SelectItem>
                  <SelectItem value="above-30000">Above ₹30,000</SelectItem>
                </SelectContent>
              </Select>

              <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Find Packages
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Featured Packages Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Popular Temple Tour Packages</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {/* Package Card 1 */}
            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src="/kedarnath-temple-mountain-view.jpg"
                    alt="Kedarnath Yatra"
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">Popular</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold text-card-foreground mb-2">
                  Kedarnath Yatra Bus Tour
                </CardTitle>
                <CardDescription className="text-muted-foreground mb-3">
                  5-day spiritual journey to Lord Shiva's abode with comfortable accommodation
                </CardDescription>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">₹12,000 - ₹18,000</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">5 Days</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Himalayan Tours</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">4.8</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">View Details</Button>
              </CardFooter>
            </Card>

            {/* Package Card 2 */}
            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src="/tirupati-temple-golden-architecture.jpg"
                    alt="Tirupati Darshan"
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Best Value</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold text-card-foreground mb-2">
                  Tirupati Balaji Darshan
                </CardTitle>
                <CardDescription className="text-muted-foreground mb-3">
                  2-day blessed journey with VIP darshan and comfortable stay
                </CardDescription>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">₹8,000 - ₹15,000</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">2 Days</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Divine Travels</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">4.9</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">View Details</Button>
              </CardFooter>
            </Card>

            {/* Package Card 3 */}
            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src="/golden-temple-amritsar-peaceful-evening.jpg"
                    alt="Golden Temple Tour"
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold text-card-foreground mb-2">
                  Golden Temple Amritsar
                </CardTitle>
                <CardDescription className="text-muted-foreground mb-3">
                  3-day peaceful pilgrimage with langar experience and city tour
                </CardDescription>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">₹6,000 - ₹12,000</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">3 Days</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Punjab Tours</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">4.7</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">View Details</Button>
              </CardFooter>
            </Card>

            {/* Package Card 4 */}
            <Card className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <div className="relative">
                  <img
                    src="/vaishno-devi-temple-mountain-pilgrimage.jpg"
                    alt="Vaishno Devi Yatra"
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-2 right-2 bg-accent text-accent-foreground">Trending</Badge>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-lg font-semibold text-card-foreground mb-2">Vaishno Devi Yatra</CardTitle>
                <CardDescription className="text-muted-foreground mb-3">
                  4-day divine journey with helicopter option and guided trek
                </CardDescription>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4 text-primary" />
                    <span className="font-semibold text-foreground">₹10,000 - ₹25,000</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">4 Days</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Mata Tours</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">4.6</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">View Details</Button>
              </CardFooter>
            </Card>
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <Link href="/search">
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                View All Packages
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Trusted Operators</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-muted-foreground">Happy Pilgrims</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Sacred Destinations</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">4.8★</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-accent/10 text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Are you a Tour Operator? Post Your Temple Packages for Free & Reach Thousands of Pilgrims!
          </h2>
          <Link href="/post-package">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Post a Package
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 mb-4">
            <Link href="/about" className="hover:text-primary transition-colors">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-primary transition-colors">
              Contact
            </Link>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy Policy
            </Link>
          </div>
          <div className="flex justify-center space-x-6 mb-4">
            {/* Social Media Links - Placeholder for actual icons */}
            <a href="#" className="hover:text-primary transition-colors">
              Facebook
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Instagram
            </a>
          </div>
          <p className="text-sm text-pretty">
            We connect travelers with verified temple tour operators. We do not operate tours ourselves.
          </p>
        </div>
      </footer>
    </div>
  )
}
