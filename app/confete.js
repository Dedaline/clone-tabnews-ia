"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carregado sob demanda: a biblioteca fica fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    // Respeita quem pediu menos animação ao sistema operacional.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={400}
      // Desmonta o canvas e remove o listener de resize quando a animação acaba.
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", pointerEvents: "none" }}
    />
  );
}
