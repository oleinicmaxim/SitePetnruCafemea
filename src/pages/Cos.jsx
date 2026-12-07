import { useContext } from "react";
import CosContext from "../context/CosContext";
import produse from "../data/produse";

function Cos() {
  const { cos, dispatch } = useContext(CosContext);

  if (cos.length === 0) {
    return (
      <section>
        <h2>Coșul tău</h2>
        <p>Coșul este gol.</p>
      </section>
    );
  }

  let total = 0;
  for (const linie of cos) {
    const produs = produse.find((element) => element.id === linie.id);
    total = total + produs.pret * linie.cantitate;
  }

  const PRAG_LIVRARE = 200;
  const procent = Math.min((total / PRAG_LIVRARE) * 100, 100);

  function handleGoleste() {
    dispatch({ type: "goleste" });
  }

  return (
    <section>
      <h2>Coșul tău</h2>

      {cos.map((linie) => {
        const produs = produse.find((element) => element.id === linie.id);

        return (
          <article className="linie-cos" key={linie.id}>
            <h3>{produs.denumire}</h3>
            <p className="pret">{produs.pret} lei</p>
            <div className="cantitate">
              <button onClick={() => dispatch({ type: "scade", id: linie.id })}>-</button>
              <span>{linie.cantitate}</span>
              <button onClick={() => dispatch({ type: "adauga", id: linie.id })}>+</button>
            </div>
            <button onClick={() => dispatch({ type: "elimina", id: linie.id })}>
              Elimină
            </button>
          </article>
        );
      })}

      <div className="livrare">
        <p>
          {total >= PRAG_LIVRARE
            ? "Livrarea este gratuită."
            : "Mai adăugați produse de " + (PRAG_LIVRARE - total) + " lei pentru livrare gratuită."}
        </p>
        <div className="bara">
          <div className="bara-umplere" style={{ width: procent + "%" }} />
        </div>
      </div>

      <div className="total-cos">
        <p>Total: {total} lei</p>
        <button onClick={handleGoleste}>Golește coșul</button>
      </div>
    </section>
  );
}

export default Cos;
