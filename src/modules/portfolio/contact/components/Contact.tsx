'use client';

import { Box, Typography, Button, Stack } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import DownloadIcon from '@mui/icons-material/Download';
import { contactLinks, resumeDownloadUrl } from '@/shared/constants/contact';

export function Contact() {
  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: 8,
        px: 2,
        backgroundColor: 'background.default',
      }}
    >
      <Box sx={{ maxWidth: 600, mx: 'auto', textAlign: 'center' }}>
        <Typography variant="h2" component="h2" gutterBottom sx={{ mb: 2 }}>
          Get In Touch
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Interested in working together? Feel free to reach out.
        </Typography>

        <Stack direction="row" spacing={3} justifyContent="center" sx={{ mb: 4 }}>
          <Box
            component="a"
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'primary.main' },
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <LinkedInIcon sx={{ fontSize: 40 }} />
          </Box>
          <Box
            component="a"
            href={contactLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'primary.main' },
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <GitHubIcon sx={{ fontSize: 40 }} />
          </Box>
          <Box
            component="a"
            href={contactLinks.email}
            aria-label="Email"
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'primary.main' },
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <EmailIcon sx={{ fontSize: 40 }} />
          </Box>
          <Box
            component="a"
            href={contactLinks.phone}
            aria-label="Phone"
            sx={{
              color: 'text.secondary',
              '&:hover': { color: 'primary.main' },
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <PhoneIcon sx={{ fontSize: 40 }} />
          </Box>
        </Stack>

        <Button
          variant="contained"
          size="large"
          href={resumeDownloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<DownloadIcon />}
          sx={{ textTransform: 'none' }}
        >
          Download Resume
        </Button>
      </Box>
    </Box>
  );
}
