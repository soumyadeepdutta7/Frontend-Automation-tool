import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const JoinNode = ({ id, data, onDataChange, onDelete }) => {
  const handleMethodChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'method', e.target.value);
    }
  };

  const handleSeparatorChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'separator', e.target.value);
    }
  };

  const handleSkipEmptyChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'skipEmpty', e.target.checked);
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Join"
      icon="🔗"
      color="violet"
      inputs={[
        { id: 'input-1', style: { top: '30%' } },
        { id: 'input-2', style: { top: '70%' } },
      ]}
      outputs={[{ id: 'joined-output' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Join Method
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
            value={data?.method || 'concatenate'}
            onChange={handleMethodChange}
          >
            <option value="concatenate">Concatenate</option>
            <option value="merge">Merge</option>
            <option value="zip">Zip</option>
            <option value="intersection">Intersection</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Separator
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
            placeholder="e.g., , | ;"
            value={data?.separator || ', '}
            onChange={handleSeparatorChange}
          />
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id={`${id}-skip-empty`}
            className="rounded border-gray-300 text-violet-600 focus:ring-violet-500"
            checked={data?.skipEmpty !== false}
            onChange={handleSkipEmptyChange}
          />
          <label htmlFor={`${id}-skip-empty`} className="text-sm text-gray-700">
            Skip empty values
          </label>
        </div>
      </div>
    </BaseNode>
  );
};