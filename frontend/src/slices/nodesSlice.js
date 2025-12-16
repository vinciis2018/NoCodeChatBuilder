import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
} from 'reactflow';
import Axios from 'axios';

export const submitPipeline = createAsyncThunk(
  'nodes/submitPipeline',
  async (_, { getState }) => {
    const { nodes, edges } = getState().nodes;
    const formData = new FormData();
    formData.append('pipeline', JSON.stringify({ nodes, edges }));

    const response = await Axios.post('http://127.0.0.1:8000/pipelines/parse', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }
); 


export const nodesSlice = createSlice({
  name: 'nodes',
  initialState: {
    nodes: [],
    edges: [],
    nodeIDs: {},
  },
  reducers: {
    addNode: (state, action) => {
      const node = action.payload;
      state.nodes.push(node);
      
      // Increment nodeID counter for the type
      const type = node.type;
      if (state.nodeIDs[type] === undefined) {
        state.nodeIDs[type] = 0;
      }
      state.nodeIDs[type] += 1;
    },
    removeNode: (state, action) => {
      const nodeId = action.payload;
      state.nodes = state.nodes.filter(n => n.id !== nodeId);
      state.edges = state.edges.filter(e => e.source !== nodeId && e.target !== nodeId);
    },
    onNodesChange: (state, action) => {
      // We need to apply changes to the draft state
      state.nodes = applyNodeChanges(action.payload, state.nodes);
    },
    onEdgesChange: (state, action) => {
      state.edges = applyEdgeChanges(action.payload, state.edges);
    },
    onConnect: (state, action) => {
      const connection = action.payload;
      state.edges = addEdge({
          ...connection,
          type: 'custom',
          animated: true,
          markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}
      }, state.edges);
    },
    updateNodeField: (state, action) =>  {
      const { nodeId, fieldName, fieldValue } = action.payload;
      const node = state.nodes.find((n) => n.id === nodeId);
      if (node) {
        node.data = { ...node.data, [fieldName]: fieldValue };
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitPipeline.pending, (state) => {
        state.isSubmitting = true;
      })
      .addCase(submitPipeline.fulfilled, (state, action) => {
        state.isSubmitting = false;
        // The backend returns { num_nodes, num_edges, is_dag }, not the nodes/edges themselves.
        // We shouldn't overwrite the state with undefined.
      })
      .addCase(submitPipeline.rejected, (state, action) => {
        console.error('Error submitting pipeline:', action.error);
      });
  }
});

export const { addNode, removeNode, onNodesChange, onEdgesChange, onConnect, updateNodeField } = nodesSlice.actions;

export default nodesSlice.reducer;
