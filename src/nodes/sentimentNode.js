import { BaseNode } from '../components/BaseNode';
import React from 'react';

export const SentimentNode = ({ id, data, onDataChange, onDelete }) => {
  const handleAnalysisTypeChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'analysisType', e.target.value);
    }
  };

  const handleConfidenceChange = (e) => {
    if (onDataChange) {
      onDataChange(id, 'includeConfidence', e.target.checked);
    }
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Sentiment Analysis"
      icon="😊"
      color="pink"
      inputs={[{ id: 'text-input' }]}
      outputs={[
        { id: 'sentiment-score' },
        { id: 'sentiment-label' }
      ]}
      onDelete={onDelete}
    >
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">
          Analysis Type
          <select
            className="mt-1 block w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-pink-500 focus:outline-none focus:ring-1 focus:ring-pink-500"
            value={data?.analysisType || 'binary'}
            onChange={handleAnalysisTypeChange}
          >
            <option value="binary">Positive/Negative</option>
            <option value="multiclass">Multi-class</option>
            <option value="fine-grained">Fine-grained</option>
          </select>
        </label>
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id={`${id}-include-confidence`}
            className="rounded border-gray-300 text-pink-600 focus:ring-pink-500"
            checked={data?.includeConfidence || false}
            onChange={handleConfidenceChange}
          />
          <label htmlFor={`${id}-include-confidence`} className="text-sm text-gray-700">
            Include confidence scores
          </label>
        </div>
      </div>
    </BaseNode>
  );
};