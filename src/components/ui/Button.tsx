"use client";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type ButtonVariant = "outline" | "filled" | "white";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

// When used as a link
interface ButtonLinkProps extends ButtonBaseProps {
  href: string;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

// When used as a button
interface ButtonActionProps extends ButtonBaseProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

type ButtonProps = ButtonLinkProps | ButtonActionProps;

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-1.5 text-sm",
  md: "px-6 py-2 text-lg",
  lg: "px-8 py-3 text-xl",
};

const variantStyles: Record<ButtonVariant, string> = {
  outline:
    "border border-white/80 text-white bg-transparent hover:bg-white/10 hover:border-white",
  filled:
    "border border-accent-gold bg-accent-gold text-primary-dark hover:bg-accent-gold/90",
  white:
    "bg-white text-primary-dark font-medium hover:bg-gray-100",
};

export default function Button({
  variant = "outline",
  size = "md",
  children,
  className,
  id,
  href,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-normal tracking-wide rounded-lg transition-all duration-250 ease-out cursor-pointer select-none whitespace-nowrap",
    sizeStyles[size],
    variantStyles[variant],
    className,
  );

  // Render as Link
  if (href !== undefined) {
    return (
      <Link href={href} className={classes} id={id} onClick={onClick}>
        {children}
      </Link>
    );
  }

  // Render as button
  const { type = "button", disabled } = rest as ButtonActionProps;
  return (
    <button
      type={type}
      className={classes}
      id={id}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
