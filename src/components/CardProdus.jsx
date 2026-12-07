import { memo } from "react";
import { Link } from "react-router";
import styled from "styled-components";

const Caseta = styled.article`
  background-color: ${(props) => props.theme.card};
  color: ${(props) => props.theme.text};
  border: 1px solid ${(props) => props.theme.bordura};
  border-radius: 14px;
  padding: 20px 24px;
  margin-bottom: 16px;
  box-shadow: 0 6px 18px rgba(60, 40, 20, 0.06);
  opacity: ${(props) => (props.$indisponibil ? 0.5 : 1)};

  h3 {
    margin: 0 0 6px;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 22px;
    font-weight: normal;
  }

  a {
    color: ${(props) => props.theme.accent};
    font-weight: 600;
    margin-right: 16px;
  }
`;

function CardProdus({ produs, onAdauga }) {
  function handleAdauga() {
    onAdauga(produs.id);
  }

  return (
    <Caseta $indisponibil={!produs.disponibil}>
      <h3>{produs.denumire}</h3>
      <p className="pret">{produs.pret} lei</p>
      {produs.disponibil ? (
        <div>
          <Link to={"/meniu/" + produs.id}>Vezi detalii</Link>
          <button onClick={handleAdauga}>Adaugă în coș</button>
        </div>
      ) : (
        <p className="mesaj-indisponibil">Indisponibil momentan</p>
      )}
    </Caseta>
  );
}

export default memo(CardProdus);
