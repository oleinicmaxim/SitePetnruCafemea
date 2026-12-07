import { render, screen } from "@testing-library/react";
import Contacte from "./Contacte";

test("afișează titlul și telefonul cafenelei", () => {
  render(<Contacte />);

  expect(screen.getByRole("heading", { name: "Contacte" })).toBeInTheDocument();
  expect(screen.getByText("Telefon: 069123456")).toBeInTheDocument();
});

test("cele trei metode de căutare", async () => {
  render(<Contacte />);

  expect(screen.getByText("Telefon: 069123456")).toBeInTheDocument();
  expect(screen.queryByText("Coșul este gol.")).toBeNull();
  expect(await screen.findByText("Adresa: str. Florilor 12")).toBeInTheDocument();
});
