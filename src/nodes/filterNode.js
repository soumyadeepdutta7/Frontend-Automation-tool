import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const FilterNode = ({ id, data, onDataChange, onDelete }) => {
  const handleConditionChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'condition', e.target.value);
    }
  };

  const handleMatchTypeChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'matchType', e.target.value);
    }
  };

  const handleCaseSensitiveChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'caseSensitive', e.target.checked);
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
      icon="🔍"
      color="orange"
      inputs={[{ id: 'input-data' }]}
      outputs={[{ id: 'filtered-data' }, { id: 'excluded-data' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Filter Condition
          <input
            type="text"
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            placeholder="e.g., length > 100, sentiment == 'positive'"
            value={data?.condition || ''}
            onChange={handleConditionChange}
          />
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Match Type
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            value={data?.matchType || 'include'}
            onChange={handleMatchTypeChange}
          >
            <option value="include">Include matches</option>
            <option value="exclude">Exclude matches</option>
          </select>
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id={`${id}-case-sensitive`}
            className="rounded border-gray-300 text-orange-600 focus:ring-orange-500"
            checked={data?.caseSensitive || false}
            onChange={handleCaseSensitiveChange}
          />
          <label htmlFor={`${id}-case-sensitive`} className="text-sm text-gray-700">
            Case sensitive
          </label>
        </div>
      </div>
    </BaseNode>
  );
};