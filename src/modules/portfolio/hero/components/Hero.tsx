'use client';

import { Box, Typography, Button, Avatar, Stack } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { contactLinks, resumeDownloadUrl } from '@/shared/constants/contact';

export function Hero() {
  const scrollToExperience = () => {
    document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Box
      id="hero"
      component="section"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: 2,
        backgroundColor: 'background.default',
      }}
    >
      <Box sx={{ maxWidth: 800, mx: 'auto', textAlign: 'center' }}>
        <Avatar
          src="/assets/images/profile-img.jpeg"
          alt="Taweewat Kornpetch"
          sx={{
            width: 160,
            height: 160,
            mx: 'auto',
            mb: 3,
            border: 4,
            borderColor: 'primary.main',
          }}
        >
          TK
        </Avatar>

        <Typography variant="h1" component="h1" gutterBottom sx={{ fontWeight: 700 }}>
          Taweewat Kornpetch
        </Typography>

        <Typography
          variant="h5"
          component="p"
          color="primary.main"
          gutterBottom
          sx={{ fontWeight: 600, mb: 2 }}
        >
          Frontend Developer
        </Typography>

        <Typography
          variant="h6"
          component="p"
          color="text.secondary"
          sx={{ mb: 3, fontWeight: 500 }}
        >
          6 years of professional experience delivering production-grade web applications
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}
        >
          I am a Frontend Developer with 6 years of professional experience delivering
          production-grade web applications across fintech, e-commerce, real estate, and healthcare,
          including projects for Krungthai Bank, NocNoc, and King Power. I specialize in React,
          Next.js, and Angular, with a dedicated focus on performance, clean architecture, and SEO.
          Known for strong analytical thinking and an eye for detail, I am equally effective working
          independently or within Agile teams. I am currently expanding my backend expertise to
          transition into a Full Stack role.
        </Typography>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          justifyContent="center"
          sx={{ mb: 4 }}
        >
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
          <Button
            variant="outlined"
            size="large"
            onClick={scrollToExperience}
            startIcon={<VisibilityIcon />}
            sx={{ textTransform: 'none' }}
          >
            View My Work
          </Button>
        </Stack>

        <Stack direction="row" spacing={2} justifyContent="center">
          <Box
            component="a"
            href={contactLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            <LinkedInIcon sx={{ fontSize: 32 }} />
          </Box>
          <Box
            component="a"
            href={contactLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            <GitHubIcon sx={{ fontSize: 32 }} />
          </Box>
          <Box
            component="a"
            href={contactLinks.email}
            aria-label="Email"
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            <EmailIcon sx={{ fontSize: 32 }} />
          </Box>
          <Box
            component="a"
            href={contactLinks.phone}
            aria-label="Phone"
            sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
          >
            <PhoneIcon sx={{ fontSize: 32 }} />
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
