import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import CosContext from "../context/CosContext";
import CardProdus from "../components/CardProdus";

function calculeazaPretMediu(produse) {
  if (produse.length === 0) {
    return 0;
  }

  let suma = 0;
  for (const produs of produse) {
    suma = suma + produs.pret;
  }

  return Math.round(suma / produse.length);
}

function Meniu() {
  const { dispatch } = useContext(CosContext);
  const [produse, setProduse] = useState([]);
  const [seIncarca, setSeIncarca] = useState(true);
  const [eroare, setEroare] = useState("");
  const [cautare, setCautare] = useState("");

  useEffect(() => {
    async function incarcaProduse() {
      try {
        const raspuns = await fetch("/api/produse.json");

        if (!raspuns.ok) {
          throw new Error("Serverul a răspuns cu codul " + raspuns.status);
        }

        const date = await raspuns.json();
        setProduse(date);
      } catch (err) {
        console.log(err);
        setEroare("Meniul nu a putut fi încărcat. Încercați mai târziu.");
      }

      setSeIncarca(false);
    }

    incarcaProduse();
  }, []);

  const pretMediu = useMemo(() => calculeazaPretMediu(produse), [produse]);

  const handleAdauga = useCallback(
    (id) => {
      dispatch({ type: "adauga", id: id });
    },
    [dispatch]
  );

  if (seIncarca) {
    return (
      <section>
        <h2>Meniu</h2>
        <p>Meniul se încarcă...</p>
      </section>
    );
  }

  if (eroare) {
    return (
      <section>
        <h2>Meniu</h2>
        <p className="eroare">{eroare}</p>
      </section>
    );
  }

  const produseAfisate = produse.filter((produs) =>
    produs.denumire.toLowerCase().includes(cautare.toLowerCase())
  );

  function handleCautare(event) {
    setCautare(event.target.value);
  }

  return (
    <section>
      <h2>Meniu</h2>
      <input
        className="cautare"
        type="text"
        placeholder="Caută un produs"
        value={cautare}
        onChange={handleCautare}
      />
      <p className="pret-mediu">Prețul mediu: {pretMediu} lei</p>
      {produseAfisate.map((produs) => (
        <CardProdus key={produs.id} produs={produs} onAdauga={handleAdauga} />
      ))}
    </section>
  );
}

export default Meniu;
