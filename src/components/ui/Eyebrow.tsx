import styles from "./Eyebrow.module.css";

interface EyebrowProps {
  children: React.ReactNode;
  color?: string;
}

export default function Eyebrow({
  children,
  color = "var(--cyan)",
}: EyebrowProps) {
  return (
    <div className={styles.eyebrow} style={{ color }}>
      {children}
    </div>
  );
}