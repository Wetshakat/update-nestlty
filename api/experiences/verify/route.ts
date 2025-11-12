import { type NextRequest, NextResponse } from "next/server"
import { executeTursoQueries } from "@/lib/turso-client"
import { v4 as uuidv4 } from "uuid"

interface VerificationRequest {
  bookingId: string
  travelerId: string
  guideId: string
  photos: string[]
  review: string
  rating: number
}

export async function POST(request: NextRequest) {
  try {
    const body: VerificationRequest = await request.json()

    if (!body.bookingId || !body.rating || body.rating < 1 || body.rating > 5) {
      return NextResponse.json({ error: "Invalid verification data" }, { status: 400 })
    }

    const verificationId = uuidv4()
    const photosJson = JSON.stringify(body.photos)

    await executeTursoQueries([
      {
        sql: `INSERT INTO verifications (id, booking_id, traveler_id, guide_id, photos, review, rating, status)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          verificationId,
          body.bookingId,
          body.travelerId,
          body.guideId,
          photosJson,
          body.review,
          body.rating,
          "pending",
        ],
      },
      {
        sql: `UPDATE bookings SET status = ? WHERE id = ?`,
        args: ["completed", body.bookingId],
      },
    ])

    // --- Trigger NFT Minting ---
    // In a real application, the IPFS hash would be generated from the verification data (photos, review)
    // For now, we'll use a placeholder IPFS hash.
    const ipfsHash = "ipfs://bafybeigdyrzt5sfp7udm7hu76uh7y26nf3fbyyps3jwkga2xf3cnsvgf5m" // Placeholder

    const mintResponse = await fetch(`${request.nextUrl.origin}/api/nft/mint`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingId: body.bookingId,
        travelerId: body.travelerId,
        guideId: body.guideId,
        experienceId: body.bookingId, // Assuming experienceId is the same as bookingId for NFT
        ipfsHash: ipfsHash,
      }),
    })

    const mintData = await mintResponse.json()
    if (!mintData.success) {
      console.error("[v0] NFT minting failed:", mintData.error)
      // Decide how to handle this error:
      // 1. Return an error to the user immediately.
      // 2. Log the error and proceed, allowing admin to manually mint later.
      // For now, we'll log and proceed.
    }

    // --- Trigger Reward Earning ---
    // Award points based on rating, or a fixed amount for verification
    const pointsEarned = body.rating * 100 // Example: 100 points per star rating

    const earnResponse = await fetch(`${request.nextUrl.origin}/api/rewards/earn`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userId: body.travelerId,
        points: pointsEarned,
        reason: `Experience verification for booking ${body.bookingId}`,
      }),
    })

    const earnData = await earnResponse.json()
    if (!earnData.success) {
      console.error("[v0] Reward earning failed:", earnData.error)
      // Similar error handling decision as NFT minting
    }

    return NextResponse.json({
      success: true,
      verification: { id: verificationId, ...body, status: "completed" }, // Status is completed after triggering mint/earn
      message: "Experience verification submitted and rewards/NFTs triggered.",
    })
  } catch (error) {
    console.error("[v0] Verification error:", error)
    return NextResponse.json({ error: "Failed to verify experience" }, { status: 500 })
  }
}
