import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const OutputNode = ({ id, data, onDataChange, onDelete }) => {
  const handleNameChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'outputName', e.target.value);
    }
  };

  const handleTypeChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'outputType', e.target.value);
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Output"
      icon="📤"
      color="green"
      inputs={[{ id: 'value' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Name
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            value={data?.outputName || id.replace('customOutput-', 'output_')}
            onChange={handleNameChange}
          />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Type
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            value={data?.outputType || 'Text'}
            onChange={handleTypeChange}
          >
            <option value="Text">Text</option>
            <option value="Image">Image</option>
            <option value="File">File</option>
            <option value="JSON">JSON</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};