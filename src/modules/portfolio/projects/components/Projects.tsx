'use client';

import { useState } from 'react';
import { Box, Typography, Grid, Tabs, Tab } from '@mui/material';
import { ProjectCard } from './ProjectCard';
import { allProjects, portfolioProjects, experienceProjects } from '@/mocks/projects';

export function Projects() {
  const [tab, setTab] = useState(0);

  const projects = tab === 0 ? allProjects : tab === 1 ? portfolioProjects : experienceProjects;

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: 8,
        px: 2,
        backgroundColor: 'background.paper',
      }}
    >
      <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
        <Typography variant="h2" component="h2" gutterBottom sx={{ mb: 4, textAlign: 'center' }}>
          Projects
        </Typography>

        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          centered
          sx={{ mb: 4 }}
        >
          <Tab label="All" />
          <Tab label="Portfolio" />
          <Tab label="Experience" />
        </Tabs>

        <Grid container spacing={3}>
          {projects.map((project, index) => (
            <Grid item xs={12} sm={6} md={4} key={`${project.title}-${project.category}-${index}`}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
