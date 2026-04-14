'use client';

import { Box, Typography, Chip, Stack } from '@mui/material';
import { backendSkills, frontendSkills, toolsSkills } from '../constants/skills';

export function About() {
  return (
    <Box
      id="about"
      component="section"
      sx={{
        py: 8,
        px: 2,
        backgroundColor: 'background.paper',
      }}
    >
      <Box sx={{ maxWidth: 800, mx: 'auto' }}>
        <Typography variant="h2" component="h2" gutterBottom sx={{ mb: 4, textAlign: 'center' }}>
          About Me
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
          A software developer with 6 years of experience specializing in Agile software
          development, front-end development and web development. I have good quality code and
          strong creativity and analytical skills. I&apos;m a team player with an eye for details.
          I&apos;m always eager to learn new things and learn from everyone. Now I&apos;m training
          in backend to become a full stack developer.
        </Typography>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
          Frontend
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
          {frontendSkills.map((skill) => (
            <Chip key={skill} label={skill} variant="outlined" size="medium" />
          ))}
        </Stack>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
          Backend & Tools
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1} sx={{ mb: 3 }}>
          {backendSkills.map((skill) => (
            <Chip key={skill} label={skill} variant="outlined" size="medium" />
          ))}
        </Stack>

        <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
          Methodologies & Platforms
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {toolsSkills.map((skill) => (
            <Chip key={skill} label={skill} variant="outlined" size="medium" />
          ))}
        </Stack>
      </Box>
    </Box>
  );
}
