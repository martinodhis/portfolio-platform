import React, { useState } from 'react';

const AddProjectForm = ({ onAddProject }) => {
  const [formData, setFormData] = useState({ title: '', description: '', imageUrl: '', tags: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) {
      alert('Title and Description are required!');
      return;
    }

    const newProject = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim() || 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=60',
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '')
    };

    onAddProject(newProject);
    setFormData({ title: '', description: '', imageUrl: '', tags: '' });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-10 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Project</h2>
      <form onSubmit={handleSubmit} className="space-y-4" data-testid="add-project-form">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Project Title *</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required data-testid="input-title" />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" required data-testid="input-description" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input type="url" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleChange} placeholder="https://example.com/image.jpg" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" data-testid="input-imageUrl" />
          </div>
          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
            <input type="text" id="tags" name="tags" value={formData.tags} onChange={handleChange} placeholder="React, UI/UX, Design" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" data-testid="input-tags" />
          </div>
        </div>
        <button type="submit" className="w-full md:w-auto px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-200" data-testid="submit-button">
          Add Project
        </button>
      </form>
    </div>
  );
};

export default AddProjectForm;