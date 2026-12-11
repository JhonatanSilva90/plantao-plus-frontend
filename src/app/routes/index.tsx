import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HistoryPage } from "../../features/history/pages/HistoryPage";
import AppLayout from "../../components/layout/AppLayout";
import { CalendarPage } from "../../features/calendar/pages/CalendarPage";
import { HospitalsPage } from "../../features/hospitals/pages/HospitalsPage";
import { FinancePage } from "../../features/finance/pages/FinancePage";
import { ProfilePage } from "../../features/profile/pages/ProfilePage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<CalendarPage />} />

          <Route path="/financeiro" element={<FinancePage />} />

          <Route path="/hospitais" element={<HospitalsPage />} />
          <Route path="/historico" element={<HistoryPage />} />

          <Route path="/perfil" element={<ProfilePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
