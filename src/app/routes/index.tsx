import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HistoryPage } from "../../features/history/pages/HistoryPage";
import AppLayout from "../../components/layout/AppLayout";
import { CalendarPage } from "../../features/calendar/pages/CalendarPage";
import { HospitalsPage } from "../../features/hospitals/pages/HospitalsPage";

import { Typography } from "@mui/material";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <Typography variant="h4" component="h2">
      {title}
    </Typography>
  );
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<CalendarPage />} />

          <Route
            path="/financeiro"
            element={<PlaceholderPage title="Financeiro" />}
          />

          <Route path="/hospitais" element={<HospitalsPage />} />
          <Route path="/historico" element={<HistoryPage />} />

          <Route path="/perfil" element={<PlaceholderPage title="Perfil" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
