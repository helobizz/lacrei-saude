import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ChamadaFinal from "../ChamadaFinal";

describe("ChamadaFinal", () => {
  it("deve exibir o título e o link para buscar profissionais", () => {
    render(<ChamadaFinal />);

    expect(
      screen.getByRole("heading", {
        name: "O cuidado que você merece começa com acolhimento.",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: "Encontrar profissionais" })
    ).toHaveAttribute("href", "/buscar");
  });
});