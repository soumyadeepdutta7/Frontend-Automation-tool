import { useState, useRef, useCallback, useMemo } from 'react';
import ReactFlow, { Controls, Background, MiniMap, Panel } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

// Import all node types
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { SummarizeNode } from './nodes/summarizeNode';
import { SentimentNode } from './nodes/sentimentNode';
import { TranslateNode } from './nodes/translateNode';
import { FilterNode } from './nodes/filterNode';
import { JoinNode } from './nodes/joinNode';

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  deleteNode: state.deleteNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
  updateNodeField: state.updateNodeField,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    deleteNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    updateNodeField,
  } = useStore(selector, shallow);

  const getInitNodeData = useCallback((nodeID, type) => {
    return { id: nodeID, nodeType: type };
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      if (event?.dataTransfer?.getData('application/reactflow')) {
        const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
        const type = appData?.nodeType;

        if (!type) {
          return;
        }

        const position = reactFlowInstance.project({
          x: event.clientX - reactFlowBounds.left,
          y: event.clientY - reactFlowBounds.top,
        });

        const nodeID = getNodeID(type);
        const newNode = {
          id: nodeID,
          type,
          position,
          data: {
            ...getInitNodeData(nodeID, type),
            ...(type === 'customInput' && { inputName: `input_${nodeID.split('-')[1]}`, inputType: 'Text' }),
            ...(type === 'customOutput' && { outputName: `output_${nodeID.split('-')[1]}`, outputType: 'Text' }),
            ...(type === 'text' && { text: '{{input}}' }),
            ...(type === 'llm' && { model: 'gpt-4', temperature: 0.7 }),
          },
        };

        addNode(newNode);
      }
    },
    [reactFlowInstance, getNodeID, addNode, getInitNodeData]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const handleNodeDataChange = useCallback((nodeId, fieldName, fieldValue) => {
    updateNodeField(nodeId, fieldName, fieldValue);
  }, [updateNodeField]);

  // Create memoized node types with delete function
  const nodeTypes = useMemo(() => ({
    customInput: (props) => <InputNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    llm: (props) => <LLMNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    customOutput: (props) => <OutputNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    text: (props) => <TextNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    summarize: (props) => <SummarizeNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    sentiment: (props) => <SentimentNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    translate: (props) => <TranslateNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    filter: (props) => <FilterNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
    join: (props) => <JoinNode {...props} onDataChange={handleNodeDataChange} onDelete={deleteNode} />,
  }), [handleNodeDataChange, deleteNode]);

  return (
    <div className="w-full h-[calc(100vh-280px)]">
      <div ref={reactFlowWrapper} className="w-full h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onInit={setReactFlowInstance}
          nodeTypes={nodeTypes}
          proOptions={proOptions}
          snapGrid={[gridSize, gridSize]}
          connectionLineType="smoothstep"
          fitView
          defaultEdgeOptions={{
            type: 'smoothstep',
            animated: true,
            style: { strokeWidth: 2, stroke: '#6B7280' },
            markerEnd: {
              type: 'arrowclosed',
              height: 20,
              width: 20,
              color: '#6B7280',
            },
          }}
        >
          <Background 
            color="#94a3b8" 
            gap={gridSize} 
            size={1}
            className="opacity-30"
          />
          <Controls />
          <MiniMap />
          <Panel position="top-center" className="mt-4">
            <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-gray-200">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-sm font-medium text-gray-700">Input</span>
                  <span className="text-xs text-gray-500">({nodes.filter(n => n.type === 'customInput').length})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                  <span className="text-sm font-medium text-gray-700">Processing</span>
                  <span className="text-xs text-gray-500">({nodes.filter(n => !['customInput', 'customOutput'].includes(n.type)).length})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium text-gray-700">Output</span>
                  <span className="text-xs text-gray-500">({nodes.filter(n => n.type === 'customOutput').length})</span>
                </div>
                <div className="ml-4 text-sm text-gray-600">
                  Total: {nodes.length} nodes, {edges.length} connections
                </div>
              </div>
            </div>
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
};