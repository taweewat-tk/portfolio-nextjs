'use client';

import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Box,
  useScrollTrigger,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { resumeDownloadUrl } from '@/shared/constants/contact';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  // const { mode, toggleMode } = useThemeMode();
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 0 });
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const handleNavClick = (href: string) => {
    setDrawerOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={trigger ? 4 : 0}
        sx={{
          backgroundColor: trigger
            ? 'background.paper'
            : isDark
              ? 'rgba(15, 23, 42, 0.9)'
              : 'rgba(250, 250, 250, 0.9)',
          color: 'text.primary',
          boxShadow: trigger ? 1 : 'none',
          transition: 'background-color 0.3s, box-shadow 0.3s',
        }}
      >
        <Toolbar
          sx={{ justifyContent: 'space-between', maxWidth: 1200, mx: 'auto', width: '100%' }}
        >
          <Typography
            variant="h6"
            component="a"
            href="#"
            sx={{
              textDecoration: 'none',
              color: 'inherit',
              fontWeight: 700,
              '&:hover': { color: 'primary.main' },
            }}
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            TK
          </Typography>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.href}
                color="inherit"
                onClick={() => handleNavClick(item.href)}
                sx={{ textTransform: 'none' }}
              >
                {item.label}
              </Button>
            ))}
            <Button
              variant="contained"
              href={resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ ml: 1, textTransform: 'none' }}
            >
              Resume
            </Button>
            {/* <IconButton color="inherit" onClick={toggleMode} aria-label="Toggle theme">
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton> */}
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 0.5 }}>
            <Button
              variant="contained"
              size="small"
              href={resumeDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              sx={{ textTransform: 'none' }}
            >
              Resume
            </Button>
            {/* <IconButton color="inherit" onClick={toggleMode} aria-label="Toggle theme">
              {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton> */}
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)} aria-label="Open menu">
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280 } }}
      >
        <List sx={{ pt: 8 }}>
          {navItems.map((item) => (
            <ListItem key={item.href} disablePadding>
              <ListItemButton onClick={() => handleNavClick(item.href)}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
