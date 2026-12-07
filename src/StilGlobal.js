import { createGlobalStyle } from "styled-components";

const StilGlobal = createGlobalStyle`
  :root {
    --fundal: ${(props) => props.theme.fundal};
    --card: ${(props) => props.theme.card};
    --text: ${(props) => props.theme.text};
    --accent: ${(props) => props.theme.accent};
    --text-pe-accent: ${(props) => props.theme.textPeAccent};
    --bordura: ${(props) => props.theme.bordura};
  }

  body {
    transition: background-color 0.3s;
  }
`;

export default StilGlobal;
