import { useCallback, useEffect, useState } from 'react';
import {
  Alert, Box, Button, Chip, CircularProgress, IconButton, Paper,
  Snackbar, Stack, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, TextField, Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import SearchIcon from '@mui/icons-material/Search';
import type { Customer, CustomerRequest } from '../types/customer.types';
import { customerService } from '../services/customerService';
import CustomerForm from '../components/CustomerForm';

export default function CustomerListPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [pageError, setPageError] = useState('');
  const [notification, setNotification] = useState('');

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setPageError('');
    try {
      setCustomers(await customerService.getAll(search));
    } catch {
      setPageError('Could not load customers. Confirm that the API and SQL Server are running.');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { void loadCustomers(); }, [loadCustomers]);

  const openCreate = () => {
    setSelectedCustomer(null);
    setFormOpen(true);
  };

  const openEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setFormOpen(true);
  };

  const handleSave = async (request: CustomerRequest) => {
    if (selectedCustomer) {
      await customerService.update(selectedCustomer.id, request);
      setNotification('Customer updated successfully.');
    } else {
      await customerService.create(request);
      setNotification('Customer created successfully.');
    }
    setFormOpen(false);
    await loadCustomers();
  };

  const handleDelete = async (customer: Customer) => {
    if (!window.confirm(`Delete ${customer.name}? This cannot be undone.`)) return;
    try {
      await customerService.delete(customer.id);
      setNotification('Customer deleted successfully.');
      await loadCustomers();
    } catch {
      setPageError('Unable to delete customer.');
    }
  };

  const handleStatus = async (customer: Customer) => {
    try {
      await customerService.updateStatus(customer.id, !customer.isActive);
      setNotification('Customer status updated.');
      await loadCustomers();
    } catch {
      setPageError('Unable to update customer status.');
    }
  };

  return (
    <Box>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between"
        alignItems={{ xs: 'stretch', sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5">Customers</Typography>
          <Typography color="text.secondary" variant="body2">
            Manage customer records and contact information.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate}>
          Add customer
        </Button>
      </Stack>

      <Paper sx={{ p: 2, mb: 2 }}>
        <TextField fullWidth size="small" placeholder="Search by name, email or company"
          value={search} onChange={e => setSearch(e.target.value)}
          InputProps={{ startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} /> }} />
      </Paper>

      {pageError && <Alert severity="error" sx={{ mb: 2 }}>{pageError}</Alert>}

      <TableContainer component={Paper}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 6 }}><CircularProgress /></Box>
        ) : (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Customer</TableCell>
                <TableCell>Company</TableCell>
                <TableCell>Phone</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {customers.length === 0 ? (
                <TableRow><TableCell colSpan={5} align="center" sx={{ py: 5 }}>
                  No customers found. Add a customer to get started.
                </TableCell></TableRow>
              ) : customers.map(customer => (
                <TableRow key={customer.id} hover>
                  <TableCell>
                    <Typography fontWeight={600}>{customer.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{customer.email}</Typography>
                  </TableCell>
                  <TableCell>{customer.companyName || '—'}</TableCell>
                  <TableCell>{customer.phone || '—'}</TableCell>
                  <TableCell>
                    <Chip size="small" color={customer.isActive ? 'success' : 'default'}
                      label={customer.isActive ? 'Active' : 'Inactive'} />
                  </TableCell>
                  <TableCell align="right">
                    <Button size="small" onClick={() => void handleStatus(customer)}>
                      {customer.isActive ? 'Deactivate' : 'Activate'}
                    </Button>
                    <IconButton aria-label="Edit customer" onClick={() => openEdit(customer)}><EditOutlinedIcon /></IconButton>
                    <IconButton aria-label="Delete customer" color="error" onClick={() => void handleDelete(customer)}><DeleteOutlineIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </TableContainer>

      <CustomerForm open={formOpen} customer={selectedCustomer}
        onClose={() => setFormOpen(false)} onSubmit={handleSave} />

      <Snackbar open={Boolean(notification)} autoHideDuration={3500}
        onClose={() => setNotification('')} message={notification} />
    </Box>
  );
}
