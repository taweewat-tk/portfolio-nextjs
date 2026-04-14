'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';
import { experienceData } from '@/mocks/experience';

export function Experience() {
  return (
    <Box
      id="experience"
      component="section"
      sx={{
        py: 8,
        px: 2,
        backgroundColor: 'background.default',
      }}
    >
      <Box sx={{ maxWidth: 900, mx: 'auto' }}>
        <Typography variant="h2" component="h2" gutterBottom sx={{ mb: 6, textAlign: 'center' }}>
          Work Experience
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {experienceData.map((item, index) => (
            <Card
              key={`${item.company}-${index}`}
              component={item.link ? 'a' : 'div'}
              href={item.link}
              target={item.link ? '_blank' : undefined}
              rel={item.link ? 'noopener noreferrer' : undefined}
              sx={{
                textDecoration: 'none',
                color: 'inherit',
                transition: 'box-shadow 0.3s',
                '&:hover': {
                  boxShadow: 4,
                },
              }}
            >
              <CardContent>
                <Typography variant="h6" component="span" sx={{ fontWeight: 600 }}>
                  {item.company}
                  {item.role && (
                    <Typography component="span" color="primary.main" sx={{ ml: 1 }}>
                      – {item.role}
                    </Typography>
                  )}
                </Typography>
                {item.period && (
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {item.period}
                  </Typography>
                )}
                <Typography variant="body1" color="text.secondary" sx={{ mb: 1, lineHeight: 1.6 }}>
                  {item.description}
                </Typography>
                {item.tech && item.tech.length > 0 && (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
                    {item.tech.map((t) => (
                      <Typography
                        key={t}
                        component="span"
                        variant="caption"
                        sx={{
                          px: 1,
                          py: 0.25,
                          borderRadius: 1,
                          backgroundColor: 'action.hover',
                          mr: 0.5,
                        }}
                      >
                        {t}
                      </Typography>
                    ))}
                  </Box>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
