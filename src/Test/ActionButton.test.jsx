
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { ActionButton } from "../ActionButton";

test("renderiza o texto corretamente", () => {
  render(<ActionButton label="Teste" labelColor="red" />);
  expect(screen.getByText("Teste")).toBeInTheDocument();
});

test("aplica a cor correta no texto", () => {
  render(<ActionButton label="Teste" labelColor="blue" />);
  expect(screen.getByText("Teste")).toHaveStyle({ color: "blue" });
});

test("executa console.log ao clicar", () => {
  const spy = jest.spyOn(console, "log").mockImplementation(() => {});
  render(<ActionButton label="Teste" labelColor="black" />);
  fireEvent.click(screen.getByText("Clique aqui"));
  expect(spy).toHaveBeenCalledWith("ACTION_CLICK");
  spy.mockRestore();
});
