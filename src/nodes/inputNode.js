import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const InputNode = ({ id, data, onDataChange, onDelete }) => {
  const handleNameChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'inputName', e.target.value);
    }
  };

  const handleTypeChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'inputType', e.target.value);
    }
  };

  console.log('InputNode rendered with onDelete:', !!onDelete);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Input"
      icon="📥"
      color="blue"
      outputs={[{ id: 'value' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Name
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={data?.inputName || id.replace('customInput-', 'input_')}
            onChange={handleNameChange}
          />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Type
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={data?.inputType || 'Text'}
            onChange={handleTypeChange}
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
            <option value="Number">Number</option>
            <option value="Boolean">Boolean</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
};