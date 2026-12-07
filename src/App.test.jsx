import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import App from "./App";

function afiseazaAplicatia(adresa) {
  render(
    <MemoryRouter initialEntries={[adresa]}>
      <App />
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
});

test("coșul este gol la prima vizită", async () => {
  afiseazaAplicatia("/cos");

  expect(await screen.findByText("Coșul este gol.")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Coș (0)" })).toBeInTheDocument();
});

test("produsul adăugat apare în coș, cu totalul corect", async () => {
  const user = userEvent.setup();
  afiseazaAplicatia("/meniu/3");

  await user.click(screen.getByRole("button", { name: "Adaugă în coș" }));
  await user.click(screen.getByRole("button", { name: "Adaugă în coș" }));
  await user.click(screen.getByRole("link", { name: "Coș (2)" }));

  expect(await screen.findByText("Total: 110 lei")).toBeInTheDocument();
  expect(screen.getByRole("heading", { name: "Cheesecake" })).toBeInTheDocument();
});

test("butonul Golește coșul elimină toate produsele", async () => {
  const user = userEvent.setup();
  afiseazaAplicatia("/meniu/1");

  await user.click(screen.getByRole("button", { name: "Adaugă în coș" }));
  await user.click(screen.getByRole("link", { name: "Coș (1)" }));
  await user.click(await screen.findByRole("button", { name: "Golește coșul" }));

  expect(screen.getByText("Coșul este gol.")).toBeInTheDocument();
  expect(screen.queryByText("Total: 45 lei")).not.toBeInTheDocument();
});

test("pentru un produs inexistent afișează mesajul potrivit", () => {
  afiseazaAplicatia("/meniu/99");

  expect(screen.getByText("Produsul nu a fost găsit")).toBeInTheDocument();
});

test("meniul afișează produsele primite de la server", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue({
    ok: true,
    json: async () => [{ id: 1, denumire: "Cappuccino", pret: 45, disponibil: true }]
  });

  afiseazaAplicatia("/meniu");

  expect(screen.getByText("Meniul se încarcă...")).toBeInTheDocument();
  expect(await screen.findByText("Cappuccino")).toBeInTheDocument();
  expect(globalThis.fetch).toHaveBeenCalledWith("/api/produse.json");
});

test("meniul afișează un mesaj când serverul răspunde cu eroare", async () => {
  vi.spyOn(globalThis, "fetch").mockResolvedValue({ ok: false, status: 500 });

  afiseazaAplicatia("/meniu");

  expect(
    await screen.findByText("Meniul nu a putut fi încărcat. Încercați mai târziu.")
  ).toBeInTheDocument();
});
