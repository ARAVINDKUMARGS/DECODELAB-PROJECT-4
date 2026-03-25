import { useEffect, useState } from 'react';
import Form from '../components/Form';
import { fetchData, createData, updateData, deleteData } from '../services/api';

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadData = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetchData();
      setItems(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (payload) => {
    setLoading(true);
    setError('');

    try {
      await createData(payload);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create item');
      setLoading(false);
    }
  };

  const handleToggleStatus = async (item) => {
    setLoading(true);
    setError('');

    try {
      await updateData(item._id, {
        status: item.status === 'active' ? 'inactive' : 'active'
      });
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update item');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    setError('');

    try {
      await deleteData(id);
      await loadData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete item');
      setLoading(false);
    }
  };

  return (
    <section className="dashboard-grid">
      <Form onSubmit={handleCreate} loading={loading} />

      <div className="card">
        <h3>Saved Data</h3>
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && items.length === 0 && <p>No data yet. Add your first item.</p>}

        <ul className="data-list">
          {items.map((item) => (
            <li key={item._id} className="data-item">
              <div>
                <h4>{item.title}</h4>
                <p>{item.description || 'No description'}</p>
                <span className={`badge ${item.status}`}>{item.status}</span>
              </div>

              <div className="actions">
                <button onClick={() => handleToggleStatus(item)}>Toggle Status</button>
                <button className="danger" onClick={() => handleDelete(item._id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Dashboard;
