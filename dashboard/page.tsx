"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, User, Clock, CheckCircle, AlertCircle, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useAccount, useWriteContract } from "wagmi"
import { NESTLY_ESCROW_CONTRACT_ADDRESS, NESTLY_ESCROW_ABI } from "@/lib/contracts"

export default function DashboardPage() {
  const { address, isConnected } = useAccount()
  const [isAuthenticated, setIsAuthenticated] = useState(true) // This should be derived from isConnected

  const { writeContract } = useWriteContract()

  // Mock bookings data
  const bookings = [
    {
      id: 1,
      contractBookingId: 0, // Placeholder for actual contract booking ID
      title: "Mountain Hiking Adventure",
      guide: "Alex Mountain",
      date: "2025-11-15",
      time: "09:00 AM",
      location: "Colorado",
      price: 267,
      status: "confirmed",
      image: "/mountain-hiking-adventure-scenic.jpg",
      escrowStatus: "held",
    },
    {
      id: 2,
      contractBookingId: 1, // Placeholder for actual contract booking ID
      title: "Local Food Tour",
      guide: "Maria Chef",
      date: "2025-12-01",
      time: "02:00 PM",
      location: "Italy",
      price: 195,
      status: "pending",
      image: "/local-food-tour-street-market.jpg",
      escrowStatus: "pending",
    },
    {
      id: 3,
      contractBookingId: 2, // Placeholder for actual contract booking ID
      title: "Beach Sunset Yoga",
      guide: "Zen Master",
      date: "2025-10-30",
      time: "05:00 PM",
      location: "Bali",
      price: 135,
      status: "completed",
      image: "/beach-sunset-yoga-meditation.jpg",
      escrowStatus: "released",
    },
  ]

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      confirmed: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      completed: "bg-blue-100 text-blue-800",
      cancelled: "bg-red-100 text-red-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  const getEscrowStatusIcon = (status: string) => {
    if (status === "held") return <AlertCircle className="w-4 h-4 text-yellow-600" />
    if (status === "released") return <CheckCircle className="w-4 h-4 text-green-600" />
    return <Clock className="w-4 h-4 text-blue-600" />
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">My Dashboard</h1>
            <p className="text-lg text-muted-foreground">Manage your bookings and escrow payments</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Bookings</p>
              <p className="text-3xl font-bold text-foreground">{bookings.length}</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Confirmed</p>
              <p className="text-3xl font-bold text-green-600">
                {bookings.filter((b) => b.status === "confirmed").length}
              </p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">In Escrow</p>
              <p className="text-3xl font-bold text-yellow-600">
                ${bookings.filter((b) => b.escrowStatus === "held").reduce((sum, b) => sum + b.price, 0)}
              </p>
            </Card>
            <Card className="p-6">
              <p className="text-sm text-muted-foreground mb-2">Total Spent</p>
              <p className="text-3xl font-bold text-blue-600">${bookings.reduce((sum, b) => sum + b.price, 0)}</p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Bookings</TabsTrigger>
              <TabsTrigger value="confirmed">Confirmed</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="escrow">Escrow Status</TabsTrigger>
            </TabsList>

            {/* All Bookings */}
            <TabsContent value="all" className="space-y-4">
              {bookings.map((booking) => (
                <Card key={booking.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="md:w-48 h-48 md:h-auto bg-muted overflow-hidden flex-shrink-0">
                      <img
                        src={booking.image || "/placeholder.svg"}
                        alt={booking.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{booking.title}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="w-4 h-4" />
                                {booking.guide}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                {booking.location}
                              </div>
                            </div>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                          </Badge>
                        </div>

                        <div className="flex items-center gap-6 text-sm mb-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            {booking.date}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            {booking.time}
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            {getEscrowStatusIcon(booking.escrowStatus)}
                            {booking.escrowStatus.charAt(0).toUpperCase() + booking.escrowStatus.slice(1)}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div>
                          <p className="text-sm text-muted-foreground">Total Amount</p>
                          <p className="text-2xl font-bold text-foreground">${booking.price}</p>
                        </div>
                        <div className="flex gap-2">
                          {booking.status === "confirmed" && booking.escrowStatus === "held" && (
                            <>
                              <Button
                                variant="outline"
                                onClick={() => handleRaiseDispute(booking.contractBookingId)}
                                className="text-red-600 border-red-600 hover:bg-red-50"
                              >
                                Raise Dispute
                              </Button>
                              <Button
                                onClick={() => handleCompleteBooking(booking.contractBookingId)}
                                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                              >
                                Complete Booking
                              </Button>
                            </>
                          )}
                          <Link href={`/booking/${booking.id}`}>
                            <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                              View Details
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* Confirmed Bookings */}
            <TabsContent value="confirmed" className="space-y-4">
              {bookings
                .filter((b) => b.status === "confirmed")
                .map((booking) => (
                  <Card key={booking.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{booking.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {booking.date} at {booking.time}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-green-600">${booking.price}</p>
                        <Badge className="bg-green-100 text-green-800 mt-2">Confirmed</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
            </TabsContent>

            {/* Completed Bookings */}
            <TabsContent value="completed" className="space-y-4">
              {bookings
                .filter((b) => b.status === "completed")
                .map((booking) => (
                  <Card key={booking.id} className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{booking.title}</h3>
                        <p className="text-sm text-muted-foreground">{booking.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">${booking.price}</p>
                        <Badge className="bg-blue-100 text-blue-800 mt-2">Completed</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
            </TabsContent>

            {/* Escrow Status */}
            <TabsContent value="escrow" className="space-y-4">
              <Card className="p-6 bg-blue-50 border border-blue-200">
                <h3 className="font-semibold text-blue-900 mb-4">How Escrow Works</h3>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start gap-2">
                    <span className="font-bold">1.</span>
                    <span>Your payment is held securely in escrow when you book</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">2.</span>
                    <span>After the experience is completed, funds are released to the guide</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold">3.</span>
                    <span>If there's a dispute, our team will mediate and resolve it</span>
                  </li>
                </ul>
              </Card>

              {bookings.map((booking) => (
                <Card key={booking.id} className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-foreground">{booking.title}</h3>
                    <Badge
                      className={
                        booking.escrowStatus === "held"
                          ? "bg-yellow-100 text-yellow-800"
                          : booking.escrowStatus === "released"
                            ? "bg-green-100 text-green-800"
                            : "bg-blue-100 text-blue-800"
                      }
                    >
                      {booking.escrowStatus.charAt(0).toUpperCase() + booking.escrowStatus.slice(1)}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Amount in Escrow</span>
                    <span className="font-bold text-foreground">${booking.price}</span>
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
