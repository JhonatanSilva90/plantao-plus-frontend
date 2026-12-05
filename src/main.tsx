import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { Localization } from "./app/providers/Localization";

import App from "./App";
import theme from "./app/providers/theme";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";

dayjs.locale("pt-br");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Localization>
        <App />
      </Localization>
    </ThemeProvider>
  </StrictMode>,
);
