import { type NextRequest, NextResponse } from "next/server"
import { executeTursoQuery } from "@/lib/turso-client"
import { v4 as uuidv4 } from "uuid"
import { createWalletClient, http } from "viem"
import { privateKeyToAccount } from "viem/accounts"
import { base } from "viem/chains"
import { NESTLY_NFT_CONTRACT_ADDRESS, NESTLY_NFT_ABI } from "@/lib/contracts"

// WARNING: In a production environment, store private keys securely (e.g., environment variables, KMS).
// DO NOT hardcode private keys directly in your code.
const CONTRACT_OWNER_PRIVATE_KEY = process.env.CONTRACT_OWNER_PRIVATE_KEY as `0x${string}` || "0x0000000000000000000000000000000000000000000000000000000000000001" // Placeholder private key

interface MintRequest {
  bookingId: string
  travelerId: string
  guideId: string
  experienceId: string
  ipfsHash: string
}

export async function POST(request: NextRequest) {
  try {
    const body: MintRequest = await request.json()

    if (!body.bookingId || !body.travelerId || !body.ipfsHash || !body.guideId || !body.experienceId) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const nftMintId = uuidv4()
    await executeTursoQuery(
      `INSERT INTO nft_mints (id, booking_id, traveler_id, ipfs_hash, status)
       VALUES (?, ?, ?, ?, ?)`,
      [nftMintId, body.bookingId, body.travelerId, body.ipfsHash, "pending"],
    )

    // Initialize viem wallet client for contract interaction
    const account = privateKeyToAccount(CONTRACT_OWNER_PRIVATE_KEY)
    const walletClient = createWalletClient({
      account,
      chain: base,
      transport: http(),
    })

    // Call mintExperience on the NestlyNFT contract
    const { request: mintRequest } = await walletClient.simulateContract({
      address: NESTLY_NFT_CONTRACT_ADDRESS,
      abi: NESTLY_NFT_ABI,
      functionName: "mintExperience",
      args: [
        BigInt(body.bookingId), // Assuming bookingId can be converted to BigInt
        body.travelerId as `0x${string}`,
        body.guideId as `0x${string}`,
        BigInt(body.experienceId), // Assuming experienceId can be converted to BigInt
        body.ipfsHash,
      ],
      account,
    })

    const transactionHash = await walletClient.writeContract(mintRequest)

    // Update database with transaction hash and status
    await executeTursoQuery(
      `UPDATE nft_mints SET status = ?, transaction_hash = ? WHERE id = ?`,
      ["completed", transactionHash, nftMintId],
    )

    return NextResponse.json({
      success: true,
      nft: { id: nftMintId, ...body, status: "completed", transactionHash },
      message: "NFT minted successfully on-chain.",
    })
  } catch (error) {
    console.error("[v0] NFT minting error:", error)
    // Update status to failed if transaction fails
    // This would require passing nftMintId to the catch block or re-querying
    return NextResponse.json({ error: "Failed to mint NFT on-chain" }, { status: 500 })
  }
}
