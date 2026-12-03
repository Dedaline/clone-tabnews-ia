"use client";

import { useState } from "react";

// Erro proposital do ESLint: hook chamado dentro de uma condição (react-hooks/rules-of-hooks).
export default function ErroEslint({ mostrar }) {
  if (mostrar) {
    const [valor] = useState(0);
    return <p>{valor}</p>;
  }
  return null;
}
