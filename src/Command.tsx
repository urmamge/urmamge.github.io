import { Fragment } from 'react';
import classes from './Subpage.module.css';

/** A command to copy. It only wraps at spaces, since browsers also wrap after a dash and "-File" ends up as "-" and "File". */
export default function Command({ children }: { children: string }) {
  return (
    <code className={classes.command}>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span>{word}</span>
        </Fragment>
      ))}
    </code>
  );
}
