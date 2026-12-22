import { Stack, Text } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './Subpage.module.css';

/** Numbered install or setup steps on the project pages. */
export default function Steps({ steps }: { steps: ReactNode[] }) {
  return (
    <Stack gap="md">
      {steps.map((step, i) => (
        <div key={i} className={classes.step}>
          <span className={classes.stepNumber}>{i + 1}</span>
          <Text c="dark.1" size="sm" pt={4} style={{ minWidth: 0 }}>
            {step}
          </Text>
        </div>
      ))}
    </Stack>
  );
}
