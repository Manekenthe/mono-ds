export default {
  name: 'Tabs',
  short: 'Switch between content panels.',
  lead: 'Shows one panel at a time. The list of tabs stays in place and only the content below it changes.',
  previewFile: 'TabsPreview',
  usageImport: `import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"`,
  usageCode: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Key metrics and activity.</TabsContent>
  <TabsContent value="analytics">Traffic and usage trends.</TabsContent>
</Tabs>`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'TabsDefault',
      desc: 'Tabs in a filled container. The selected tab has a darker background. 12px between the tabs and the content.',
      code: `<Tabs defaultValue="overview">
  <TabsList>
    <TabsTrigger value="overview">Overview</TabsTrigger>
    <TabsTrigger value="analytics">Analytics</TabsTrigger>
    <TabsTrigger value="reports">Reports</TabsTrigger>
  </TabsList>
  <TabsContent value="overview">Key metrics and activity.</TabsContent>
  <TabsContent value="analytics">Traffic and usage trends.</TabsContent>
  <TabsContent value="reports">Custom team summaries.</TabsContent>
</Tabs>`,
    },
    {
      id: 'vertical', title: 'Vertical', preview: 'TabsVertical',
      desc: 'Set orientation to vertical. The tabs stack and the content sits next to them. Arrow up and down move between tabs.',
      code: `<Tabs defaultValue="account" orientation="vertical">
  <TabsList>
    <TabsTrigger value="profile">Profile</TabsTrigger>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="notifications">Notifications</TabsTrigger>
  </TabsList>
  <TabsContent value="profile">Name, avatar, and bio.</TabsContent>
  <TabsContent value="account">Email, password, and security.</TabsContent>
  <TabsContent value="notifications">Email and desktop alerts.</TabsContent>
</Tabs>`,
    },
    {
      id: 'underline', title: 'Underline', preview: 'TabsUnderline',
      desc: 'No container. A 1px line runs under the list and a 2px white line marks the selected tab.',
      code: `<Tabs defaultValue="details" variant="underline">
  <TabsList>
    <TabsTrigger value="details">Details</TabsTrigger>
    <TabsTrigger value="activity">Activity</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="details">Summary of the selected item.</TabsContent>
  <TabsContent value="activity">Recent changes and comments.</TabsContent>
  <TabsContent value="settings">Visibility and permissions.</TabsContent>
</Tabs>`,
    },
    {
      id: 'vertical-underline', title: 'Vertical Underline', preview: 'TabsVerticalUnderline',
      desc: 'The underline variant in a vertical layout. The lines run along the left edge of the list.',
      code: `<Tabs defaultValue="general" variant="underline" orientation="vertical">
  <TabsList>
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="members">Members</TabsTrigger>
    <TabsTrigger value="integrations">Integrations</TabsTrigger>
  </TabsList>
  <TabsContent value="general">Workspace name and URL.</TabsContent>
  <TabsContent value="members">People with access.</TabsContent>
  <TabsContent value="integrations">Connected apps and services.</TabsContent>
</Tabs>`,
    },
  ],
  anatomy: [
    ['Tab', 'Geist Mono 14/20, padding 12 / 6, radius 8. Default A0A0A0, hover and selected FFFFFF'],
    ['Selected tab', 'Background 121212 (default variant)'],
    ['Container', 'Padding 4, background 1A1A1A, radius 12, 4px between tabs'],
    ['Underline', 'Track 1px 2A2A2A, indicator 2px FFFFFF'],
    ['Content', 'Geist Mono 12/16, A0A0A0'],
    ['Spacing', '12px between the tabs and the content, 16px in the vertical layout'],
  ],
  props: [
    { name: 'Tabs', rows: [
      ['defaultValue', 'string', 'undefined'],
      ['value', 'string', 'undefined'],
      ['onValueChange', '(value: string) => void', 'undefined'],
      ['orientation', '"horizontal" | "vertical"', '"horizontal"'],
      ['variant', '"default" | "underline"', '"default"'],
    ] },
    { name: 'TabsTrigger', rows: [
      ['value', 'string', '-'],
      ['disabled', 'boolean', 'false'],
    ] },
    { name: 'TabsContent', rows: [
      ['value', 'string', '-'],
    ] },
  ],
};
