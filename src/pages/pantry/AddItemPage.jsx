import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import ItemForm from '../../components/pantry/ItemForm';
import Button from '../../components/ui/Button';
import { itemService } from '../../services/itemService';

export default function AddItemPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await itemService.create(formData);
      toast.success('Item added successfully!');
      navigate('/items');
    } catch (err) {
      toast.error(err.message || 'Failed to add item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Button
        variant="ghost"
        size="sm"
        icon={FiArrowLeft}
        onClick={() => navigate('/items')}
        className="mb-6"
      >
        Back to pantry
      </Button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 sm:p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Add New Item
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Track a new item in your pantry
            </p>
          </div>

          <ItemForm
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Add Item"
          />
        </div>
      </motion.div>
    </div>
  );
}
