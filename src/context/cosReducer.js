function cosReducer(cos, actiune) {
  switch (actiune.type) {
    case "adauga": {
      const linieExistenta = cos.find((linie) => linie.id === actiune.id);

      if (linieExistenta) {
        return cos.map((linie) => {
          if (linie.id === actiune.id) {
            return { ...linie, cantitate: linie.cantitate + 1 };
          }

          return linie;
        });
      }

      return [...cos, { id: actiune.id, cantitate: 1 }];
    }

    case "scade": {
      const linie = cos.find((element) => element.id === actiune.id);

      if (linie.cantitate === 1) {
        return cos.filter((element) => element.id !== actiune.id);
      }

      return cos.map((element) => {
        if (element.id === actiune.id) {
          return { ...element, cantitate: element.cantitate - 1 };
        }

        return element;
      });
    }

    case "elimina":
      return cos.filter((linie) => linie.id !== actiune.id);

    case "goleste":
      return [];

    default:
      throw new Error("Acțiune necunoscută: " + actiune.type);
  }
}

export default cosReducer;
