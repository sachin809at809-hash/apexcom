import { model } from "@medusajs/framework/utils"
import { Conversation } from "./conversation"

export const Message = model.define("message", {
  id: model.id().primaryKey(),
  conversation: model.belongsTo(() => Conversation, {
    mappedBy: "messages",
  }),
  direction: model.enum(["inbound", "outbound"]),
  content: model.text(),
  external_id: model.text().unique().nullable(), // ID from the social platform
  is_read: model.boolean().default(false),
})
