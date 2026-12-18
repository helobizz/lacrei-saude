import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Pilares from "../Pilares";

describe("Pilares", () => {
  it("deve exibir os três pilares da Lacrei Saúde", () => {
    render(<Pilares />);

    expect(
      screen.getByRole("heading", { name: "Nossos pilares" })
    ).toBeInTheDocument();

    expect(screen.getByRole("heading", { name: "Inclusão" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Acolhimento" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Segurança" })).toBeInTheDocument();
  });
});