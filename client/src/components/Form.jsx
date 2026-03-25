import { useState } from 'react';

const Form = ({ onSubmit, loading }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit({ title, description, status: 'active' });
    setTitle('');
    setDescription('');
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h3>Create Data Item</h3>
      <label>Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
        required
      />

      <label>Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter description"
      />

      <button type="submit" disabled={loading}>
        {loading ? 'Saving...' : 'Add Item'}
      </button>
    </form>
  );
};

export default Form;
