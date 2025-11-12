"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Users, DollarSign, CheckCircle, AlertCircle, Settings, MoreVertical, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")

  // Mock analytics data
  const stats = {
    totalUsers: 2847,
    activeGuides: 156,
    totalBookings: 5234,
    totalRevenue: 487250,
    pendingVerifications: 23,
    disputedBookings: 5,
  }

  const revenueData = [
    { month: "Jan", revenue: 32000, bookings: 240 },
    { month: "Feb", revenue: 38000, bookings: 280 },
    { month: "Mar", revenue: 42000, bookings: 320 },
    { month: "Apr", revenue: 45000, bookings: 350 },
    { month: "May", revenue: 52000, bookings: 420 },
    { month: "Jun", revenue: 58000, bookings: 480 },
  ]

  const categoryData = [
    { name: "Adventure", value: 35, fill: "#ff6b6b" },
    { name: "Food", value: 28, fill: "#4ecdc4" },
    { name: "Wellness", value: 22, fill: "#95e1d3" },
    { name: "Culture", value: 15, fill: "#ffd93d" },
  ]

  const guides = [
    {
      id: 1,
      name: "Alex Mountain",
      email: "alex@example.com",
      experiences: 45,
      rating: 4.8,
      status: "verified",
      revenue: 12500,
    },
    {
      id: 2,
      name: "Maria Chef",
      email: "maria@example.com",
      experiences: 32,
      rating: 4.9,
      status: "verified",
      revenue: 9800,
    },
    {
      id: 3,
      name: "Zen Master",
      email: "zen@example.com",
      experiences: 28,
      rating: 4.7,
      status: "pending",
      revenue: 7200,
    },
    {
      id: 4,
      name: "Photo Pro",
      email: "photo@example.com",
      experiences: 18,
      rating: 4.6,
      status: "verified",
      revenue: 5400,
    },
  ]

  const bookings = [
    {
      id: "BK-001",
      user: "John Doe",
      experience: "Mountain Hiking",
      guide: "Alex Mountain",
      date: "2025-11-15",
      amount: 267,
      status: "completed",
    },
    {
      id: "BK-002",
      user: "Sarah Smith",
      experience: "Local Food Tour",
      guide: "Maria Chef",
      date: "2025-11-20",
      amount: 195,
      status: "confirmed",
    },
    {
      id: "BK-003",
      user: "Mike Johnson",
      experience: "Beach Yoga",
      guide: "Zen Master",
      date: "2025-11-25",
      amount: 135,
      status: "pending",
    },
    {
      id: "BK-004",
      user: "Emma Wilson",
      experience: "City Photography",
      guide: "Photo Pro",
      date: "2025-11-18",
      amount: 165,
      status: "disputed",
    },
  ]

  const verifications = [
    {
      id: 1,
      guide: "Alex Mountain",
      type: "guide_verification",
      status: "pending",
      submittedDate: "2025-11-10",
    },
    {
      id: 2,
      guide: "Maria Chef",
      type: "experience_verification",
      status: "approved",
      submittedDate: "2025-11-08",
    },
    {
      id: 3,
      guide: "Zen Master",
      type: "guide_verification",
      status: "pending",
      submittedDate: "2025-11-12",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      verified: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      completed: "bg-blue-100 text-blue-800",
      confirmed: "bg-green-100 text-green-800",
      disputed: "bg-red-100 text-red-800",
      approved: "bg-green-100 text-green-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
              <p className="text-lg text-muted-foreground">Platform management and analytics</p>
            </div>
            <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-muted-foreground">Total Users</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.totalUsers.toLocaleString()}</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Users className="w-5 h-5 text-green-600" />
                <p className="text-sm text-muted-foreground">Active Guides</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.activeGuides}</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-purple-600" />
                <p className="text-sm text-muted-foreground">Total Bookings</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.totalBookings.toLocaleString()}</p>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <DollarSign className="w-5 h-5 text-yellow-600" />
                <p className="text-sm text-muted-foreground">Total Revenue</p>
              </div>
              <p className="text-3xl font-bold text-foreground">${(stats.totalRevenue / 1000).toFixed(0)}K</p>
            </Card>

            <Card className="p-6 border-yellow-200 bg-yellow-50">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-5 h-5 text-yellow-600" />
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
              <p className="text-3xl font-bold text-yellow-600">{stats.pendingVerifications}</p>
            </Card>

            <Card className="p-6 border-red-200 bg-red-50">
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <p className="text-sm text-muted-foreground">Disputed</p>
              </div>
              <p className="text-3xl font-bold text-red-600">{stats.disputedBookings}</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="analytics" className="mb-8">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="guides">Guides</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="verifications">Verifications</TabsTrigger>
              <TabsTrigger value="disputes">Disputes</TabsTrigger>
            </TabsList>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-8">
              {/* Revenue Chart */}
              <Card className="p-6">
                <h2 className="text-2xl font-bold text-foreground mb-6">Revenue & Bookings Trend</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Legend />
                    <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#10b981" name="Revenue ($)" />
                    <Line yAxisId="right" type="monotone" dataKey="bookings" stroke="#3b82f6" name="Bookings" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Category Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Experiences by Category</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label
                        outerRadius={80}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Platform Metrics</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <span className="text-muted-foreground">Average Booking Value</span>
                      <span className="font-bold text-foreground">$93.12</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <span className="text-muted-foreground">Completion Rate</span>
                      <span className="font-bold text-green-600">94.2%</span>
                    </div>
                    <div className="flex items-center justify-between pb-4 border-b border-border">
                      <span className="text-muted-foreground">Average Rating</span>
                      <span className="font-bold text-foreground">4.7/5.0</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Customer Satisfaction</span>
                      <span className="font-bold text-green-600">96.8%</span>
                    </div>
                  </div>
                </Card>
              </div>
            </TabsContent>

            {/* Guides Tab */}
            <TabsContent value="guides" className="space-y-4">
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search guides..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                  Add Guide
                </Button>
              </div>

              {guides.map((guide) => (
                <Card key={guide.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{guide.name}</h3>
                        <Badge className={getStatusColor(guide.status)}>
                          {guide.status.charAt(0).toUpperCase() + guide.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{guide.email}</p>
                      <div className="flex gap-6 text-sm">
                        <span className="text-muted-foreground">
                          <span className="font-semibold text-foreground">{guide.experiences}</span> experiences
                        </span>
                        <span className="text-muted-foreground">
                          Rating: <span className="font-semibold text-foreground">{guide.rating}</span>
                        </span>
                        <span className="text-muted-foreground">
                          Revenue:{" "}
                          <span className="font-semibold text-foreground">${guide.revenue.toLocaleString()}</span>
                        </span>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-muted rounded-lg transition">
                      <MoreVertical className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* Bookings Tab */}
            <TabsContent value="bookings" className="space-y-4">
              <div className="flex gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input placeholder="Search bookings..." className="pl-10" />
                </div>
              </div>

              {bookings.map((booking) => (
                <Card key={booking.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{booking.id}</h3>
                        <Badge className={getStatusColor(booking.status)}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">User</p>
                          <p className="font-semibold text-foreground">{booking.user}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Experience</p>
                          <p className="font-semibold text-foreground">{booking.experience}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Guide</p>
                          <p className="font-semibold text-foreground">{booking.guide}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Date</p>
                          <p className="font-semibold text-foreground">{booking.date}</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-foreground">${booking.amount}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* Verifications Tab */}
            <TabsContent value="verifications" className="space-y-4">
              {verifications.map((verification) => (
                <Card key={verification.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{verification.guide}</h3>
                        <Badge className={getStatusColor(verification.status)}>
                          {verification.status.charAt(0).toUpperCase() + verification.status.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex gap-6 text-sm">
                        <span className="text-muted-foreground">
                          Type:{" "}
                          <span className="font-semibold text-foreground">{verification.type.replace(/_/g, " ")}</span>
                        </span>
                        <span className="text-muted-foreground">
                          Submitted: <span className="font-semibold text-foreground">{verification.submittedDate}</span>
                        </span>
                      </div>
                    </div>
                    {verification.status === "pending" && (
                      <div className="flex gap-2">
                        <Button variant="outline" className="bg-transparent">
                          Reject
                        </Button>
                        <Button className="bg-green-600 hover:bg-green-700">Approve</Button>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* Disputes Tab */}
            <TabsContent value="disputes" className="space-y-4">
              {bookings
                .filter((b) => b.status === "disputed")
                .map((booking) => (
                  <Card key={booking.id} className="p-6 border-red-200 bg-red-50">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{booking.id}</h3>
                          <Badge className="bg-red-100 text-red-800">Disputed</Badge>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-muted-foreground">User</p>
                            <p className="font-semibold text-foreground">{booking.user}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Experience</p>
                            <p className="font-semibold text-foreground">{booking.experience}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Guide</p>
                            <p className="font-semibold text-foreground">{booking.guide}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Amount</p>
                            <p className="font-semibold text-foreground">${booking.amount}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" className="bg-transparent">
                          Investigate
                        </Button>
                        <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                          Resolve
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
