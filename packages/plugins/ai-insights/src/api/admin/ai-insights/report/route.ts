import { AuthenticatedMedusaRequest, MedusaResponse } from "@medusajs/framework/http"
import AiAnalystService from "../../../services/ai-analyst"

export const POST = async (
  req: AuthenticatedMedusaRequest,
  res: MedusaResponse
) => {
  try {
    const aiAnalystService: AiAnalystService = req.scope.resolve("aiAnalystService")
    
    // Call the service to gather data and talk to Groq
    const report = await aiAnalystService.scavengeDataAndGenerateReport()

    res.status(200).json({
      success: true,
      report,
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : "An unknown error occurred"
    })
  }
}
