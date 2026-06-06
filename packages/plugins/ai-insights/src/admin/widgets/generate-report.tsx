import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { Button, Container, Heading, Text, clx } from "@medusajs/ui"
import { useNavigate } from "react-router-dom"

const GenerateReportWidget = () => {
  const navigate = useNavigate()

  return (
    <Container className={clx(
      "p-6 rounded-lg bg-ui-bg-base border border-ui-border-base",
      "flex flex-col md:flex-row items-center justify-between shadow-elevation-card-rest",
      "mb-6"
    )}>
      <div className="flex flex-col gap-2 mb-4 md:mb-0">
        <Heading level="h2" className="text-ui-fg-base font-semibold flex items-center gap-2">
          <span className="text-blue-500">✨</span> AI Business Analyst
        </Heading>
        <Text className="text-ui-fg-subtle text-small max-w-lg">
          Let Groq AI scavenge your latest sales, inventory, and customer data to instantly generate an actionable business report.
        </Text>
      </div>
      <Button 
        variant="primary" 
        size="large"
        className="whitespace-nowrap"
        onClick={() => navigate("/a/ai-insights")}
      >
        Generate Report
      </Button>
    </Container>
  )
}

// Inject this widget onto the main overview dashboard page
export const config = defineWidgetConfig({
  zone: "dashboard.overview.before",
})

export default GenerateReportWidget
