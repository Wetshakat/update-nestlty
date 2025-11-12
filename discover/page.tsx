"use client"

import { useState, useMemo } from "react"
import Navigation from "@/components/navigation"
import AttractionGrid from "@/components/attraction-grid"
import DiscoveryFilters from "@/components/discovery-filters"
import { MapPin, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function DiscoverPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedRating, setSelectedRating] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 500])

  // Mock attractions data
  const attractions = [
    {
      id: 1,
      title: "Mountain Hiking Adventure",
      category: "adventure",
      rating: 4.8,
      reviews: 234,
      price: 89,
      image: "/mountain-hiking-adventure.png",
      guide: "Alex Mountain",
      location: "Colorado",
      description: "Experience breathtaking mountain views with an experienced guide",
      verified: true,
    },
    {
      id: 2,
      title: "Local Food Tour",
      category: "food",
      rating: 4.9,
      reviews: 456,
      price: 65,
      image: "/local-food-tour-street-market.jpg",
      guide: "Maria Chef",
      location: "Italy",
      description: "Taste authentic local cuisine from hidden gems",
      verified: true,
    },
    {
      id: 3,
      title: "Beach Sunset Yoga",
      category: "wellness",
      rating: 4.7,
      reviews: 189,
      price: 45,
      image: "/beach-sunset-yoga-meditation.jpg",
      guide: "Zen Master",
      location: "Bali",
      description: "Relax with guided yoga overlooking the ocean",
      verified: true,
    },
    {
      id: 4,
      title: "City Photography Walk",
      category: "culture",
      rating: 4.6,
      reviews: 312,
      price: 55,
      image: "/city-photography-urban-architecture.jpg",
      guide: "Photo Pro",
      location: "New York",
      description: "Capture stunning urban landscapes with professional tips",
      verified: true,
    },
    {
      id: 5,
      title: "Scuba Diving Expedition",
      category: "adventure",
      rating: 4.9,
      reviews: 278,
      price: 150,
      image: "/scuba-diving-coral-reef-underwater.jpg",
      guide: "Ocean Explorer",
      location: "Maldives",
      description: "Explore vibrant coral reefs with certified instructors",
      verified: true,
    },
    {
      id: 6,
      title: "Wine Tasting Experience",
      category: "food",
      rating: 4.8,
      reviews: 201,
      price: 95,
      image: "/wine-tasting-vineyard-grapes.jpg",
      guide: "Sommelier Jean",
      location: "France",
      description: "Learn about fine wines from a certified sommelier",
      verified: true,
    },
    {
      id: 7,
      title: "Traditional Dance Class",
      category: "culture",
      rating: 4.5,
      reviews: 145,
      price: 40,
      image: "/traditional-dance-cultural-performance.jpg",
      guide: "Dance Master",
      location: "Spain",
      description: "Learn traditional dances from local experts",
      verified: true,
    },
    {
      id: 8,
      title: "Meditation Retreat",
      category: "wellness",
      rating: 4.9,
      reviews: 267,
      price: 120,
      image: "/meditation-retreat-peaceful-nature.jpg",
      guide: "Mindfulness Coach",
      location: "Thailand",
      description: "Deep meditation and mindfulness training",
      verified: true,
    },
  ]

  // Filter attractions based on search and filters
  const filteredAttractions = useMemo(() => {
    return attractions.filter((attraction) => {
      const matchesSearch =
        attraction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attraction.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attraction.guide.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === "all" || attraction.category === selectedCategory

      const matchesRating =
        selectedRating === "all" ||
        (selectedRating === "4.5+" && attraction.rating >= 4.5) ||
        (selectedRating === "4.7+" && attraction.rating >= 4.7) ||
        (selectedRating === "4.8+" && attraction.rating >= 4.8)

      const matchesPrice = attraction.price >= priceRange[0] && attraction.price <= priceRange[1]

      return matchesSearch && matchesCategory && matchesRating && matchesPrice
    })
  }, [searchQuery, selectedCategory, selectedRating, priceRange])

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isAuthenticated} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        {/* Header Section */}
        <section className="bg-gradient-to-b from-blue-50 to-background py-12 px-4 border-b border-border">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-8 h-8 text-orange-600" />
              <h1 className="text-4xl font-bold text-foreground">Discover Experiences</h1>
            </div>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
              Browse verified local guides and authentic experiences around the world. Book with confidence using our
              onchain escrow system.
            </p>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by title, location, or guide name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 py-6 text-base"
              />
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <DiscoveryFilters
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                selectedRating={selectedRating}
                setSelectedRating={setSelectedRating}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
              />
            </aside>

            {/* Attractions Grid */}
            <div className="lg:col-span-3">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{filteredAttractions.length}</span>{" "}
                  experiences
                </p>
              </div>

              {filteredAttractions.length > 0 ? (
                <AttractionGrid attractions={filteredAttractions} />
              ) : (
                <div className="text-center py-16">
                  <MapPin className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">No experiences found</h3>
                  <p className="text-muted-foreground">Try adjusting your filters or search query</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
