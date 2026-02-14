import React from 'react';
import { Handle, Position } from 'reactflow';
import { cn } from '../utils/cn';

const colorClasses = {
  blue: {
    border: 'border-blue-400',
    header: 'bg-blue-50 border-blue-200',
    text: 'text-blue-700',
  },
  purple: {
    border: 'border-purple-400',
    header: 'bg-purple-50 border-purple-200',
    text: 'text-purple-700',
  },
  green: {
    border: 'border-green-400',
    header: 'bg-green-50 border-green-200',
    text: 'text-green-700',
  },
  yellow: {
    border: 'border-yellow-400',
    header: 'bg-yellow-50 border-yellow-200',
    text: 'text-yellow-700',
  },
  pink: {
    border: 'border-pink-400',
    header: 'bg-pink-50 border-pink-200',
    text: 'text-pink-700',
  },
  indigo: {
    border: 'border-indigo-400',
    header: 'bg-indigo-50 border-indigo-200',
    text: 'text-indigo-700',
  },
  orange: {
    border: 'border-orange-400',
    header: 'bg-orange-50 border-orange-200',
    text: 'text-orange-700',
  },
  teal: {
    border: 'border-teal-400',
    header: 'bg-teal-50 border-teal-200',
    text: 'text-teal-700',
  },
  violet: {
    border: 'border-violet-400',
    header: 'bg-violet-50 border-violet-200',
    text: 'text-violet-700',
  },
};

export const BaseNode = React.memo(({
  id,
  data,
  title,
  icon,
  color = 'blue',
  className,
  children,
  inputs = [],
  outputs = [],
  onDelete,
}) => {
  const colors = colorClasses[color] || colorClasses.blue;

  const handleDelete = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('BaseNode handleDelete called for:', id);
    console.log('onDelete function exists:', !!onDelete);
    
    if (onDelete) {
      // Show confirmation dialog
      if (window.confirm('Are you sure you want to delete this node?')) {
        console.log('Calling onDelete with id:', id);
        onDelete(id);
      }
    } else {
      console.warn('onDelete prop is not provided to BaseNode');
    }
  };

  return (
    <div
      className={cn(
        'rounded-lg border-2 shadow-lg relative',
        colors.border,
        'bg-white',
        'min-w-[200px] min-h-[100px]',
        'flex flex-col select-none',
        'hover:shadow-xl transition-shadow duration-200',
        className
      )}
    >
      {/* Delete button - Always visible */}
      <button
        onClick={handleDelete}
        className="absolute -top-2 -right-2 z-50 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center shadow-md hover:bg-red-600 active:scale-95 transition-all cursor-pointer"
        title="Delete node"
      >
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Header */}
      <div className={cn(
        'flex items-center gap-2 px-4 py-3',
        colors.header,
        'border-b-2'
      )}>
        {icon && <div className="text-lg">{icon}</div>}
        <h3 className={cn('font-semibold text-lg', colors.text)}>
          {title}
        </h3>
        <span className="ml-auto text-xs opacity-60 text-gray-500">
          {id.split('-').pop()}
        </span>
      </div>

      {/* Content */}
      <div className="flex-grow p-4">
        {children}
      </div>

      {/* Handles */}
      {inputs.map((input, index) => (
        <Handle
          key={`${id}-input-${input.id || index}`}
          type="target"
          position={Position.Left}
          id={input.id || `input-${index}`}
          style={input.style || { top: `${((index + 1) * 100) / (inputs.length + 1)}%` }}
          className="!w-3 !h-3 !bg-gray-300"
        />
      ))}
      {outputs.map((output, index) => (
        <Handle
          key={`${id}-output-${output.id || index}`}
          type="source"
          position={Position.Right}
          id={output.id || `output-${index}`}
          style={output.style || { top: `${((index + 1) * 100) / (outputs.length + 1)}%` }}
          className="!w-3 !h-3 !bg-gray-600"
        />
      ))}
    </div>
  );
});

BaseNode.displayName = 'BaseNode';