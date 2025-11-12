"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle, Clock, AlertCircle, Zap, Award } from "lucide-react"
import Link from "next/link"

export default function ExperiencesPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)

  // Mock completed experiences data
  const experiences = [
    {
      id: 1,
      title: "Mountain Hiking Adventure",
      guide: "Alex Mountain",
      date: "2025-10-30",
      location: "Colorado",
      status: "completed",
      verificationStatus: "verified",
      nftMinted: true,
      nftId: "0x1a2b3c4d5e6f7g8h",
      image: "/mountain-hiking-adventure-scenic.jpg",
      rating: 5,
      review: "Amazing experience with breathtaking views!",
    },
    {
      id: 2,
      title: "Local Food Tour",
      guide: "Maria Chef",
      date: "2025-11-05",
      location: "Italy",
      status: "completed",
      verificationStatus: "pending",
      nftMinted: false,
      image: "/local-food-tour-street-market.jpg",
      rating: 4.5,
      review: "Delicious food and wonderful guide!",
    },
    {
      id: 3,
      title: "Beach Sunset Yoga",
      guide: "Zen Master",
      date: "2025-11-12",
      location: "Bali",
      status: "in-progress",
      verificationStatus: "pending",
      nftMinted: false,
      image: "/beach-sunset-yoga-meditation.jpg",
    },
  ]

  const getVerificationIcon = (status: string) => {
    if (status === "verified") return <CheckCircle className="w-5 h-5 text-green-600" />
    if (status === "pending") return <Clock className="w-5 h-5 text-yellow-600" />
    return <AlertCircle className="w-5 h-5 text-red-600" />
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      verified: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      rejected: "bg-red-100 text-red-800",
    }
    return colors[status] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">My Experiences</h1>
            <p className="text-lg text-muted-foreground">
              Track verified experiences and mint NFTs as proof of participation
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Award className="w-5 h-5 text-blue-600" />
                <p className="text-sm text-muted-foreground">Total Experiences</p>
              </div>
              <p className="text-3xl font-bold text-foreground">{experiences.length}</p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <p className="text-sm text-muted-foreground">Verified</p>
              </div>
              <p className="text-3xl font-bold text-green-600">
                {experiences.filter((e) => e.verificationStatus === "verified").length}
              </p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-5 h-5 text-yellow-600" />
                <p className="text-sm text-muted-foreground">NFTs Minted</p>
              </div>
              <p className="text-3xl font-bold text-yellow-600">{experiences.filter((e) => e.nftMinted).length}</p>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="w-5 h-5 text-orange-600" />
                <p className="text-sm text-muted-foreground">Pending Verification</p>
              </div>
              <p className="text-3xl font-bold text-orange-600">
                {experiences.filter((e) => e.verificationStatus === "pending").length}
              </p>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Experiences</TabsTrigger>
              <TabsTrigger value="verified">Verified</TabsTrigger>
              <TabsTrigger value="nfts">NFT Collection</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
            </TabsList>

            {/* All Experiences */}
            <TabsContent value="all" className="space-y-4">
              {experiences.map((exp) => (
                <Card key={exp.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <div className="md:w-48 h-48 md:h-auto bg-muted overflow-hidden flex-shrink-0">
                      <img
                        src={exp.image || "/placeholder.svg"}
                        alt={exp.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">{exp.title}</h3>
                            <p className="text-sm text-muted-foreground">by {exp.guide}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {getVerificationIcon(exp.verificationStatus)}
                            <Badge className={getStatusColor(exp.verificationStatus)}>
                              {exp.verificationStatus.charAt(0).toUpperCase() + exp.verificationStatus.slice(1)}
                            </Badge>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4">{exp.date}</p>

                        {exp.review && (
                          <div className="mb-4 p-3 bg-muted rounded-lg">
                            <p className="text-sm text-foreground italic">"{exp.review}"</p>
                            {exp.rating && (
                              <div className="flex items-center gap-1 mt-2">
                                {[...Array(5)].map((_, i) => (
                                  <span
                                    key={i}
                                    className={`text-lg ${i < Math.floor(exp.rating) ? "text-yellow-400" : "text-gray-300"}`}
                                  >
                                    ★
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-border">
                        <div className="flex items-center gap-2">
                          {exp.nftMinted && (
                            <Badge className="bg-purple-100 text-purple-800 flex items-center gap-1">
                              <Zap className="w-3 h-3" />
                              NFT Minted
                            </Badge>
                          )}
                        </div>
                        <Link href={`/experience/${exp.id}`}>
                          <Button className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* Verified Experiences */}
            <TabsContent value="verified" className="space-y-4">
              {experiences
                .filter((e) => e.verificationStatus === "verified")
                .map((exp) => (
                  <Card key={exp.id} className="p-6 border-l-4 border-l-green-600">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{exp.title}</h3>
                        <p className="text-sm text-muted-foreground">{exp.date}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-6 h-6 text-green-600" />
                        {exp.nftMinted && <Badge className="bg-purple-100 text-purple-800">NFT Minted</Badge>}
                      </div>
                    </div>
                  </Card>
                ))}
            </TabsContent>

            {/* NFT Collection */}
            <TabsContent value="nfts">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {experiences
                  .filter((e) => e.nftMinted)
                  .map((exp) => (
                    <Card key={exp.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative h-64 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center overflow-hidden">
                        <img
                          src={exp.image || "/placeholder.svg"}
                          alt={exp.title}
                          className="w-full h-full object-cover opacity-40"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <Zap className="w-12 h-12 text-white mx-auto mb-2" />
                            <p className="text-white font-semibold text-sm">Experience NFT</p>
                          </div>
                        </div>
                      </div>

                      <div className="p-6">
                        <h3 className="font-semibold text-foreground mb-2">{exp.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">by {exp.guide}</p>

                        <div className="bg-muted p-3 rounded-lg mb-4">
                          <p className="text-xs text-muted-foreground mb-1">Token ID</p>
                          <p className="text-xs font-mono text-foreground break-all">{exp.nftId}</p>
                        </div>

                        <div className="space-y-2">
                          <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                            View on Blockchain
                          </Button>
                          <Button variant="outline" className="w-full bg-transparent">
                            Share NFT
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            {/* Pending Verification */}
            <TabsContent value="pending" className="space-y-4">
              {experiences
                .filter((e) => e.verificationStatus === "pending")
                .map((exp) => (
                  <Card key={exp.id} className="p-6 border-l-4 border-l-yellow-600">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{exp.title}</h3>
                        <p className="text-sm text-muted-foreground">{exp.date}</p>
                      </div>
                      <Clock className="w-6 h-6 text-yellow-600" />
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
                      <p className="text-sm text-yellow-900">
                        Your experience is pending verification. The guide will confirm completion within 24 hours.
                      </p>
                    </div>

                    <Link href={`/experience/${exp.id}`}>
                      <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700">
                        View Details
                      </Button>
                    </Link>
                  </Card>
                ))}
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
