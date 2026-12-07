import { useContext } from "react";
import { Link, useParams } from "react-router";
import CosContext from "../context/CosContext";
import produse from "../data/produse";

function DetaliiProdus() {
  const { id } = useParams();
  const { dispatch } = useContext(CosContext);
  const produs = produse.find((element) => element.id === Number(id));

  if (!produs) {
    return (
      <section>
        <h2>Produsul nu a fost găsit</h2>
        <p>În meniu nu există un produs cu id-ul {id}.</p>
        <Link to="/meniu">Înapoi la meniu</Link>
      </section>
    );
  }

  function handleAdauga() {
    dispatch({ type: "adauga", id: produs.id });
  }

  return (
    <section className="detalii">
      <h2>{produs.denumire}</h2>
      <p>{produs.descriere}</p>
      <p className="pret">{produs.pret} lei</p>
      <button onClick={handleAdauga}>Adaugă în coș</button>
      <Link to="/meniu">Înapoi la meniu</Link>
    </section>
  );
}

export default DetaliiProdus;
