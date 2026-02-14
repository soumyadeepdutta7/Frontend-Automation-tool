import { DraggableNode } from './draggableNode';

const nodeTypes = [
  { type: 'customInput', label: 'Input' },
  { type: 'llm', label: 'LLM' },
  { type: 'customOutput', label: 'Output' },
  { type: 'text', label: 'Text' },
  { type: 'summarize', label: 'Summarize' },
  { type: 'sentiment', label: 'Sentiment' },
  { type: 'translate', label: 'Translate' },
  { type: 'filter', label: 'Filter' },
  { type: 'join', label: 'Join' },
];

export const PipelineToolbar = () => {
  return (
    <div className="p-6 bg-white/90 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            VectorShift Pipeline Builder
          </h1>
          <p className="text-gray-600">
            Drag and drop nodes to create your AI pipeline. Connect them with edges to define data flow.
          </p>
        </div>
        
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-700 mb-3">
            Available Nodes
          </h2>
          <div className="grid grid-cols-9 gap-4">
            {nodeTypes.map((node) => (
              <DraggableNode
                key={node.type}
                type={node.type}
                label={node.label}
              />
            ))}
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                <strong>Tip:</strong> Drag nodes onto the canvas. Connect handles to create data flow.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};