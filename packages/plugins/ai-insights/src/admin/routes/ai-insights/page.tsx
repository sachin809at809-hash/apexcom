import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Container, Heading, Text, Button } from "@medusajs/ui"
import { Sparkles } from "@medusajs/icons"
import { useState } from "react"
import ReactMarkdown from "react-markdown"

const AiInsightsPage = () => {
  const [report, setReport] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleGenerateReport = async () => {
    setIsLoading(true)
    try {
      // In a real application, we would use the medusa admin SDK's custom fetch wrapper
      const response = await fetch("/admin/ai-insights/report", {
        method: "POST"
      })
      const data = await response.json()
      
      if (data.success) {
        setReport(data.report)
      } else {
        console.error("Failed to generate report", data.message)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-y-4">
      <Container className="p-0">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ui-border-base">
          <div>
            <Heading level="h1" className="text-ui-fg-base">AI Business Insights</Heading>
            <Text className="text-ui-fg-subtle text-small mt-1">Powered by Groq Llama 3</Text>
          </div>
          <Button size="small" onClick={handleGenerateReport} isLoading={isLoading} variant="secondary">
            Generate Fresh Report
          </Button>
        </div>

        <div className="p-6 min-h-[400px]">
          {isLoading ? (
            <div className="flex justify-center items-center h-full min-h-[300px]">
              <Text className="text-ui-fg-muted animate-pulse">Scavenging data and analyzing...</Text>
            </div>
          ) : report ? (
            <div className="prose prose-sm max-w-none text-ui-fg-base">
              <ReactMarkdown>{report}</ReactMarkdown>
            </div>
          ) : (
            <div className="flex flex-col justify-center items-center min-h-[300px] gap-4">
              <Text className="text-ui-fg-muted font-medium">No report generated yet</Text>
              <Text className="text-ui-fg-subtle text-small text-center max-w-md">
                Click the button above to scavenge your store data and let Groq generate a comprehensive business report.
              </Text>
            </div>
          )}
        </div>
      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "AI Insights",
  icon: Sparkles
})

export default AiInsightsPage
