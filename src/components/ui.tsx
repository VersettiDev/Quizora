"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import {
  Atom,
  BookOpen,
  Clapperboard,
  Cpu,
  Globe2,
  Landmark,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { CategoryId } from "@/types/quiz";

const categoryIcons: Record<CategoryId, LucideIcon> = {
  gerais: Sparkles,
  ciencia: Atom,
  historia: Landmark,
  geografia: Globe2,
  tecnologia: Cpu,
  entretenimento: Clapperboard,
};

export function CategoryIcon({ id, size = 24 }: { id: CategoryId; size?: number }) {
  const Icon = categoryIcons[id];
  return <Icon size={size} strokeWidth={1.65} aria-hidden="true" />;
}

export function PageTransition({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function DemoBadge({ children = "Versão demonstrativa" }: { children?: ReactNode }) {
  return (
    <span className="demo-badge">
      <span aria-hidden="true" />
      {children}
    </span>
  );
}

export function DemoNotice({ children }: { children?: ReactNode }) {
  return (
    <div className="demo-notice">
      <BookOpen size={17} aria-hidden="true" />
      <p>
        {children ??
          "Você está explorando uma prévia. Perguntas, pontuações e participantes são demonstrativos."}
      </p>
    </div>
  );
}

export function PageHeading({
  eyebrow,
  title,
  description,
  aside,
}: {
  eyebrow: string;
  title: string;
  description: string;
  aside?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {aside}
    </div>
  );
}

export function ActionLink({
  href,
  children,
  secondary = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`${secondary ? "button-secondary" : "button-primary"} ${className}`}
    >
      {children}
    </Link>
  );
}
