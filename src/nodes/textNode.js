import React, { useState, useEffect } from 'react';
import { BaseNode } from '../components/BaseNode';
import { cn } from '../utils/cn';

const VARIABLE_REGEX = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

export const TextNode = ({ id, data, onDataChange, onDelete }) => {
  const [currText, setCurrText] = useState(() => data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);

  const extractVariables = (text) => {
    try {
      const matches = [...text.matchAll(VARIABLE_REGEX)];
      return [...new Set(matches.map(match => match[1]))];
    } catch {
      return [];
    }
  };

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
    
    const newVariables = extractVariables(newText);
    setVariables(newVariables);
    
    if (onDataChange) {
      onDataChange(id, 'text', newText);
      onDataChange(id, 'variables', newVariables);
    }
  };

  useEffect(() => {
    const initialVariables = extractVariables(data?.text || '{{input}}');
    setVariables(initialVariables);
  }, [data?.text]);

  useEffect(() => {
    if (data?.text !== undefined && data.text !== currText) {
      setCurrText(data.text);
      const newVariables = extractVariables(data.text);
      setVariables(newVariables);
    }
  }, [data?.text]);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      icon="📝"
      color="yellow"
      outputs={[{ id: 'output' }]}
      onDelete={onDelete}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Text Content
          </label>
          <textarea
            value={currText}
            onChange={handleTextChange}
            className={cn(
              'w-full p-2 rounded border',
              'border-gray-300',
              'bg-white',
              'text-gray-900',
              'focus:outline-none focus:ring-1 focus:ring-yellow-500',
              'resize-none',
              'min-h-[60px]'
            )}
            placeholder="Use {{variable}} syntax"
            rows={3}
          />
        </div>
        
        {variables.length > 0 && (
          <div className="mt-3">
            <div className="text-sm text-gray-600 mb-1">
              Variables detected:
            </div>
            <div className="flex flex-wrap gap-1">
              {variables.map((variable, index) => (
                <span
                  key={`${id}-var-${index}`}
                  className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded"
                >
                  {variable}
                </span>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-3 pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            Tip: Use <code className="bg-gray-100 px-1 rounded">{"{{variable}}"}</code> syntax
          </p>
        </div>
      </div>
    </BaseNode>
  );
};