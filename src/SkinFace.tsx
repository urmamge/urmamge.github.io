import classes from './App.module.css';

/** The face off the Minecraft skin the site is wearing (--site-skin). */
export default function SkinFace({ className }: { className?: string }) {
  return (
    <div className={className ? `${classes.face} ${className}` : classes.face} role="img" aria-label="Minecraft skin face">
      <div className={classes.faceBase} />
      <div className={classes.faceHat} />
    </div>
  );
}
