"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Package,
  Calendar,
  DollarSign,
  Star,
  TrendingUp,
  Eye,
  Edit,
  Trash2,
  Plus,
  Settings,
  Bell,
  Search,
  Filter,
  MoreHorizontal,
  Clock,
  Phone,
  Mail,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

// Mock operator data
const mockOperator = {
  id: 1,
  name: "Himalayan Tours",
  contactPerson: "Rajesh Kumar",
  email: "info@himalayantours.com",
  phone: "+91 98765 43210",
  avatar: "/tour-operator.jpg",
  rating: 4.9,
  totalPackages: 12,
  activeBookings: 28,
  totalRevenue: 450000,
  monthlyRevenue: 85000,
}

const mockStats = {
  totalBookings: 156,
  activePackages: 12,
  totalRevenue: 450000,
  averageRating: 4.9,
  monthlyGrowth: 15.2,
  conversionRate: 12.5,
}

const mockPackages = [
  {
    id: 1,
    title: "Kedarnath Yatra Bus Tour",
    status: "active",
    bookings: 45,
    revenue: 675000,
    rating: 4.8,
    price: { min: 12000, max: 18000 },
    duration: "5 Days",
    lastUpdated: "2024-01-15",
  },
  {
    id: 2,
    title: "Badrinath Dham Yatra",
    status: "active",
    bookings: 32,
    revenue: 480000,
    rating: 4.7,
    price: { min: 15000, max: 25000 },
    duration: "6 Days",
    lastUpdated: "2024-01-10",
  },
  {
    id: 3,
    title: "Char Dham Complete Tour",
    status: "draft",
    bookings: 0,
    revenue: 0,
    rating: 0,
    price: { min: 35000, max: 50000 },
    duration: "12 Days",
    lastUpdated: "2024-01-08",
  },
]

const mockBookings = [
  {
    id: 1,
    customerName: "Priya Sharma",
    packageTitle: "Kedarnath Yatra Bus Tour",
    bookingDate: "2024-01-20",
    travelDate: "2024-02-15",
    status: "confirmed",
    amount: 36000,
    travelers: 2,
  },
  {
    id: 2,
    customerName: "Amit Patel",
    packageTitle: "Badrinath Dham Yatra",
    bookingDate: "2024-01-18",
    travelDate: "2024-03-10",
    status: "pending",
    amount: 45000,
    travelers: 3,
  },
  {
    id: 3,
    customerName: "Rajesh Kumar",
    packageTitle: "Kedarnath Yatra Bus Tour",
    bookingDate: "2024-01-15",
    travelDate: "2024-01-25",
    status: "completed",
    amount: 30000,
    travelers: 2,
  },
]

const mockInquiries = [
  {
    id: 1,
    customerName: "Sunita Devi",
    email: "sunita@email.com",
    phone: "+91 98765 43211",
    packageTitle: "Kedarnath Yatra Bus Tour",
    message: "I want to book this package for 4 people in March. Can you provide group discount?",
    date: "2024-01-22",
    status: "new",
  },
  {
    id: 2,
    customerName: "Vikram Singh",
    email: "vikram@email.com",
    phone: "+91 98765 43212",
    packageTitle: "Badrinath Dham Yatra",
    message: "Is helicopter service available for elderly people?",
    date: "2024-01-21",
    status: "replied",
  },
]

export default function OperatorDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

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
              <Badge variant="secondary" className="ml-2">
                Operator
              </Badge>
            </Link>

            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm" className="bg-transparent">
                <Bell className="h-4 w-4" />
              </Button>
              <Link href="/post-package">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Package
                </Button>
              </Link>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Avatar className="w-6 h-6 mr-2">
                      <AvatarImage src={mockOperator.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{mockOperator.name[0]}</AvatarFallback>
                    </Avatar>
                    {mockOperator.contactPerson}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/profile" className="flex items-center">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>Logout</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {mockOperator.contactPerson}</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="packages">Packages</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="inquiries">Inquiries</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{mockStats.totalRevenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">
                    <TrendingUp className="h-3 w-3 inline mr-1" />+{mockStats.monthlyGrowth}% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.totalBookings}</div>
                  <p className="text-xs text-muted-foreground">{mockStats.conversionRate}% conversion rate</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Active Packages</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.activePackages}</div>
                  <p className="text-xs text-muted-foreground">3 packages need updates</p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
                  <Star className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{mockStats.averageRating}</div>
                  <p className="text-xs text-muted-foreground">Based on 156 reviews</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription>Latest customer bookings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockBookings.slice(0, 3).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{booking.customerName}</p>
                          <p className="text-sm text-muted-foreground">{booking.packageTitle}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{booking.amount.toLocaleString()}</p>
                          <Badge
                            variant={
                              booking.status === "confirmed"
                                ? "default"
                                : booking.status === "pending"
                                  ? "secondary"
                                  : "outline"
                            }
                            className={
                              booking.status === "confirmed"
                                ? "bg-green-500"
                                : booking.status === "completed"
                                  ? "bg-blue-500"
                                  : ""
                            }
                          >
                            {booking.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle>Top Performing Packages</CardTitle>
                  <CardDescription>Your best packages this month</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockPackages.slice(0, 3).map((pkg) => (
                      <div key={pkg.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-foreground">{pkg.title}</p>
                          <p className="text-sm text-muted-foreground">{pkg.bookings} bookings</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">₹{pkg.revenue.toLocaleString()}</p>
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{pkg.rating}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="packages" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">My Packages</h2>
                <p className="text-muted-foreground">Manage your tour packages</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input placeholder="Search packages..." className="pl-10 w-64" />
                </div>
                <Button variant="outline" className="bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
                <Link href="/post-package">
                  <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Package
                  </Button>
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockPackages.map((pkg) => (
                <Card key={pkg.id} className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{pkg.title}</CardTitle>
                        <CardDescription className="flex items-center space-x-4 mt-2">
                          <span className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{pkg.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <DollarSign className="h-3 w-3" />
                            <span>
                              ₹{pkg.price.min.toLocaleString()}-₹{pkg.price.max.toLocaleString()}
                            </span>
                          </span>
                        </CardDescription>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="outline" size="sm" className="bg-transparent">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="h-4 w-4 mr-2" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Status</span>
                        <Badge
                          variant={pkg.status === "active" ? "default" : "secondary"}
                          className={pkg.status === "active" ? "bg-green-500" : ""}
                        >
                          {pkg.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Bookings</span>
                        <span className="font-medium">{pkg.bookings}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Revenue</span>
                        <span className="font-medium">₹{pkg.revenue.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Rating</span>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{pkg.rating || "N/A"}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Last Updated</span>
                        <span className="text-sm">{pkg.lastUpdated}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Bookings</h2>
                <p className="text-muted-foreground">Manage customer bookings</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input placeholder="Search bookings..." className="pl-10 w-64" />
                </div>
                <Button variant="outline" className="bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <Card className="bg-card border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Package</TableHead>
                    <TableHead>Travel Date</TableHead>
                    <TableHead>Travelers</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{booking.customerName}</p>
                          <p className="text-sm text-muted-foreground">Booked on {booking.bookingDate}</p>
                        </div>
                      </TableCell>
                      <TableCell>{booking.packageTitle}</TableCell>
                      <TableCell>{booking.travelDate}</TableCell>
                      <TableCell>{booking.travelers}</TableCell>
                      <TableCell>₹{booking.amount.toLocaleString()}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            booking.status === "confirmed"
                              ? "default"
                              : booking.status === "pending"
                                ? "secondary"
                                : "outline"
                          }
                          className={
                            booking.status === "confirmed"
                              ? "bg-green-500"
                              : booking.status === "completed"
                                ? "bg-blue-500"
                                : ""
                          }
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="bg-transparent">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Contact Customer</DropdownMenuItem>
                            <DropdownMenuItem>Update Status</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="inquiries" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-foreground">Customer Inquiries</h2>
                <p className="text-muted-foreground">Respond to customer questions</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                  <Input placeholder="Search inquiries..." className="pl-10 w-64" />
                </div>
                <Button variant="outline" className="bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {mockInquiries.map((inquiry) => (
                <Card key={inquiry.id} className="bg-card border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{inquiry.customerName}</CardTitle>
                        <CardDescription className="flex items-center space-x-4 mt-1">
                          <span className="flex items-center space-x-1">
                            <Mail className="h-3 w-3" />
                            <span>{inquiry.email}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Phone className="h-3 w-3" />
                            <span>{inquiry.phone}</span>
                          </span>
                        </CardDescription>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={inquiry.status === "new" ? "default" : "secondary"}
                          className={inquiry.status === "new" ? "bg-orange-500" : "bg-green-500"}
                        >
                          {inquiry.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{inquiry.date}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">Package Interested In:</p>
                        <p className="font-medium">{inquiry.packageTitle}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground mb-1">Message:</p>
                        <p className="text-sm">{inquiry.message}</p>
                      </div>
                      <div className="flex space-x-2 pt-2">
                        <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                          Reply
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          <Phone className="h-4 w-4 mr-2" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline" className="bg-transparent">
                          Mark as Read
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Analytics & Reports</h2>
              <p className="text-muted-foreground">Track your business performance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Monthly Revenue</CardTitle>
                  <CardDescription>Revenue trend over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">
                    ₹{mockOperator.monthlyRevenue.toLocaleString()}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4 inline mr-1 text-green-500" />
                    +15.2% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Booking Conversion</CardTitle>
                  <CardDescription>Inquiry to booking rate</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">12.5%</div>
                  <p className="text-sm text-muted-foreground">
                    <TrendingUp className="h-4 w-4 inline mr-1 text-green-500" />
                    +2.1% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Customer Satisfaction</CardTitle>
                  <CardDescription>Average rating from reviews</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary mb-2">4.9</div>
                  <p className="text-sm text-muted-foreground">
                    <Star className="h-4 w-4 inline mr-1 text-yellow-500" />
                    Based on 156 reviews
                  </p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Package Performance</CardTitle>
                <CardDescription>Compare your packages by bookings and revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPackages.map((pkg) => (
                    <div key={pkg.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h4 className="font-medium">{pkg.title}</h4>
                        <p className="text-sm text-muted-foreground">{pkg.duration}</p>
                      </div>
                      <div className="flex items-center space-x-8">
                        <div className="text-center">
                          <p className="text-2xl font-bold">{pkg.bookings}</p>
                          <p className="text-xs text-muted-foreground">Bookings</p>
                        </div>
                        <div className="text-center">
                          <p className="text-2xl font-bold">₹{pkg.revenue.toLocaleString()}</p>
                          <p className="text-xs text-muted-foreground">Revenue</p>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center space-x-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-lg font-bold">{pkg.rating || "N/A"}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">Rating</p>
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
    </div>
  )
}
