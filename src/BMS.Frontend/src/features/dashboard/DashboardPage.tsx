import { Grid, Paper, Typography, Box } from '@mui/material';

const cards = [
  { title: 'Customers', value: 'Reference module', note: 'Customer management is implemented' },
  { title: 'Products', value: 'Coming next', note: 'Training assignment' },
  { title: 'Orders', value: 'Coming next', note: 'Training assignment' },
  { title: 'Inventory', value: 'Planned', note: 'Training assignment' }
];

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>Dashboard</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Welcome to the Business Management System starter application.
      </Typography>
      <Grid container spacing={2}>
        {cards.map(card => (
          <Grid key={card.title} size={{ xs: 12, sm: 6, lg: 3 }}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography color="text.secondary" variant="body2">{card.title}</Typography>
              <Typography variant="h6" sx={{ mt: 1 }}>{card.value}</Typography>
              <Typography variant="caption" color="text.secondary">{card.note}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
      <Paper sx={{ p: 3, mt: 3 }}>
        <Typography variant="h6" gutterBottom>Project workspace</Typography>
        <Typography color="text.secondary">
          Use the Customers module as the reference for frontend conventions, API integration,
          validation, loading states and error handling. Products and Orders are intentionally
          left as trainee implementation tasks.
        </Typography>
      </Paper>
    </Box>
  );
}
