import { useContext } from "react";
import { NavLink } from "react-router";
import CosContext from "../context/CosContext";
import "./Navigare.css";

function Navigare() {
  const { cos } = useContext(CosContext);

  let numarBucati = 0;
  for (const linie of cos) {
    numarBucati = numarBucati + linie.cantitate;
  }

  return (
    <nav className="navigare">
      <NavLink to="/">Acasă</NavLink>
      <NavLink to="/meniu">Meniu</NavLink>
      <NavLink to="/contacte">Contacte</NavLink>
      <NavLink to="/cos">Coș ({numarBucati})</NavLink>
    </nav>
  );
}

export default Navigare;
