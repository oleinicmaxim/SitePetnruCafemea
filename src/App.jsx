import { lazy, Suspense, useEffect, useReducer, useState } from "react";
import { Routes, Route } from "react-router";
import styled, { ThemeProvider } from "styled-components";
import CosContext from "./context/CosContext";
import cosReducer from "./context/cosReducer";
import { temaDeschisa, temaInchisa } from "./teme";
import StilGlobal from "./StilGlobal";
import Navigare from "./components/Navigare";
import Acasa from "./pages/Acasa";
import Meniu from "./pages/Meniu";
import DetaliiProdus from "./pages/DetaliiProdus";
import PaginaNegasita from "./pages/PaginaNegasita";

const Cos = lazy(() => import("./pages/Cos"));
const Contacte = lazy(() => import("./pages/Contacte"));

const ButonTema = styled.button`
  display: block;
  margin: 0 auto 24px;
  padding: 6px 18px;
  background-color: transparent;
  color: ${(props) => props.theme.accent};
  border: 1px solid ${(props) => props.theme.accent};
  border-radius: 999px;
  font-size: 13px;
  letter-spacing: 1px;
  text-transform: uppercase;
`;

function citesteCosSalvat(cosGol) {
  const text = localStorage.getItem("cos");

  if (text === null) {
    return cosGol;
  }

  return JSON.parse(text);
}

function citesteTemaSalvata() {
  const tema = localStorage.getItem("tema");

  if (tema === null) {
    return "deschisa";
  }

  return tema;
}

function App() {
  const [cos, dispatch] = useReducer(cosReducer, [], citesteCosSalvat);
  const [numeTema, setNumeTema] = useState(citesteTemaSalvata);

  useEffect(() => {
    document.title = "Coffee Point (" + cos.length + ")";
  }, [cos.length]);

  useEffect(() => {
    localStorage.setItem("cos", JSON.stringify(cos));
  }, [cos]);

  useEffect(() => {
    localStorage.setItem("tema", numeTema);
  }, [numeTema]);

  function handleSchimbaTema() {
    setNumeTema((numeAnterior) => (numeAnterior === "deschisa" ? "inchisa" : "deschisa"));
  }

  return (
    <ThemeProvider theme={numeTema === "deschisa" ? temaDeschisa : temaInchisa}>
      <StilGlobal />
      <CosContext value={{ cos: cos, dispatch: dispatch }}>
        <div className="pagina">
          <h1>Coffee Point</h1>
          <ButonTema onClick={handleSchimbaTema}>
            {numeTema === "deschisa" ? "Temă închisă" : "Temă deschisă"}
          </ButonTema>
          <Navigare />

          <Suspense fallback={<p>Se încarcă pagina...</p>}>
            <Routes>
              <Route path="/" element={<Acasa />} />
              <Route path="/meniu" element={<Meniu />} />
              <Route path="/meniu/:id" element={<DetaliiProdus />} />
              <Route path="/contacte" element={<Contacte />} />
              <Route path="/cos" element={<Cos />} />
              <Route path="*" element={<PaginaNegasita />} />
            </Routes>
          </Suspense>
        </div>
      </CosContext>
    </ThemeProvider>
  );
}

export default App;
