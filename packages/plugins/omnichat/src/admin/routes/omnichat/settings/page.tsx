import { defineRouteConfig } from "@medusajs/admin-sdk"
import { Container, Heading, Text, Button, Input } from "@medusajs/ui"
import { CogSixTooth } from "@medusajs/icons"

const OmnichatSettingsPage = () => {
  return (
    <div className="flex flex-col gap-y-4">
      <Container className="p-0">
        <div className="flex items-center justify-between px-6 py-4 border-b border-ui-border-base">
          <div>
            <Heading level="h1" className="text-ui-fg-base">Omnichat Settings</Heading>
            <Text className="text-ui-fg-subtle text-small mt-1">Configure native integrations for WhatsApp, Facebook, Instagram, and TikTok.</Text>
          </div>
          <Button size="small" variant="primary">
            Save Credentials
          </Button>
        </div>

        <div className="p-6 grid grid-cols-1 gap-8 max-w-2xl">
          {/* WhatsApp / Meta Section */}
          <div className="flex flex-col gap-4">
            <Heading level="h2" className="text-ui-fg-base border-b pb-2">Meta / WhatsApp Configuration</Heading>
            <div className="flex flex-col gap-1">
              <Text size="small" weight="plus">App ID</Text>
              <Input placeholder="Enter Meta App ID" />
            </div>
            <div className="flex flex-col gap-1">
              <Text size="small" weight="plus">App Secret</Text>
              <Input type="password" placeholder="Enter Meta App Secret" />
            </div>
            <div className="flex flex-col gap-1">
              <Text size="small" weight="plus">WhatsApp Phone Number ID</Text>
              <Input placeholder="Enter WhatsApp Phone Number ID" />
            </div>
            <div className="flex flex-col gap-1">
              <Text size="small" weight="plus">System User Access Token</Text>
              <Input type="password" placeholder="Enter Permanent Access Token" />
            </div>
          </div>

          {/* TikTok Section */}
          <div className="flex flex-col gap-4">
            <Heading level="h2" className="text-ui-fg-base border-b pb-2">TikTok Configuration</Heading>
            <div className="flex flex-col gap-1">
              <Text size="small" weight="plus">TikTok Client Key</Text>
              <Input placeholder="Enter TikTok Client Key" />
            </div>
            <div className="flex flex-col gap-1">
              <Text size="small" weight="plus">TikTok Client Secret</Text>
              <Input type="password" placeholder="Enter TikTok Client Secret" />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export const config = defineRouteConfig({
  label: "Omnichat Settings",
  icon: CogSixTooth
})

export default OmnichatSettingsPage
