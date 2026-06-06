import { defineWidgetConfig } from "@medusajs/admin-sdk"
import { Button, Container, Heading, Text } from "@medusajs/ui"
import { ComponentType } from "react"

const BuilderIoWidget = ({ data }: { data?: any }) => {
  // If we're on a product page, data will contain the product details
  const productId = data?.id

  const handleOpenBuilder = () => {
    // In a real implementation, this would open the specific product in Builder.io
    const url = productId 
      ? `https://builder.io/content?model=product&query.data.medusaId=${productId}`
      : "https://builder.io"
      
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <Container className="p-4 rounded-lg bg-ui-bg-base border border-ui-border-base flex items-center justify-between shadow-elevation-card-rest">
      <div className="flex flex-col gap-1">
        <Heading level="h2" className="text-ui-fg-base font-semibold">Visual Builder</Heading>
        <Text className="text-ui-fg-subtle text-small">
          Drag and drop this product in Builder.io to design custom pages.
        </Text>
      </div>
      <Button variant="secondary" onClick={handleOpenBuilder}>
        Open in Builder.io
      </Button>
    </Container>
  )
}

// Inject this widget onto the product details page in the Medusa Admin
export const config = defineWidgetConfig({
  zone: "product.details.after",
})

export default BuilderIoWidget as ComponentType
