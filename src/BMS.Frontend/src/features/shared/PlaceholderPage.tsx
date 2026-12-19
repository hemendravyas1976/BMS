import { Paper, Typography } from '@mui/material';

export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <Typography variant="h5" gutterBottom>{title}</Typography>
      <Paper sx={{ p: 4 }}>
        <Typography color="text.secondary">
          This module is a training assignment. Implement it by following the Customer Management reference module.
        </Typography>
      </Paper>
    </>
  );
}
