import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const LLMNode = ({ id, data, onDataChange, onDelete }) => {
  const handleModelChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'model', e.target.value);
    }
  };

  const handleTemperatureChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'temperature', parseFloat(e.target.value));
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="LLM"
      icon="🤖"
      color="purple"
      inputs={[
        { id: 'system', style: { top: '33%' } },
        { id: 'prompt', style: { top: '67%' } },
      ]}
      outputs={[{ id: 'response' }]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Model
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            value={data?.model || 'gpt-4'}
            onChange={handleModelChange}
          >
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
            <option value="claude-2">Claude 2</option>
            <option value="llama-2">Llama 2</option>
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-700">
          Temperature: {data?.temperature || 0.7}
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            className="mt-1 block w-full"
            value={data?.temperature || 0.7}
            onChange={handleTemperatureChange}
          />
        </label>
      </div>
    </BaseNode>
  );
};