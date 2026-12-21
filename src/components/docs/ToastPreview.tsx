import * as React from 'react';
import { Button } from '../ui/Button';
import { Toaster, toast } from '../ui/Toast';

// The first preview also mounts the Toaster, which renders every toast of the page at the bottom right.
export function ToastDefault() {
  return (
    <>
      <Button variant="outline" onClick={() => toast('Link copied to clipboard')}>Show toast</Button>
      <Toaster />
    </>
  );
}

export function ToastWithDescription() {
  return (
    <Button
      variant="outline"
      onClick={() => toast('Meeting scheduled', { description: 'Design review on Friday at 10:00.' })}
    >
      Show with description
    </Button>
  );
}

export function ToastSuccess() {
  return (
    <Button
      variant="success"
      onClick={() => toast.success('Profile updated', { description: 'Your changes have been saved.' })}
    >
      Show success
    </Button>
  );
}

export function ToastWarning() {
  return (
    <Button
      variant="warning"
      onClick={() => toast.warning('Storage almost full', { description: 'You have used 95% of your 10 GB plan.' })}
    >
      Show warning
    </Button>
  );
}

export function ToastError() {
  return (
    <Button
      variant="destructive"
      onClick={() => toast.error('Upload failed', { description: 'The file is larger than 25 MB.' })}
    >
      Show error
    </Button>
  );
}

export function ToastInfo() {
  return (
    <Button
      variant="info"
      onClick={() => toast.info('Scheduled maintenance', { description: 'The service will be offline on Sunday from 2:00 to 3:00.' })}
    >
      Show info
    </Button>
  );
}

export function ToastWithAction() {
  return (
    <Button
      variant="outline"
      onClick={() => toast('Message archived', { action: { label: 'Undo', onClick: () => toast.success('Message restored') } })}
    >
      Show with action
    </Button>
  );
}

export function ToastLoading() {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const id = toast.loading('Exporting project...');
        setTimeout(() => toast.success('Export complete', { id, description: 'project-v2.zip is ready to download.' }), 2000);
      }}
    >
      Show loading
    </Button>
  );
}
