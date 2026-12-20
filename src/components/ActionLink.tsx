import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: "primary" | "secondary";
}

export function ActionLink({
  children,
  variant = "secondary",
  className = "",
  ...props
}: ActionLinkProps) {
  const base =
    "inline-flex min-h-11 max-w-full items-center justify-center rounded-full px-5 text-center text-sm font-semibold transition";
  const variants = {
    primary:
      "bg-[var(--accent)] text-[var(--accent-foreground)] hover:opacity-90",
    secondary:
      "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--muted)]",
  };

  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
