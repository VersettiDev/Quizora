"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  ChevronRight,
  Compass,
  FlaskConical,
  Gamepad2,
  Heart,
  Menu,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { BrandMark } from "@/components/brand";
import { InfoNotice, LocalBadge } from "@/components/ui";
import { useGameData } from "@/lib/game-store";

const navigation = [
  { href: "/", label: "Explorar", icon: Compass },
  { href: "/partida/", label: "Partida", icon: Gamepad2 },
  { href: "/resultados/", label: "Resultados", icon: BarChart3 },
  { href: "/ranking/", label: "Ranking", icon: Trophy },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { persistent } = useGameData();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key !== "Tab") return;
      const links = sidebarRef.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!links?.length) return;
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    function handleResize() {
      if (window.innerWidth > 768) setMenuOpen(false);
    }
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      menuButton?.focus();
    };
  }, [menuOpen]);
  const current = navigation.find(
    (item) =>
      item.href === pathname ||
      (item.href !== "/" && pathname.startsWith(item.href.replace(/\/$/, ""))),
  );

  return (
    <div className="app-shell">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <aside
        ref={sidebarRef}
        id="menu-principal"
        className={`sidebar ${menuOpen ? "is-open" : ""}`}
        aria-label="Navegação principal"
      >
        <Link
          href="/"
          className="brand"
          onClick={() => setMenuOpen(false)}
          aria-label="Quizora, início"
        >
          <BrandMark />
          <span>
            quizora<span className="brand-dot">.</span>
          </span>
        </Link>
        <button
          ref={closeButtonRef}
          className="mobile-close icon-button"
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Fechar menu"
        >
          <X size={22} />
        </button>
        <div className="sidebar-section-label">SEU ESPAÇO DE DESCOBERTAS</div>
        <nav aria-label="Telas do Quizora">
          {navigation.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`nav-link ${current?.href === href ? "active" : ""}`}
              aria-current={current?.href === href ? "page" : undefined}
            >
              <Icon size={20} strokeWidth={1.7} aria-hidden="true" />
              <span>{label}</span>
              {current?.href === href && <span className="nav-active-dot" />}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="curiosity-card">
            <span className="curiosity-icon">
              <Sparkles size={21} />
            </span>
            <h3>Ser curioso faz bem.</h3>
            <p>Um novo assunto. Uma nova perspectiva. Todos os dias.</p>
            <span className="small-label">CONTINUE DESCOBRINDO</span>
          </div>
          <div className="local-profile">
            <div className="profile-avatar">Q</div>
            <div>
              <strong>Espaço de curiosidade</strong>
              <span>Seu ritmo, suas descobertas</span>
            </div>
            <Heart size={15} aria-hidden="true" />
          </div>
        </div>
      </aside>
      {menuOpen && (
        <button
          className="menu-backdrop"
          aria-label="Fechar menu de navegação"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="main-shell">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              ref={menuButtonRef}
              type="button"
              aria-controls="menu-principal"
              className="mobile-menu icon-button"
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <Menu size={23} />
            </button>
            <span className="breadcrumb-home">Seu universo</span>
            <ChevronRight size={14} aria-hidden="true" />
            <strong>{current?.label ?? "Explorar"}</strong>
          </div>
          <div className="topbar-right">
            <LocalBadge>{persistent ? "Salvo neste navegador" : "Nesta sessão"}</LocalBadge>
            <span className="topbar-divider" />
            <span className="preview-label">
              <FlaskConical size={16} aria-hidden="true" /> Sua próxima descoberta
            </span>
          </div>
        </header>
        <main id="conteudo" className="main-content" tabIndex={-1}>
          {!persistent && (
            <InfoNotice>
              O armazenamento está indisponível ou cheio. Você pode jogar, mas o progresso desta
              sessão pode ser perdido ao fechar ou recarregar a página.
            </InfoNotice>
          )}
          {children}
        </main>
        <footer className="app-footer">
          <span>
            © 2026 Quizora<span className="footer-separator">·</span>Feito para mentes curiosas.
          </span>
          <span>Aprenda. Jogue. Descubra.</span>
        </footer>
      </div>
    </div>
  );
}
