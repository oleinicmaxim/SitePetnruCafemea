import stiluri from "./Contacte.module.css";

function Contacte() {
  return (
    <section>
      <h2>Contacte</h2>
      <p>Adresa: str. Florilor 12</p>
      <p>Telefon: 069123456</p>
      <p>Program: zilnic, între 08:00 și 20:00</p>
      <p className={stiluri.detalii}>Sâmbăta și duminica bucătăria se închide la 18:00.</p>
    </section>
  );
}

export default Contacte;
