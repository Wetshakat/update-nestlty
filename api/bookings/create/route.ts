import { type NextRequest, NextResponse } from "next/server"
import { executeTursoQuery } from "@/lib/turso-client"
import { v4 as uuidv4 } from "uuid"

interface BookingRequest {
  experienceId: string
  guideId: string
  travelerId: string
  bookingDate: string
  groupSize: number
  totalPrice: number
  userAddress: string
}

export async function POST(request: NextRequest) {
  try {
    const body: BookingRequest = await request.json()

    if (
      !body.experienceId ||
      !body.guideId ||
      !body.travelerId ||
      !body.bookingDate ||
      !body.groupSize ||
      !body.totalPrice
    ) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const bookingId = uuidv4()
    const result = await executeTursoQuery(
      `INSERT INTO bookings (id, experience_id, traveler_id, guide_id, booking_date, group_size, total_price, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        bookingId,
        body.experienceId,
        body.travelerId,
        body.guideId,
        body.bookingDate,
        body.groupSize,
        body.totalPrice,
        "pending",
      ],
    )

    if (!result) {
      console.error("[v0] Database error: Failed to insert booking")
      return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      booking: { id: bookingId, ...body, status: "pending" },
      message: "Booking created successfully. Please complete payment on-chain.",
    })
  } catch (error) {
    console.error("[v0] Booking creation error:", error)
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}
