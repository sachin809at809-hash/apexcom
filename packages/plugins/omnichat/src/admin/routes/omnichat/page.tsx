import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Container, Heading, Text, Input, Button, clx } from "@medusajs/ui"
import { ChatBubbleLeftRight } from "@medusajs/icons"

const OmnichatInboxPage = () => {
  return (
    <div className="flex flex-col h-[calc(100vh-120px)]">
      <Container className="flex flex-row h-full p-0 overflow-hidden">
        
        {/* Left Column: Conversation List */}
        <div className="w-1/3 min-w-[300px] border-r border-ui-border-base flex flex-col">
          <div className="p-4 border-b border-ui-border-base bg-ui-bg-subtle">
            <Heading level="h2">Inbox</Heading>
            <Input placeholder="Search messages..." className="mt-2" />
          </div>
          <div className="flex-1 overflow-y-auto">
            {/* Mock Conversation Item */}
            <div className="p-4 border-b border-ui-border-base hover:bg-ui-bg-subtle cursor-pointer flex justify-between items-start">
              <div>
                <Text size="base" weight="plus">John Doe</Text>
                <Text size="small" className="text-ui-fg-subtle truncate max-w-[200px]">Hey, is my order shipped yet?</Text>
              </div>
              <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">WhatsApp</span>
            </div>
            {/* Mock Conversation Item 2 */}
            <div className="p-4 border-b border-ui-border-base hover:bg-ui-bg-subtle cursor-pointer flex justify-between items-start bg-ui-bg-highlight">
              <div>
                <Text size="base" weight="plus">Jane Smith</Text>
                <Text size="small" className="text-ui-fg-subtle truncate max-w-[200px]">Love the new collection!</Text>
              </div>
              <span className="bg-pink-100 text-pink-800 text-xs px-2 py-1 rounded">Instagram</span>
            </div>
          </div>
        </div>

        {/* Middle Column: Chat Window */}
        <div className="flex-1 flex flex-col bg-ui-bg-base">
          {/* Chat Header */}
          <div className="p-4 border-b border-ui-border-base flex items-center justify-between">
            <Heading level="h2">Jane Smith</Heading>
            <Button size="small" variant="secondary">Resolve</Button>
          </div>
          
          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
            <div className="self-start bg-ui-bg-subtle p-3 rounded-lg max-w-[70%]">
              <Text>Love the new collection! When will the black hoodie be restocked?</Text>
              <Text size="small" className="text-ui-fg-muted mt-1">10:42 AM via Instagram</Text>
            </div>
            <div className="self-end bg-blue-100 p-3 rounded-lg max-w-[70%]">
              <Text className="text-blue-900">Hi Jane! Thank you! The black hoodie will be restocked this Friday.</Text>
              <Text size="small" className="text-blue-700 mt-1">10:45 AM (Sent by Admin)</Text>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-ui-border-base bg-ui-bg-subtle flex gap-2">
            <Input placeholder="Type a message..." className="flex-1" />
            <Button variant="primary">Send</Button>
          </div>
        </div>

        {/* Right Column: Customer Context */}
        <div className="w-1/4 min-w-[250px] border-l border-ui-border-base bg-ui-bg-subtle p-4 overflow-y-auto">
          <Heading level="h2" className="mb-4">Customer Context</Heading>
          
          <div className="bg-ui-bg-base p-4 rounded-lg border border-ui-border-base mb-4">
            <Text weight="plus" className="mb-2">Customer Profile</Text>
            <Text size="small"><span className="text-ui-fg-subtle">Email:</span> jane@example.com</Text>
            <Text size="small"><span className="text-ui-fg-subtle">Total Spend:</span> $450.00</Text>
            <Text size="small"><span className="text-ui-fg-subtle">Orders:</span> 3</Text>
          </div>

          <div className="bg-ui-bg-base p-4 rounded-lg border border-ui-border-base">
            <Text weight="plus" className="mb-2">Recent Order (#1042)</Text>
            <Text size="small" className="mb-1 text-ui-fg-subtle">Placed 2 days ago</Text>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 bg-gray-200 rounded"></div>
              <Text size="small">Medusa T-Shirt - Black / M</Text>
            </div>
            <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded">Processing</span>
          </div>
        </div>

      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Omnichat Inbox",
  icon: ChatBubbleLeftRight
})

export default OmnichatInboxPage
