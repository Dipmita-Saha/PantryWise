import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { FiArrowLeft } from 'react-icons/fi';
import ItemForm from '../../components/pantry/ItemForm';
import Button from '../../components/ui/Button';
import { FullPageLoader } from '../../components/ui/Loader';
import { itemService } from '../../services/itemService';

export default function EditItemPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await itemService.getById(id);
        if (active) setItem(data);
      } catch (err) {
        toast.error('Item not found');
        navigate('/items');
      } finally {
        if (active) setFetching(false);
      }
    }
    load();
    return () => { active = false; };
  }, [id, navigate]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      await itemService.update(id, formData);
      toast.success('Item updated successfully!');
      navigate('/items');
    } catch (err) {
      toast.error(err.message || 'Failed to update item');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <FullPageLoader />;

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
              Edit Item
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Update the details for "{item?.name}"
            </p>
          </div>

          <ItemForm
            initialValues={item}
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Save Changes"
          />
        </div>
      </motion.div>
    </div>
  );
}
