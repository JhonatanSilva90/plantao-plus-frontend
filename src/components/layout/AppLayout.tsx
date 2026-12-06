import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from "@mui/material";

import {
  CalendarMonth,
  AccountBalanceWallet,
  DomainAdd,
  PersonOutlined,
  NotificationsNone,
  History,
} from "@mui/icons-material";

import { Outlet, useLocation, useNavigate } from "react-router-dom";

import styles from "./AppLayout.module.scss";

const navigationItems = [
  { label: "Agenda", value: "/", icon: <CalendarMonth /> },
  { label: "Financeiro", value: "/financeiro", icon: <AccountBalanceWallet /> },
  { label: "Hospitais", value: "/hospitais", icon: <DomainAdd /> },
  { label: "Histórico", value: "/historico", icon: <History /> },
  { label: "Perfil", value: "/perfil", icon: <PersonOutlined /> },
];

function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className={styles.layout}>
      <AppBar position="static" elevation={0} className={styles.header}>
        <Toolbar className={styles.toolbar}>
          <Typography variant="h5" component="h1" sx={{ fontWeight: 700 }}>
            Plantão+
          </Typography>

          <IconButton color="inherit" aria-label="Notificações">
            <NotificationsNone />
          </IconButton>
        </Toolbar>
      </AppBar>

      <main className={styles.main}>
        <div className={styles.content}>
          <Outlet />
        </div>
      </main>

      <Paper elevation={3} className={styles.navigation}>
        <BottomNavigation
          value={location.pathname}
          onChange={(_, newValue) => navigate(newValue)}
          showLabels
        >
          {navigationItems.map((item) => (
            <BottomNavigationAction
              key={item.value}
              label={item.label}
              value={item.value}
              icon={item.icon}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </div>
  );
}

export default AppLayout;
