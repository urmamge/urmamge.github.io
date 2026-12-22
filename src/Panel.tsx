import { Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import classes from './Subpage.module.css';

/** A titled box on the project pages, with a list of lines and/or anything else under it. */
export default function Panel({ title, lines, children }: { title: string; lines?: ReactNode[]; children?: ReactNode }) {
  return (
    <div className={classes.panel}>
      <Title order={2} fz="h4" mb="md">
        {title}
      </Title>
      {lines && (
        <Stack gap="sm">
          {lines.map((line, i) => (
            <Text key={i} c="dark.1" size="sm">
              {line}
            </Text>
          ))}
        </Stack>
      )}
      {children}
    </div>
  );
}
