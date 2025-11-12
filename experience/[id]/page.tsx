"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAccount, useWriteContract } from "wagmi"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, Zap, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { NFT_ABI, NFT_ADDRESS } from "@/lib/web3-utils"
import { uploadToIPFS } from "@/lib/ipfs-utils"

export default function ExperienceDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { address } = useAccount()
  const [isSubmittingReview, setIsSubmittingReview] = useState(false)
  const [review, setReview] = useState("")
  const [rating, setRating] = useState(5)
  const [isMintingNFT, setIsMintingNFT] = useState(false)

  const { writeContract, isPending: isWritePending } = useWriteContract()

  // Mock experience data
  const experience = {
    id: params.id,
    title: "Mountain Hiking Adventure",
    guide: "Alex Mountain",
    date: "2025-10-30",
    location: "Colorado",
    status: "completed",
    verificationStatus: "verified",
    nftMinted: false,
    nftId: null,
    nftImage: "/mountain-hiking-adventure-scenic.jpg",
    image: "/mountain-hiking-adventure-scenic.jpg",
    duration: "4 hours",
    groupSize: 3,
    price: 267,
    completedAt: "2025-10-30 14:30",
    verifiedAt: "2025-10-31 09:15",
    photos: ["/mountain-hiking-adventure-scenic.jpg"],
  }

  const handleSubmitReview = async () => {
    setIsSubmittingReview(true)
    try {
      const response = await fetch("/api/experiences/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: params.id,
          travelerId: address,
          guideId: "guide-123",
          photos: experience.photos,
          review,
          rating,
        }),
      })

      const data = await response.json()
      if (!data.success) throw new Error(data.error)

      alert("Review submitted successfully!")
      setReview("")
    } catch (error) {
      console.error("[v0] Review error:", error)
      alert("Failed to submit review")
    } finally {
      setIsSubmittingReview(false)
    }
  }

  const handleMintNFT = async () => {
    setIsMintingNFT(true)
    try {
      // Upload experience data to IPFS
      const ipfsHash = await uploadToIPFS({
        photos: experience.photos,
        review,
        rating,
        experienceId: params.id as string,
        timestamp: Date.now(),
      })

      // Record NFT mint in database
      const response = await fetch("/api/nft/mint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: params.id,
          travelerId: address,
          guideId: "guide-123",
          experienceId: params.id,
          ipfsHash,
        }),
      })

      const data = await response.json()
      if (!data.success) throw new Error(data.error)

      // Mint NFT on-chain
      writeContract({
        address: NFT_ADDRESS,
        abi: NFT_ABI,
        functionName: "mintExperience",
        args: [
          BigInt(params.id as string),
          address as `0x${string}`,
          "0x0000000000000000000000000000000000000000",
          BigInt(params.id as string),
          ipfsHash,
        ],
      })

      alert("NFT minting initiated!")
    } catch (error) {
      console.error("[v0] NFT minting error:", error)
      alert("Failed to mint NFT")
    } finally {
      setIsMintingNFT(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Back Button */}
          <Link
            href="/experiences"
            className="flex items-center gap-2 text-green-600 hover:text-green-700 font-medium mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Experiences
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Experience Header */}
              <Card className="p-8 mb-8">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h1 className="text-4xl font-bold text-foreground mb-2">{experience.title}</h1>
                    <p className="text-lg text-muted-foreground">by {experience.guide}</p>
                  </div>
                  {experience.verificationStatus === "verified" && (
                    <Badge className="bg-green-100 text-green-800 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Verified
                    </Badge>
                  )}
                </div>
              </Card>

              {/* Review Section */}
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Leave a Review</h2>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold text-foreground mb-3 block">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button key={star} onClick={() => setRating(star)} className="text-3xl transition-colors">
                          <span className={star <= rating ? "text-yellow-400" : "text-gray-300"}>★</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-foreground mb-3 block">Your Review</label>
                    <Textarea
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      placeholder="Share your experience with other travelers..."
                      rows={4}
                      className="bg-background border border-border"
                    />
                  </div>

                  <Button
                    onClick={handleSubmitReview}
                    disabled={isSubmittingReview || !review.trim()}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                  >
                    {isSubmittingReview ? "Submitting..." : "Submit Review"}
                  </Button>
                </div>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              {/* NFT Card */}
              {experience.verificationStatus === "verified" && (
                <Card className="p-6 mb-6 sticky top-24 h-fit">
                  <h3 className="font-semibold text-lg text-foreground mb-4">Mint Experience NFT</h3>

                  <div className="relative h-48 rounded-lg overflow-hidden mb-4 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Zap className="w-12 h-12 text-white" />
                  </div>

                  <div className="space-y-3 mb-6 pb-6 border-b border-border">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Experience</p>
                      <p className="font-semibold text-foreground text-sm">{experience.title}</p>
                    </div>
                  </div>

                  {!experience.nftMinted && (
                    <>
                      <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg mb-4">
                        <p className="text-xs text-blue-900">
                          Mint this experience as an NFT to permanently record it on the blockchain.
                        </p>
                      </div>

                      <Button
                        onClick={handleMintNFT}
                        disabled={isMintingNFT || isWritePending}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                      >
                        <Zap className="w-4 h-4 mr-2" />
                        {isMintingNFT || isWritePending ? "Minting..." : "Mint NFT"}
                      </Button>
                    </>
                  )}
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
