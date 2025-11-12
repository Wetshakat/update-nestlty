import { type NextRequest, NextResponse } from "next/server"
import { executeTursoQuery } from "@/lib/turso-client"
import { v4 as uuidv4 } from "uuid"
import { createWalletClient, http } from "viem"
import { privateKeyToAccount } from "viem/accounts"
import { base } from "viem/chains"
import { NESTLY_REWARDS_CONTRACT_ADDRESS, NESTLY_REWARDS_ABI } from "@/lib/contracts"

// WARNING: In a production environment, store private keys securely (e.g., environment variables, KMS).
// DO NOT hardcode private keys directly in your code.
const CONTRACT_OWNER_PRIVATE_KEY = process.env.CONTRACT_OWNER_PRIVATE_KEY as `0x${string}` || "0x0000000000000000000000000000000000000000000000000000000000000001" // Placeholder private key

interface RewardsRequest {
  userId: string
  points: number
  reason: string
}

export async function POST(request: NextRequest) {
  try {
    const body: RewardsRequest = await request.json()

    if (!body.userId || !body.points || body.points <= 0) {
      return NextResponse.json({ error: "Invalid points amount" }, { status: 400 })
    }

    const rewardId = uuidv4()
    await executeTursoQuery(
      `INSERT INTO rewards (id, user_id, points, reason, status)
       VALUES (?, ?, ?, ?, ?)`,
      [rewardId, body.userId, body.points, body.reason, "pending"],
    )

    // Initialize viem wallet client for contract interaction
    const account = privateKeyToAccount(CONTRACT_OWNER_PRIVATE_KEY)
    const walletClient = createWalletClient({
      account,
      chain: base,
      transport: http(),
    })

    // Call earnPoints on the NestlyRewards contract
    const { request: earnRequest } = await walletClient.simulateContract({
      address: NESTLY_REWARDS_CONTRACT_ADDRESS,
      abi: NESTLY_REWARDS_ABI,
      functionName: "earnPoints",
      args: [
        body.userId as `0x${string}`,
        BigInt(body.points),
      ],
      account,
    })

    const transactionHash = await walletClient.writeContract(earnRequest)

    // Update database with transaction hash and status
    await executeTursoQuery(
      `UPDATE rewards SET status = ?, transaction_hash = ? WHERE id = ?`,
      ["completed", transactionHash, rewardId],
    )

    const result = await executeTursoQuery(`SELECT SUM(points) as total FROM rewards WHERE user_id = ?`, [body.userId])

    const totalPoints = result.rows?.[0]?.total || 0

    return NextResponse.json({
      success: true,
      reward: { id: rewardId, ...body, status: "completed", transactionHash },
      totalPoints,
      message: "Points awarded successfully on-chain.",
    })
  } catch (error) {
    console.error(" Rewards error:", error)
    // Update status to failed if transaction fails
    // This would require passing rewardId to the catch block or re-querying
    return NextResponse.json({ error: "Failed to award points on-chain" }, { status: 500 })
  }
}
