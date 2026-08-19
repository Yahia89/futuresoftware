import { ReactNode } from "react";

export function Container({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "main" | "footer" | "header";
}) {
  return (
    <Tag
      className={`mx-auto w-full px-[var(--container-px)] max-w-[var(--container-max)] ${className}`}
    >
      {children}
    </Tag>
  );
}
