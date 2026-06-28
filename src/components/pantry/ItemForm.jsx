import { useState, useMemo } from 'react';
import dayjs from '../../utils/formatDate';
import Input from '../ui/Input';
import Select from '../ui/Select';
import TextArea from '../ui/TextArea';
import Button from '../ui/Button';
import { CATEGORIES } from '../../utils/constants';

const categoryOptions = CATEGORIES.map((c) => ({ value: c, label: c }));

const unitOptions = [
  { value: 'pieces', label: 'pieces' },
  { value: 'kg', label: 'kg' },
  { value: 'grams', label: 'grams' },
  { value: 'liters', label: 'liters' },
  { value: 'ml', label: 'ml' },
  { value: 'packs', label: 'packs' },
  { value: 'cans', label: 'cans' },
  { value: 'bottles', label: 'bottles' },
  { value: 'bags', label: 'bags' },
  { value: 'boxes', label: 'boxes' },
  { value: 'loaf', label: 'loaf' },
  { value: 'bunch', label: 'bunch' },
  { value: 'block', label: 'block' },
  { value: 'jar', label: 'jar' },
  { value: 'other', label: 'other' },
];

const initialState = {
  name: '',
  quantity: '',
  unit: 'pieces',
  category: '',
  purchaseDate: dayjs().format('YYYY-MM-DD'),
  expiryDate: '',
  notes: '',
};

export default function ItemForm({ initialValues, onSubmit, loading, submitLabel = 'Save' }) {
  const [values, setValues] = useState(initialValues ? {
    ...initialValues,
    quantity: String(initialValues.quantity || ''),
    purchaseDate: initialValues.purchaseDate ? dayjs(initialValues.purchaseDate).format('YYYY-MM-DD') : '',
    expiryDate: initialValues.expiryDate ? dayjs(initialValues.expiryDate).format('YYYY-MM-DD') : '',
  } : initialState);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!values.name.trim()) newErrors.name = 'Item name is required';
    if (!values.quantity) newErrors.quantity = 'Quantity is required';
    else if (Number(values.quantity) <= 0) newErrors.quantity = 'Quantity must be greater than 0';
    if (!values.category) newErrors.category = 'Please select a category';
    if (!values.purchaseDate) newErrors.purchaseDate = 'Purchase date is required';
    if (!values.expiryDate) newErrors.expiryDate = 'Expiry date is required';
    else if (
      values.purchaseDate &&
      dayjs(values.expiryDate).isBefore(dayjs(values.purchaseDate))
    ) {
      newErrors.expiryDate = 'Expiry date must be after purchase date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...values,
      quantity: Number(values.quantity),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Input
        label="Item Name"
        name="name"
        placeholder="e.g. Whole Milk"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Quantity"
          name="quantity"
          type="number"
          min="0"
          step="0.01"
          placeholder="0"
          value={values.quantity}
          onChange={handleChange}
          error={errors.quantity}
        />
        <Select
          label="Unit"
          name="unit"
          value={values.unit}
          onChange={handleChange}
          options={unitOptions}
        />
      </div>

      <Select
        label="Category"
        name="category"
        value={values.category}
        onChange={handleChange}
        options={categoryOptions}
        placeholder="Select a category"
        error={errors.category}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Purchase Date"
          name="purchaseDate"
          type="date"
          value={values.purchaseDate}
          onChange={handleChange}
          error={errors.purchaseDate}
        />
        <Input
          label="Expiry Date"
          name="expiryDate"
          type="date"
          value={values.expiryDate}
          onChange={handleChange}
          error={errors.expiryDate}
          min={values.purchaseDate || undefined}
        />
      </div>

      <TextArea
        label="Notes"
        name="notes"
        placeholder="Add any notes about this item..."
        value={values.notes}
        onChange={handleChange}
        maxLength={200}
        rows={3}
      />

      <Button type="submit" fullWidth size="lg" loading={loading}>
        {submitLabel}
      </Button>
    </form>
  );
}
