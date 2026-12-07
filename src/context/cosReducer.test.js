import cosReducer from "./cosReducer";

describe("cosReducer", () => {
  test("adaugă în coșul gol un produs cu cantitatea 1", () => {
    const cos = [];

    const rezultat = cosReducer(cos, { type: "adauga", id: 3 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 1 }]);
  });

  test("crește cantitatea unui produs aflat deja în coș", () => {
    const cos = [{ id: 3, cantitate: 1 }];

    const rezultat = cosReducer(cos, { type: "adauga", id: 3 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 2 }]);
  });

  test("scoate produsul din coș când scade de la cantitatea 1", () => {
    const cos = [
      { id: 1, cantitate: 2 },
      { id: 3, cantitate: 1 }
    ];

    const rezultat = cosReducer(cos, { type: "scade", id: 3 });

    expect(rezultat).toEqual([{ id: 1, cantitate: 2 }]);
  });

  test("elimină un produs, oricare ar fi cantitatea lui", () => {
    const cos = [
      { id: 1, cantitate: 4 },
      { id: 3, cantitate: 1 }
    ];

    const rezultat = cosReducer(cos, { type: "elimina", id: 1 });

    expect(rezultat).toEqual([{ id: 3, cantitate: 1 }]);
  });

  test("golește coșul", () => {
    const cos = [{ id: 1, cantitate: 2 }];

    const rezultat = cosReducer(cos, { type: "goleste" });

    expect(rezultat).toEqual([]);
  });

  test("nu modifică array-ul primit", () => {
    const cos = [{ id: 1, cantitate: 2 }];

    cosReducer(cos, { type: "adauga", id: 1 });

    expect(cos).toEqual([{ id: 1, cantitate: 2 }]);
  });

  test("aruncă o eroare pentru o acțiune necunoscută", () => {
    expect(() => cosReducer([], { type: "golește" })).toThrow("Acțiune necunoscută");
  });
});
