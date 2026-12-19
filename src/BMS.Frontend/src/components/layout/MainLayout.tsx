import type { PropsWithChildren } from 'react';
import { AppBar, Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography } from '@mui/material';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { useLocation, useNavigate } from 'react-router-dom';

const drawerWidth = 248;

export default function MainLayout({ children }: PropsWithChildren) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: 'Dashboard', path: '/', icon: <DashboardOutlinedIcon /> },
    { label: 'Customers', path: '/customers', icon: <PeopleAltOutlinedIcon /> },
    { label: 'Products', path: '/products', icon: <Inventory2OutlinedIcon /> },
    { label: 'Orders', path: '/orders', icon: <ShoppingCartOutlinedIcon /> }
  ];

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppBar position="fixed" elevation={0} sx={{ zIndex: 1201, bgcolor: '#172554' }}>
        <Toolbar>
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: 0.5 }}>BMS</Typography>
          <Typography sx={{ ml: 1.5, opacity: 0.8, fontSize: 13 }}>Business Management System</Typography>
          <Box sx={{ flexGrow: 1 }} />
          <Typography variant="body2">Development Environment</Typography>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" sx={{
        width: drawerWidth, flexShrink: 0,
        '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box', borderRight: 0, bgcolor: '#fff' }
      }}>
        <Toolbar />
        <Box sx={{ px: 2, py: 2 }}>
          <Typography variant="overline" color="text.secondary" sx={{ px: 1 }}>WORKSPACE</Typography>
          <List>
            {menuItems.map(item => (
              <ListItemButton
                key={item.path}
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
                sx={{ borderRadius: 2, mb: 0.5 }}
              >
                <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
        <Box sx={{ mt: 'auto', p: 2 }}>
          <Typography variant="caption" color="text.secondary">BMS Starter • v1.0.0</Typography>
        </Box>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 4 }, mt: 8, minWidth: 0 }}>
        {children}
      </Box>
    </Box>
  );
}
