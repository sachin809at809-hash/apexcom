import { MedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import OmnichatService from "../../../../../services/omnichat"

export const POST = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  try {
    const omnichatService: OmnichatService = req.scope.resolve("omnichatService")
    
    // Identify the platform from query params or headers
    const platform = req.query.platform as string || "unknown"
    const payload = req.body

    // Process the native webhook payload
    await omnichatService.handleIncomingWebhook(platform, payload)

    res.status(200).send("OK")
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "Unknown error"
    })
  }
}

// Platforms like Meta often require a GET request to verify the webhook challenge
export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const challenge = req.query["hub.challenge"]
  if (challenge) {
    res.status(200).send(challenge)
  } else {
    res.status(400).send("No challenge provided")
  }
}
