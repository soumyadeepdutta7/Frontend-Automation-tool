import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const SummarizeNode = ({ id, data, onDataChange, onDelete }) => {
  const handleLengthChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'length', e.target.value);
    }
  };

  const handleFocusChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'focus', e.target.value);
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Summarize"
      icon="✂️"
      color="indigo"
      inputs={[{ id: 'input-text' }]}
      outputs={[{ id: 'summary' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Summary Length
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            value={data?.length || 'medium'}
            onChange={handleLengthChange}
          >
            <option value="short">Short</option>
            <option value="medium">Medium</option>
            <option value="long">Long</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Focus
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            placeholder="e.g., key points, conclusion"
            value={data?.focus || ''}
            onChange={handleFocusChange}
          />
        </label>
      </div>
    </BaseNode>
  );
};