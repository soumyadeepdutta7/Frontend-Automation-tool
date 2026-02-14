import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

const initialNodeIDs = {
  customInput: 0,
  llm: 0,
  customOutput: 0,
  text: 0,
  summarize: 0,
  sentiment: 0,
  translate: 0,
  filter: 0,
  join: 0,
};

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: initialNodeIDs,
    
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    
    deleteNode: (nodeId) => {
        set((state) => {
            console.log('Deleting node:', nodeId);
            console.log('Current nodes before deletion:', state.nodes.map(n => n.id));
            
            // Remove the node
            const newNodes = state.nodes.filter(node => node.id !== nodeId);
            
            // Remove any edges connected to this node
            const newEdges = state.edges.filter(
                edge => edge.source !== nodeId && edge.target !== nodeId
            );
            
            console.log('Nodes after deletion:', newNodes.map(n => n.id));
            console.log('Edges after deletion:', newEdges.length);
            
            return {
                nodes: newNodes,
                edges: newEdges
            };
        });
    },
    
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    
    onConnect: (connection) => {
      set({
        edges: addEdge({
          ...connection, 
          type: 'smoothstep', 
          markerEnd: {
            type: MarkerType.Arrow, 
            height: '20px', 
            width: '20px'
          },
          style: {
            strokeWidth: 2,
            stroke: '#6B7280',
          }
        }, get().edges),
      });
    },
    
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set((state) => {
        const nodeIndex = state.nodes.findIndex(node => node.id === nodeId);
        if (nodeIndex === -1) return state;
        
        const node = state.nodes[nodeIndex];
        if (node.data[fieldName] === fieldValue) {
          return state;
        }
        
        const newNodes = [...state.nodes];
        newNodes[nodeIndex] = {
          ...node,
          data: {
            ...node.data,
            [fieldName]: fieldValue
          }
        };
        
        return { nodes: newNodes };
      });
    },
  }));