import { model } from "@medusajs/framework/utils"
import { Message } from "./message"

export const Conversation = model.define("conversation", {
  id: model.id().primaryKey(),
  platform: model.enum(["whatsapp", "facebook", "instagram", "tiktok"]),
  platform_id: model.text().unique(), // The external ID of the thread
  customer_id: model.text().nullable(), // Linked Medusa Customer ID
  messages: model.hasMany(() => Message),
  metadata: model.json().nullable(),
})
