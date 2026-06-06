import { SubscriberArgs, SubscriberConfig } from "@medusajs/framework"
import BuilderIoService from "../services/builder"

export default async function productSyncHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const builderIoService: BuilderIoService = container.resolve("builderIoService")
  
  // In a real implementation, we would fetch the full product using the productModuleService
  const mockProductData = {
    id: data.id,
    title: "Updated Product",
    description: "This product was synced from Medusa to Builder.io",
    handle: "updated-product"
  }

  await builderIoService.syncProduct(mockProductData)
}

export const config: SubscriberConfig = {
  event: [
    "product.created",
    "product.updated"
  ],
}
