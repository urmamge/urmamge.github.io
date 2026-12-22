import { Button } from '@mantine/core';
import { IconCoffee } from '@tabler/icons-react';
import { kofiUrl } from './links';

/** Small "support me" link to Ko-fi, beside the title on listing and project pages. */
export default function KofiButton() {
  return (
    <Button
      component="a"
      href={kofiUrl}
      target="_blank"
      rel="noopener noreferrer"
      variant="outline"
      color="accent"
      size="xs"
      radius="xl"
      leftSection={<IconCoffee size={14} />}
    >
      Support me on Ko-fi
    </Button>
  );
}
