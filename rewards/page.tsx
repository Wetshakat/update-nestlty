"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Gift, Zap, TrendingUp, Star, Lock, Unlock } from "lucide-react"
import { useAccount, useReadContract } from "wagmi"
import { NESTLY_REWARDS_CONTRACT_ADDRESS, NESTLY_REWARDS_ABI } from "@/lib/contracts"

export default function RewardsPage() {
  const { address, isConnected } = useAccount()
  const [isAuthenticated, setIsAuthenticated] = useState(true) // This should be derived from isConnected

  // Fetch user's total points (ERC20 balance)
  const { data: totalPointsData } = useReadContract({
    address: NESTLY_REWARDS_CONTRACT_ADDRESS,
    abi: NESTLY_REWARDS_ABI,
    functionName: "balanceOf",
    args: [address!],
    query: {
      enabled: isConnected && !!address,
      select: (data) => Number(data), // Convert BigInt to Number
    },
  })

  // Fetch user's tier
  const { data: userTierData } = useReadContract({
    address: NESTLY_REWARDS_CONTRACT_ADDRESS,
    abi: NESTLY_REWARDS_ABI,
    functionName: "getUserTier",
    args: [address!],
    query: {
      enabled: isConnected && !!address,
      select: (data) => Number(data), // Convert BigInt to Number
    },
  })

  // Fetch tier thresholds
  const { data: bronzeThreshold } = useReadContract({
    address: NESTLY_REWARDS_CONTRACT_ADDRESS,
    abi: NESTLY_REWARDS_ABI,
    functionName: "BRONZE_THRESHOLD",
  })
  const { data: silverThreshold } = useReadContract({
    address: NESTLY_REWARDS_CONTRACT_ADDRESS,
    abi: NESTLY_REWARDS_ABI,
    functionName: "SILVER_THRESHOLD",
  })
  const { data: goldThreshold } = useReadContract({
    address: NESTLY_REWARDS_CONTRACT_ADDRESS,
    abi: NESTLY_REWARDS_ABI,
    functionName: "GOLD_THRESHOLD",
  })
  const { data: platinumThreshold } = useReadContract({
    address: NESTLY_REWARDS_CONTRACT_ADDRESS,
    abi: NESTLY_REWARDS_ABI,
    functionName: "PLATINUM_THRESHOLD",
  })

  const thresholds = {
    0: 0, // No Tier
    1: Number(bronzeThreshold || 0),
    2: Number(silverThreshold || 0),
    3: Number(goldThreshold || 0),
    4: Number(platinumThreshold || 0),
  }

  const userRewards = {
    totalPoints: totalPointsData || 0,
    currentTier: userTierData || 0,
    memberSince: "2025-01-15", // Placeholder, could be fetched from a database
  }

  const tiers = [
    {
      id: 0,
      name: "No Tier",
      minPoints: 0,
      maxPoints: thresholds[1] - 1,
      benefits: ["No benefits yet"],
      color: "from-gray-400 to-gray-500",
      icon: "⚪",
    },
    {
      id: 1,
      name: "Bronze",
      minPoints: thresholds[1],
      maxPoints: thresholds[2] - 1,
      benefits: ["1x points on all experiences", "Access to basic experiences", "Email support"],
      color: "from-amber-600 to-amber-700",
      icon: "🥉",
    },
    {
      id: 2,
      name: "Silver",
      minPoints: thresholds[2],
      maxPoints: thresholds[3] - 1,
      benefits: [
        "1.5x points on all experiences",
        "Early access to new experiences",
        "Priority support",
        "5% discount on bookings",
      ],
      color: "from-slate-400 to-slate-500",
      icon: "🥈",
    },
    {
      id: 3,
      name: "Gold",
      minPoints: thresholds[3],
      maxPoints: thresholds[4] - 1,
      benefits: [
        "2x points on all experiences",
        "VIP experience access",
        "24/7 priority support",
        "10% discount on bookings",
        "Free cancellation",
      ],
      color: "from-yellow-400 to-yellow-500",
      icon: "🥇",
    },
    {
      id: 4,
      name: "Platinum",
      minPoints: thresholds[4],
      maxPoints: Number.POSITIVE_INFINITY,
      benefits: [
        "3x points on all experiences",
        "Exclusive platinum experiences",
        "Dedicated concierge",
        "20% discount on bookings",
        "Free cancellation",
        "Monthly rewards bonus",
      ],
      color: "from-blue-400 to-blue-500",
      icon: "💎",
    },
  ]

  const currentTierData = tiers.find((t) => t.id === userRewards.currentTier)
  const nextTierData = tiers.find((t) => t.id === userRewards.currentTier + 1)

  const pointsToNextTier = nextTierData ? nextTierData.minPoints - userRewards.totalPoints : 0
  const progressPercentage = nextTierData
    ? (userRewards.totalPoints / nextTierData.minPoints) * 100
    : 100 // If already at highest tier, show 100%

  const rewards = [
    {
      id: 1,
      name: "$10 Travel Credit",
      points: 500,
      description: "Use towards any experience booking",
      category: "credits",
      available: true,
    },
    {
      id: 2,
      name: "$25 Travel Credit",
      points: 1200,
      description: "Use towards any experience booking",
      category: "credits",
      available: true,
    },
    {
      id: 3,
      name: "$50 Travel Credit",
      points: 2300,
      description: "Use towards any experience booking",
      category: "credits",
      available: true,
    },
    {
      id: 4,
      name: "Free Experience Upgrade",
      points: 800,
      description: "Upgrade any experience to premium tier",
      category: "upgrades",
      available: true,
    },
    {
      id: 5,
      name: "Priority Booking Pass",
      points: 600,
      description: "Book experiences 48 hours early",
      category: "perks",
      available: true,
    },
    {
      id: 6,
      name: "Exclusive Guide Meet & Greet",
      points: 1500,
      description: "Private session with a featured guide",
      category: "experiences",
      available: false,
    },
    {
      id: 7,
      name: "Custom Experience Planning",
      points: 2000,
      description: "Personalized itinerary from travel experts",
      category: "services",
      available: true,
    },
    {
      id: 8,
      name: "Annual Premium Membership",
      points: 3500,
      description: "12 months of premium benefits",
      category: "memberships",
      available: true,
    },
  ]

  const pointsHistory = [
    {
      id: 1,
      type: "earned",
      description: "Completed: Mountain Hiking Adventure",
      points: 450,
      date: "2025-11-15",
    },
    {
      id: 2,
      type: "earned",
      description: "Completed: Local Food Tour",
      points: 390,
      date: "2025-11-05",
    },
    {
      id: 3,
      type: "redeemed",
      description: "Redeemed: $10 Travel Credit",
      points: -500,
      date: "2025-10-28",
    },
    {
      id: 4,
      type: "earned",
      description: "Completed: Beach Sunset Yoga",
      points: 270,
      date: "2025-10-30",
    },
    {
      id: 5,
      type: "bonus",
      description: "Tier Bonus: Silver Member",
      points: 200,
      date: "2025-10-15",
    },
    {
      id: 6,
      type: "earned",
      description: "Completed: Scuba Diving Expedition",
      points: 600,
      date: "2025-10-10",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation isAuthenticated={isConnected} setIsAuthenticated={setIsAuthenticated} />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-2">Travel Rewards</h1>
            <p className="text-lg text-muted-foreground">
              Earn points on every experience and unlock exclusive rewards
            </p>
          </div>

          {/* Points Overview Card */}
          <Card className="p-8 mb-12 bg-gradient-to-br from-green-50 to-blue-50 border-green-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Current Points */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Points</p>
                <p className="text-5xl font-bold text-green-600 mb-2">{userRewards.totalPoints.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Member since {userRewards.memberSince}</p>
              </div>

              {/* Current Tier */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Current Tier</p>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{currentTierData?.icon}</span>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{currentTierData?.name}</p>
                    <p className="text-sm text-muted-foreground">Member</p>
                  </div>
                </div>
              </div>

              {/* Progress to Next Tier */}
              <div>
                <p className="text-sm text-muted-foreground mb-2">Progress to {nextTierData?.name}</p>
                <Progress value={progressPercentage} className="mb-2 h-2" />
                <p className="text-sm font-semibold text-foreground">
                  {userRewards.pointsToNextTier.toLocaleString()} points to go
                </p>
              </div>
            </div>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="rewards" className="mb-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="rewards">Redeem Rewards</TabsTrigger>
              <TabsTrigger value="tiers">Tier Benefits</TabsTrigger>
              <TabsTrigger value="history">Points History</TabsTrigger>
              <TabsTrigger value="how-it-works">How It Works</TabsTrigger>
            </TabsList>

            {/* Redeem Rewards */}
            <TabsContent value="rewards" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rewards.map((reward) => (
                  <Card key={reward.id} className={`p-6 ${!reward.available ? "opacity-60" : ""}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{reward.name}</h3>
                        <p className="text-sm text-muted-foreground">{reward.description}</p>
                      </div>
                      {!reward.available && <Lock className="w-5 h-5 text-muted-foreground flex-shrink-0" />}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-600" />
                        <span className="font-bold text-foreground">{reward.points.toLocaleString()}</span>
                      </div>
                      <Button
                        disabled={!reward.available || userRewards.totalPoints < reward.points}
                        className={
                          reward.available && userRewards.totalPoints >= reward.points
                            ? "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                            : ""
                        }
                        variant={!reward.available ? "outline" : "default"}
                      >
                        {userRewards.totalPoints < reward.points ? "Not Enough" : "Redeem"}
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Tier Benefits */}
            <TabsContent value="tiers" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {tiers.map((tier) => (
                  <Card
                    key={tier.id}
                    className={`p-6 relative overflow-hidden ${tier.current ? "ring-2 ring-green-600" : ""}`}
                  >
                    {tier.current && (
                      <div className="absolute top-0 right-0 bg-green-600 text-white px-3 py-1 text-xs font-semibold">
                        Current
                      </div>
                    )}

                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-4xl">{tier.icon}</span>
                      <div>
                        <h3 className="text-2xl font-bold text-foreground">{tier.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {tier.minPoints.toLocaleString()} -{" "}
                          {tier.maxPoints === Number.POSITIVE_INFINITY ? "∞" : tier.maxPoints.toLocaleString()} points
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {tier.benefits.map((benefit, index) => (
                        <div key={index} className="flex items-start gap-2">
                          <Unlock className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-muted-foreground">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Points History */}
            <TabsContent value="history" className="space-y-4">
              {pointsHistory.map((entry) => (
                <Card key={entry.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          entry.type === "earned"
                            ? "bg-green-100"
                            : entry.type === "redeemed"
                              ? "bg-blue-100"
                              : "bg-yellow-100"
                        }`}
                      >
                        {entry.type === "earned" && <TrendingUp className="w-5 h-5 text-green-600" />}
                        {entry.type === "redeemed" && <Gift className="w-5 h-5 text-blue-600" />}
                        {entry.type === "bonus" && <Star className="w-5 h-5 text-yellow-600" />}
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{entry.description}</p>
                        <p className="text-sm text-muted-foreground">{entry.date}</p>
                      </div>
                    </div>
                    <div
                      className={`text-lg font-bold ${entry.type === "redeemed" ? "text-red-600" : "text-green-600"}`}
                    >
                      {entry.type === "redeemed" ? "-" : "+"}
                      {Math.abs(entry.points)}
                    </div>
                  </div>
                </Card>
              ))}
            </TabsContent>

            {/* How It Works */}
            <TabsContent value="how-it-works" className="space-y-6">
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">How Travel Points Work</h2>

                <div className="space-y-8">
                  {/* Earning Points */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center font-bold text-green-600">
                        1
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Earn Points</h3>
                    </div>
                    <div className="ml-11 space-y-2 text-muted-foreground">
                      <p>Earn points on every experience you complete:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>1 point per $1 spent (Bronze tier)</li>
                        <li>1.5 points per $1 spent (Silver tier)</li>
                        <li>2 points per $1 spent (Gold tier)</li>
                        <li>3 points per $1 spent (Platinum tier)</li>
                      </ul>
                    </div>
                  </div>

                  {/* Climb Tiers */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                        2
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Climb Tiers</h3>
                    </div>
                    <div className="ml-11 space-y-2 text-muted-foreground">
                      <p>Accumulate points to unlock higher tiers with better benefits:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Bronze: 0-999 points</li>
                        <li>Silver: 1,000-4,999 points</li>
                        <li>Gold: 5,000-9,999 points</li>
                        <li>Platinum: 10,000+ points</li>
                      </ul>
                    </div>
                  </div>

                  {/* Redeem Rewards */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center font-bold text-yellow-600">
                        3
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">Redeem Rewards</h3>
                    </div>
                    <div className="ml-11 space-y-2 text-muted-foreground">
                      <p>Use your points to redeem exclusive rewards:</p>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Travel credits for future bookings</li>
                        <li>Experience upgrades and perks</li>
                        <li>Exclusive access and services</li>
                        <li>Premium memberships</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Bonus Points */}
              <Card className="p-8 bg-purple-50 border-purple-200">
                <h3 className="text-xl font-bold text-foreground mb-4">Bonus Points Opportunities</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Referral Bonus</p>
                      <p className="text-sm text-muted-foreground">
                        Earn 500 points when a friend books their first experience
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Review Bonus</p>
                      <p className="text-sm text-muted-foreground">
                        Earn 50 points for each verified review you submit
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Birthday Bonus</p>
                      <p className="text-sm text-muted-foreground">Receive 200 bonus points on your birthday month</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Star className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-foreground">Tier Milestone</p>
                      <p className="text-sm text-muted-foreground">Earn bonus points when you reach a new tier</p>
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
