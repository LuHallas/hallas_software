import Link from "next/link";
import styles from "./Button.module.css";

const WHATSAPP = "https://wa.me/5515997509313";

interface ButtonProps {
  href: string;
  variant?: "primary" | "outline";
  children: React.ReactNode;
  external?: boolean;
}

export default function Button({
  href,
  variant = "primary",
  children,
  external = false,
}: ButtonProps) {
  const className = variant === "primary" ? styles.primary : styles.outline;
  const finalHref = href === "/contato" ? WHATSAPP : href;
  const isExternal = external || href === "/contato";

  if (isExternal) {
    return (
      <a href={finalHref} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={finalHref} className={className}>
      {children}
    </Link>
  );
}