const trigger = (inner) => `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="outline">Show dialog</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
${inner}
  </AlertDialogContent>
</AlertDialog>`;

const ind = (s, n) => s.split('\n').map((l) => ' '.repeat(n) + l).join('\n');

export default {
  name: 'Alert Dialog',
  short: 'Modal that interrupts the user and needs a response.',
  lead: 'Interrupts the user with important content and expects a response.',
  previewFile: 'AlertDialogPreview',
  usageImport: `import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from "@/components/ui/alert-dialog"`,
  usageCode: trigger(ind(`<AlertDialogHeader>
  <AlertDialogTitle>Title</AlertDialogTitle>
  <AlertDialogDescription>Description</AlertDialogDescription>
</AlertDialogHeader>
<AlertDialogFooter>
  <AlertDialogCancel>Cancel</AlertDialogCancel>
  <AlertDialogAction>Continue</AlertDialogAction>
</AlertDialogFooter>`, 4)),
  examples: [
    {
      id: 'default', title: 'Default', preview: 'AlertDialogDefault', desc: '',
      code: trigger(ind(`<AlertDialogHeader>
  <AlertDialogTitle>Save changes before leaving?</AlertDialogTitle>
  <AlertDialogDescription>
    You have unsaved changes. If you leave now, your recent edits will be lost.
  </AlertDialogDescription>
</AlertDialogHeader>
<AlertDialogFooter>
  <AlertDialogCancel>Stay on page</AlertDialogCancel>
  <AlertDialogAction>Save and leave</AlertDialogAction>
</AlertDialogFooter>`, 4)),
    },
    {
      id: 'with-icon', title: 'With Icon', preview: 'AlertDialogWithIcon',
      desc: 'Set icon to info or warning. Pass a checkbox to the start prop to place it on the left of the footer.',
      code: trigger(ind(`<AlertDialogHeader>
  <AlertDialogTitle icon="info">Enable automatic backups?</AlertDialogTitle>
  <AlertDialogDescription>
    Your data will be securely backed up to the cloud on a regular basis.
    You can change this anytime in your account settings.
  </AlertDialogDescription>
</AlertDialogHeader>
<AlertDialogFooter start={<Checkbox muted>Don't show again</Checkbox>}>
  <AlertDialogCancel>Not now</AlertDialogCancel>
  <AlertDialogAction>Enable backups</AlertDialogAction>
</AlertDialogFooter>`, 4)),
    },
    {
      id: 'one-button', title: 'One Button', preview: 'AlertDialogOneButton',
      desc: 'Leave out the cancel button when the user has only one way forward.',
      code: trigger(ind(`<AlertDialogHeader>
  <AlertDialogTitle>Session expired</AlertDialogTitle>
  <AlertDialogDescription>
    For your security, you have been signed out due to inactivity.
    Please sign in again to continue working.
  </AlertDialogDescription>
</AlertDialogHeader>
<AlertDialogFooter>
  <AlertDialogAction>Sign In</AlertDialogAction>
</AlertDialogFooter>`, 4)),
    },
    {
      id: 'destructive', title: 'Destructive', preview: 'AlertDialogDestructive',
      desc: 'Use the warning icon and the destructive prop for actions that cannot be undone.',
      code: trigger(ind(`<AlertDialogHeader>
  <AlertDialogTitle icon="warning">Permanently delete item?</AlertDialogTitle>
  <AlertDialogDescription>
    This action cannot be undone. The item will be permanently removed
    from your project and all shared folders.
  </AlertDialogDescription>
</AlertDialogHeader>
<AlertDialogFooter>
  <AlertDialogCancel>Cancel</AlertDialogCancel>
  <AlertDialogAction destructive>Delete permanently</AlertDialogAction>
</AlertDialogFooter>`, 4)),
    },
  ],
  anatomy: [
    ['AlertDialog', 'Root that holds the open state'],
    ['Trigger', 'Element that opens the dialog'],
    ['Overlay', 'Full-screen layer behind the dialog'],
    ['Content', 'Centered panel, up to 480px wide, radius 16'],
    ['Icon', 'Optional 20px icon before the title, info or warning'],
    ['Title', 'Heading, 18px medium'],
    ['Description', 'Supporting text, 14px muted'],
    ['Divider', '1px line between the text and the footer'],
    ['Footer', 'Right-aligned actions, optional checkbox on the left'],
    ['Cancel', 'Outline button that closes the dialog'],
    ['Action', 'Primary or destructive button that confirms'],
  ],
  props: [
    { name: 'AlertDialog', rows: [
      ['open', 'boolean', 'undefined'],
      ['defaultOpen', 'boolean', 'false'],
      ['onOpenChange', '(open: boolean) => void', 'undefined'],
    ] },
    { name: 'AlertDialogTitle', rows: [
      ['icon', '"info" | "warning"', 'undefined'],
    ] },
    { name: 'AlertDialogFooter', rows: [
      ['start', 'ReactNode', 'undefined'],
    ] },
    { name: 'AlertDialogAction', rows: [
      ['destructive', 'boolean', 'false'],
    ] },
  ],
};
