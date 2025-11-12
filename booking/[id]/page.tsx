"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { useAccount, useWriteContract } from "wagmi"
import Navigation from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Shield, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { NESTLY_ESCROW_ABI, NESTLY_ESCROW_CONTRACT_ADDRESS, USDC_CONTRACT_ADDRESS, ERC20_ABI } from "@/lib/contracts"

export default function BookingPage() {
  const params = useParams()
  const router = useRouter()
  const { address, isConnected } = useAccount()
  const [bookingStep, setBookingStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState("")
  const [groupSize, setGroupSize] = useState(1)
  const [specialRequests, setSpecialRequests] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [bookingId, setBookingId] = useState<string | null>(null)
  const [isApproved, setIsApproved] = useState(false)
  const [isApproving, setIsApproving] = useState(false)

  const { writeContract, isPending: isWritePending } = useWriteContract()

  // Mock attraction data
  const attraction = {
    id: params.id,
    title: "Mountain Hiking Adventure",
    price: 89,
    guide: "Alex Mountain",
    guideAddress: "0x70997970C51812dc3A0108C7D56d34727A7f26fC", // Dummy guide address
    location: "Colorado",
    duration: "4 hours",
    image: "/mountain-hiking-adventure-scenic.jpg",
  }

  const totalPrice = attraction.price * groupSize
  const escrowFee = Math.round(totalPrice * 0.05 * 100) / 100
  const platformFee = Math.round(totalPrice * 0.1 * 100) / 100
  const finalTotal = totalPrice + escrowFee + platformFee

  // USDC amount in smallest unit (6 decimals)
  const usdcAmount = BigInt(Math.floor(finalTotal * 1e6))

  // Check USDC allowance
  const { data: allowance } = useReadContract({
    address: USDC_CONTRACT_ADDRESS,
    abi: ERC20_ABI,
    functionName: "allowance",
    args: [address!, NESTLY_ESCROW_CONTRACT_ADDRESS],
    query: {
      enabled: isConnected && !!address,
    },
  })

  // Prepare USDC approval transaction
  const { data: approveConfig } = useSimulateContract({
    address: USDC_CONTRACT_ADDRESS,
    abi: ERC20_ABI,
    functionName: "approve",
    args: [NESTLY_ESCROW_CONTRACT_ADDRESS, usdcAmount],
    query: {
      enabled: isConnected && !isApproved && (allowance ?? 0n) < usdcAmount,
    },
  })

  const { writeContract: writeApprove, isPending: isApprovePending } = useWriteContract()

  const handleApprove = async () => {
    if (!approveConfig?.request) {
      alert("Failed to prepare approval transaction.")
      return
    }
    setIsApproving(true)
    try {
      await writeApprove(approveConfig.request)
      // In a real app, you'd wait for the transaction to be mined and then update state
      // For now, we'll optimistically set isApproved to true
      setIsApproved(true)
      alert("USDC approved successfully! Now proceeding with booking.")
    } catch (error) {
      console.error("USDC approval error:", error)
      alert("Failed to approve USDC.")
    } finally {
      setIsApproving(false)
    }
  }

  const handleBooking = async () => {
    if (!isConnected || !address) {
      alert("Please connect your wallet first")
      return
    }

    // Check if approval is needed and not yet approved
    if ((allowance ?? 0n) < usdcAmount && !isApproved) {
      alert("Please approve USDC first.")
      return
    }

    setIsProcessing(true)
    try {
      // Create booking in database
      const response = await fetch("/api/bookings/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          experienceId: params.id,
          guideId: "guide-123", // TODO: Get from experience data
          travelerId: address,
          bookingDate: selectedDate,
          groupSize,
          totalPrice: finalTotal,
          userAddress: address,
        }),
      })

      const data = await response.json()
      if (!data.success) throw new Error(data.error)

      setBookingId(data.booking.id)

      // Trigger smart contract booking
      writeContract({
        address: NESTLY_ESCROW_CONTRACT_ADDRESS,
        abi: NESTLY_ESCROW_ABI,
        functionName: "createBooking",
        args: [
          attraction.guideAddress,
          BigInt(params.id as string),
          usdcAmount,
        ],
      })

      setBookingStep(3)
    } catch (error) {
      console.error("[v0] Booking error:", error)
      alert("Failed to create booking")
    } finally {
      setIsProcessing(false)
    }
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <main className="pt-24 pb-16">
          <div className="max-w-4xl mx-auto px-4">
            <Card className="p-8 text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Connect Your Wallet</h2>
              <p className="text-muted-foreground mb-6">Please connect your wallet to proceed with booking</p>
            </Card>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4">
          {/* Back Button */}
          <Link
            href={`/attraction/${params.id}`}
            className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-medium mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Experience
          </Link>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-12">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step <= bookingStep ? "bg-orange-600 text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step}
                </div>
                {step < 3 && <div className={`flex-1 h-1 mx-2 ${step < bookingStep ? "bg-orange-600" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Step 1: Date & Group Size */}
              {bookingStep === 1 && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Select Date & Group Size</h2>

                  <div className="space-y-6">
                    <div>
                      <Label className="text-base font-semibold mb-3 block">Preferred Date</Label>
                      <Input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="py-3"
                      />
                    </div>

                    <div>
                      <Label className="text-base font-semibold mb-3 block">Number of Participants</Label>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setGroupSize(Math.max(1, groupSize - 1))}
                          className="px-4"
                        >
                          −
                        </Button>
                        <span className="text-2xl font-bold text-foreground w-12 text-center">{groupSize}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setGroupSize(Math.min(8, groupSize + 1))}
                          className="px-4"
                        >
                          +
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label className="text-base font-semibold mb-3 block">Special Requests</Label>
                      <textarea
                        value={specialRequests}
                        onChange={(e) => setSpecialRequests(e.target.value)}
                        placeholder="Any dietary restrictions, accessibility needs, or special requests?"
                        className="w-full p-3 border border-border rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-600"
                        rows={4}
                      />
                    </div>

                    <Button
                      onClick={() => setBookingStep(2)}
                      disabled={!selectedDate}
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 py-6"
                    >
                      Continue to Payment
                    </Button>
                  </div>
                </Card>
              )}

              {/* Step 2: Payment & Escrow */}
              {bookingStep === 2 && (
                <Card className="p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Confirm Payment & Escrow</h2>

                  <div className="space-y-6">
                    {/* Booking Summary */}
                    <div className="bg-muted p-6 rounded-lg">
                      <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Date:</span>
                          <span className="font-medium text-foreground">{selectedDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Participants:</span>
                          <span className="font-medium text-foreground">{groupSize}</span>
                        </div>
                      </div>
                    </div>

                    {/* Escrow Information */}
                    <div className="border border-orange-200 bg-orange-50 p-6 rounded-lg">
                      <div className="flex items-start gap-3 mb-4">
                        <Shield className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-orange-900 mb-2">Secure Escrow Protection</h4>
                          <p className="text-sm text-orange-800">
                            Your payment is held in escrow until the experience is completed.
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button
                      onClick={() => setBookingStep(1)}
                      variant="outline"
                      className="w-full py-6 bg-transparent mb-3"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={
                        (allowance ?? 0n) < usdcAmount && !isApproved
                          ? handleApprove
                          : handleBooking
                      }
                      disabled={
                        isProcessing ||
                        isWritePending ||
                        isApprovePending ||
                        ((allowance ?? 0n) < usdcAmount && !approveConfig?.request)
                      }
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 py-6"
                    >
                      {isProcessing || isWritePending
                        ? "Processing..."
                        : isApprovePending
                        ? "Approving USDC..."
                        : (allowance ?? 0n) < usdcAmount && !isApproved
                        ? "Approve USDC"
                        : "Confirm & Pay"}
                    </Button>
                  </div>
                </Card>
              )}

              {/* Step 3: Confirmation */}
              {bookingStep === 3 && (
                <Card className="p-8 text-center">
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>

                  <h2 className="text-3xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
                  <p className="text-muted-foreground mb-8">
                    Your experience has been booked and your payment is secured in escrow.
                  </p>

                  <div className="bg-muted p-6 rounded-lg mb-8 text-left">
                    <h3 className="font-semibold text-foreground mb-4">Booking Details</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Booking ID:</span>
                        <span className="font-mono font-medium text-foreground">{bookingId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Paid:</span>
                        <span className="font-bold text-green-600">${finalTotal.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button
                      onClick={() => router.push("/dashboard")}
                      className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 py-6"
                    >
                      View My Bookings
                    </Button>
                  </div>
                </Card>
              )}
            </div>

            {/* Sidebar - Price Breakdown */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-24 h-fit">
                <h3 className="font-semibold text-lg text-foreground mb-6">Price Breakdown</h3>

                <div className="space-y-4 mb-6 pb-6 border-b border-border">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      ${attraction.price} × {groupSize}
                    </span>
                    <span className="font-medium text-foreground">${totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Escrow Fee (5%)</span>
                    <span className="font-medium text-foreground">${escrowFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform Fee (10%)</span>
                    <span className="font-medium text-foreground">${platformFee.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-between mb-6">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-2xl font-bold text-orange-600">${finalTotal.toFixed(2)}</span>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
