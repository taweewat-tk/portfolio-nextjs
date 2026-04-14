'use client';

import { Box, Button, Typography } from '@mui/material';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            p: 3,
          }}
        >
          <Typography variant="h5" component="h1">
            Something went wrong
          </Typography>
          <Typography color="text.secondary">{error.message}</Typography>
          <Button variant="contained" onClick={reset}>
            Try again
          </Button>
        </Box>
      </body>
    </html>
  );
}
