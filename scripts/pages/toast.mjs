export default {
  name: 'Toast',
  short: 'Temporary notification messages.',
  lead: 'A short message that appears at the bottom right of the screen and closes by itself. Several toasts stack on top of each other.',
  previewFile: 'ToastPreview',
  usageImport: `import { Toaster, toast } from "@/components/ui/toast"`,
  usageCode: `// once, near the root of the app
<Toaster />

// anywhere
toast("Link copied to clipboard")`,
  examples: [
    {
      id: 'default', title: 'Default', preview: 'ToastDefault',
      desc: 'Text only. Place one Toaster in your layout. The toast is about 380px wide and closes after 4 seconds.',
      code: `<Button variant="outline" onClick={() => toast("Link copied to clipboard")}>
  Show toast
</Button>`,
    },
    {
      id: 'with-description', title: 'With Title and Description', preview: 'ToastWithDescription',
      desc: 'The first argument is the title, the description goes into the options.',
      code: `toast("Meeting scheduled", {
  description: "Design review on Friday at 10:00.",
})`,
    },
    {
      id: 'success', title: 'Success', preview: 'ToastSuccess', desc: '',
      code: `toast.success("Profile updated", {
  description: "Your changes have been saved.",
})`,
    },
    {
      id: 'warning', title: 'Warning', preview: 'ToastWarning', desc: '',
      code: `toast.warning("Storage almost full", {
  description: "You have used 95% of your 10 GB plan.",
})`,
    },
    {
      id: 'error', title: 'Error', preview: 'ToastError', desc: '',
      code: `toast.error("Upload failed", {
  description: "The file is larger than 25 MB.",
})`,
    },
    {
      id: 'info', title: 'Info', preview: 'ToastInfo', desc: '',
      code: `toast.info("Scheduled maintenance", {
  description: "The service will be offline on Sunday from 2:00 to 3:00.",
})`,
    },
    {
      id: 'with-action', title: 'With Action', preview: 'ToastWithAction',
      desc: 'A button under the text. Clicking it runs onClick and closes the toast.',
      code: `toast("Message archived", {
  action: { label: "Undo", onClick: () => toast.success("Message restored") },
})`,
    },
    {
      id: 'loading', title: 'Loading', preview: 'ToastLoading',
      desc: 'Stays open until it is updated or closed. Pass the same id to turn it into another toast.',
      code: `const id = toast.loading("Exporting project...")

// later
toast.success("Export complete", {
  id,
  description: "project-v2.zip is ready to download.",
})`,
    },
  ],
  anatomy: [
    ['Box', 'Width about 380px, padding 16, radius 12, 1px stroke in the color of the type, 8px between stacked toasts'],
    ['Position', 'Bottom right of the screen, 24px from the edges. New toasts appear at the bottom and push older ones up'],
    ['Title', 'Geist Mono 14/20, medium, white'],
    ['Description', 'Geist Mono 12/20, medium, A0A0A0, aligned with the title'],
    ['Icon', '16px in the color of the type, 8px before the title. Loading uses the Spinner'],
    ['Action', 'Small white button under the text'],
    ['Motion', 'Enters with opacity and an 8px slide in 250ms, leaves in 150ms. Hovering pauses the timer'],
  ],
  props: [
    { name: 'toast(title, options)', rows: [
      ['description', 'ReactNode', 'undefined'],
      ['duration', 'number (ms)', '4000'],
      ['action', '{ label: string; onClick?: () => void }', 'undefined'],
      ['closable', 'boolean', 'false'],
      ['id', 'string | number', 'auto'],
    ] },
    { name: 'toast methods', rows: [
      ['toast.success / warning / error / info', '(title, options) => id', '-'],
      ['toast.loading', '(title, options) => id', '-'],
      ['toast.dismiss', '(id?) => void', '-'],
    ] },
  ],
};
