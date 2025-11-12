"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Navigation from "@/components/navigation"
import BookingCard from "@/components/booking-card"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Calendar, Users, Heart, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function AttractionDetailPage() {
  const params = useParams()
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [isFavorite, setIsFavorite] = useState(false)

  const attraction = {
    id: params.id,
    title: "Mountain Hiking Adventure",
    category: "adventure",
    rating: 4.8,
    reviews: 234,
    price: 89,
    image: "/mountain-hiking-adventure-scenic.jpg",
    guide: "Alex Mountain",
    guideImage: "/mountain-guide-portrait.png",
    location: "Colorado",
    description: "Experience breathtaking mountain views with an experienced guide",
    fullDescription:
      "Join us for an unforgettable mountain hiking adventure in the heart of Colorado. Our experienced guide will lead you through stunning trails with panoramic views of the Rocky Mountains. This experience is perfect for both beginners and experienced hikers.",
    duration: "4 hours",
    groupSize: "2-8 people",
    difficulty: "Moderate",
    includes: ["Professional guide", "Hiking equipment", "Snacks and water", "Photography service"],
    reviews_list: [
      {
        author: "John D.",
        rating: 5,
        text: "Amazing experience! The guide was knowledgeable and friendly.",
      },
      {
        author: "Sarah M.",
        rating: 4.5,
        text: "Beautiful views and great company. Highly recommended!",
      },
    ],
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        {/* Back Button */}
        <div className="max-w-6xl mx-auto px-4 mb-6">
          <Link href="/discover" className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Discover
          </Link>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          {/* Hero Image */}
          <div className="relative h-96 rounded-lg overflow-hidden mb-8 bg-muted">
            <img
              src={attraction.image || "/placeholder.svg"}
              alt={attraction.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex gap-2">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-3 bg-white/90 hover:bg-white rounded-full transition-colors"
              >
                <Heart className={`w-6 h-6 ${isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
              </button>
              <button className="p-3 bg-white/90 hover:bg-white rounded-full transition-colors">
                <Share2 className="w-6 h-6 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Title and Rating */}
              <div className="mb-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Badge className="mb-3 bg-orange-100 text-orange-800">{attraction.category}</Badge>
                    <h1 className="text-4xl font-bold text-foreground">{attraction.title}</h1>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-lg text-foreground">{attraction.rating}</span>
                    <span className="text-muted-foreground">({attraction.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    {attraction.location}
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-semibold text-foreground mb-4">About This Experience</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">{attraction.fullDescription}</p>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Card className="p-4 text-center">
                  <Calendar className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Duration</p>
                  <p className="font-semibold text-foreground">{attraction.duration}</p>
                </Card>
                <Card className="p-4 text-center">
                  <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Group Size</p>
                  <p className="font-semibold text-foreground">{attraction.groupSize}</p>
                </Card>
                <Card className="p-4 text-center">
                  <MapPin className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Difficulty</p>
                  <p className="font-semibold text-foreground">{attraction.difficulty}</p>
                </Card>
                <Card className="p-4 text-center">
                  <Star className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Verified</p>
                  <p className="font-semibold text-foreground">Yes</p>
                </Card>
              </div>

              {/* What's Included */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">What's Included</h3>
                <ul className="space-y-2">
                  {attraction.includes.map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-2 h-2 bg-green-600 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Reviews</h3>
                <div className="space-y-4">
                  {attraction.reviews_list.map((review, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-semibold text-foreground">{review.author}</p>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground">{review.text}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <BookingCard
                attractionId={1}
                title="Mountain Hiking Adventure"
                price={89}
                guide="Alex Mountain"
                location="Colorado"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
