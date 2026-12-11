"use client";

import { Compass } from "lucide-react";
import { ActionLink, PageTransition } from "./ui";

export function GameEmptyState({ title, description }: { title: string; description: string }) {
  return (
    <PageTransition>
      <div className="not-found">
        <span className="eyebrow">SUA PRÓXIMA DESCOBERTA</span>
        <Compass size={42} className="empty-icon" aria-hidden="true" />
        <h1>{title}</h1>
        <p>{description}</p>
        <ActionLink href="/">Escolher um desafio</ActionLink>
      </div>
    </PageTransition>
  );
}

export function GameLoading() {
  return (
    <div className="not-found" role="status">
      <p>Carregando suas descobertas…</p>
    </div>
  );
}
