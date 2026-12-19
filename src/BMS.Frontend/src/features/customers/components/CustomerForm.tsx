import { useEffect, useState } from 'react';
import {
  Button, Dialog, DialogActions, DialogContent, DialogTitle,
  Grid, Stack, TextField, FormControlLabel, Switch
} from '@mui/material';
import type { Customer, CustomerRequest } from '../types/customer.types';

interface CustomerFormProps {
  open: boolean;
  customer: Customer | null;
  onClose: () => void;
  onSubmit: (request: CustomerRequest) => Promise<void>;
}

const emptyForm: CustomerRequest = {
  name: '', email: '', phone: '', companyName: '', address: '', isActive: true
};

export default function CustomerForm({ open, customer, onClose, onSubmit }: CustomerFormProps) {
  const [form, setForm] = useState<CustomerRequest>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(customer ? {
      name: customer.name,
      email: customer.email,
      phone: customer.phone ?? '',
      companyName: customer.companyName ?? '',
      address: customer.address ?? '',
      isActive: customer.isActive
    } : emptyForm);
    setError('');
  }, [customer, open]);

  const updateField = (field: keyof CustomerRequest, value: string | boolean) => {
    setForm(current => ({ ...current, [field]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name.trim() || !form.email.trim()) {
      setError('Name and email are required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Enter a valid email address.');
      return;
    }

    setSaving(true);
    setError('');
    try {
      await onSubmit(form);
    } catch {
      setError('Unable to save customer. Check the API response and try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{customer ? 'Edit customer' : 'Add customer'}</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ pt: 1 }}>
          <TextField label="Customer name" required value={form.name}
            onChange={e => updateField('name', e.target.value)} fullWidth />
          <TextField label="Email address" required type="email" value={form.email}
            onChange={e => updateField('email', e.target.value)} fullWidth />
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Phone" value={form.phone}
                onChange={e => updateField('phone', e.target.value)} fullWidth />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField label="Company" value={form.companyName}
                onChange={e => updateField('companyName', e.target.value)} fullWidth />
            </Grid>
          </Grid>
          <TextField label="Address" value={form.address}
            onChange={e => updateField('address', e.target.value)} fullWidth multiline minRows={2} />
          <FormControlLabel control={
            <Switch checked={form.isActive}
              onChange={e => updateField('isActive', e.target.checked)} />
          } label="Active customer" />
          {error && <div role="alert" style={{ color: '#b91c1c' }}>{error}</div>}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} disabled={saving}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={saving}>
          {saving ? 'Saving...' : 'Save customer'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
