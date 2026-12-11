import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="not-found">
      <span className="eyebrow">UMA NOVA DIREÇÃO</span>
      <span className="error-number">404</span>
      <h1>Essa descoberta ainda não está por aqui.</h1>
      <p>Mas há um universo de perguntas esperando por você.</p>
      <Link href="/" className="button-primary">
        <Compass size={17} />
        Voltar a explorar
      </Link>
    </div>
  );
}
