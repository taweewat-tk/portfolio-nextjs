'use client';

import { Box, Typography, Link, Stack } from '@mui/material';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        px: 2,
        backgroundColor: 'background.paper',
        borderTop: 1,
        borderColor: 'divider',
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto', textAlign: 'center' }}>
        <Stack direction="row" spacing={2} justifyContent="center" sx={{ mb: 2 }}>
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              component="button"
              variant="body2"
              onClick={() => scrollTo(item.href)}
              sx={{
                color: 'text.secondary',
                textDecoration: 'none',
                '&:hover': { color: 'primary.main' },
                cursor: 'pointer',
                background: 'none',
                border: 'none',
              }}
            >
              {item.label}
            </Link>
          ))}
        </Stack>
        <Typography variant="body2" color="text.secondary">
          Taweewat Kornpetch © All Rights Reserved
        </Typography>
      </Box>
    </Box>
  );
}
