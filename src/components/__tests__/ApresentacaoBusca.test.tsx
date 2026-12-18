import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import ApresentacaoBusca from "../ApresentacaoBusca";

describe("ApresentacaoBusca", () => {
  it("deve exibir o título da seção", () => {
    render(<ApresentacaoBusca />);

    expect(
      screen.getByRole("heading")
    ).toBeInTheDocument();
  });
});