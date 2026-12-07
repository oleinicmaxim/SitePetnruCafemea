import { useEffect, useState } from "react";
import styled from "styled-components";

const CasetaCeas = styled.div`
  margin-top: 20px;
  padding: 14px 20px;
  background-color: ${(props) => props.theme.card};
  border: 1px solid ${(props) => props.theme.bordura};
  border-left: 4px solid ${(props) => props.theme.accent};
  border-radius: 12px;

  p {
    margin: 4px 0;
  }
`;

function Ceas() {
  const [ora, setOra] = useState(() => new Date());

  useEffect(() => {
    const idCronometru = setInterval(() => {
      setOra(new Date());
    }, 1000);

    return () => {
      clearInterval(idCronometru);
    };
  }, []);

  const oraCurenta = ora.getHours();
  let mesaj = "Acum suntem închiși. Vă așteptăm de la 08:00.";

  if (oraCurenta >= 8 && oraCurenta < 20) {
    mesaj = "Acum suntem deschiși.";
  }

  return (
    <CasetaCeas>
      <p>Ora exactă: {ora.toLocaleTimeString("ro-RO")}</p>
      <p>{mesaj}</p>
    </CasetaCeas>
  );
}

export default Ceas;
