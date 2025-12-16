// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useDispatch, useSelector } from 'react-redux';
import { addNode, onNodesChange, onEdgesChange, onConnect } from '../../slices/nodesSlice';
import { BaseNode } from '../../nodes/baseNode';
import { ButtonEdge } from '../edges/ButtonEdge';

import 'reactflow/dist/style.css';
import { nodeConfig } from '../../constants/helperConstants';

const gridSize = 20;
const proOptions = { hideAttribution: true };

// All types map to BaseNode, which handles inner content
const nodeTypes = {
  customInput: BaseNode,
  llm: BaseNode,
  customOutput: BaseNode,
  text: BaseNode,
  knowledgeBase: BaseNode,
  memory: BaseNode,
  personality: BaseNode,
  audioOutput: BaseNode,
  followOnTrigger: BaseNode,
};

const edgeTypes = {
    custom: ButtonEdge,
};

export const PipelineUI = () => {
    const reactFlowWrapper = useRef(null);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const dispatch = useDispatch();

    const nodes = useSelector((state) => state.nodes.nodes);
    const edges = useSelector((state) => state.nodes.edges);
    const nodeIDs = useSelector((state) => state.nodes.nodeIDs);

    const getInitNodeData = (nodeID, type) => {
      const config = nodeConfig[type] || {};
      let nodeData = {
        id: nodeID,
        type: type, // Pass specific type to data
        label: config.label || type,
        className: config.className || '',
        inputs: config.inputs || [],
        outputs: config.outputs || [],
        icon: config.icon || '',
        accent: config.accent || '',
      };
      return nodeData;
    }

    const onDrop = useCallback(
        (event) => {
          event.preventDefault();
    
          const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
          if (event?.dataTransfer?.getData('application/reactflow')) {
            const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
            const type = appData?.nodeType;
      
            // check if the dropped element is valid
            if (typeof type === 'undefined' || !type) {
              return;
            }
      
            const position = reactFlowInstance.project({
              x: event.clientX - reactFlowBounds.left,
              y: event.clientY - reactFlowBounds.top,
            });

            const getID = (type) => {
                const currentCount = nodeIDs[type] || 0;
                return `${type}-${currentCount + 1}`;
            }

            const nodeID = getID(type);
            const newNode = {
              id: nodeID,
              type, 
              position,
              data: getInitNodeData(nodeID, type),
            };
      
            dispatch(addNode(newNode));
          }
        },
        [reactFlowInstance, nodeIDs, dispatch]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const handleNodesChange = useCallback((changes) => {
      dispatch(onNodesChange(changes));
    }, [dispatch]);

    const handleEdgesChange = useCallback((changes) => {
      dispatch(onEdgesChange(changes));
    }, [dispatch]);

    const handleConnect = useCallback((connection) => {
      dispatch(onConnect(connection));
    }, [dispatch]);

    return (
        <>
        <div ref={reactFlowWrapper} style={{width: '100vw', height: '80vh'}}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={handleNodesChange}
                onEdgesChange={handleEdgesChange}
                onConnect={handleConnect}
                onDrop={onDrop}
                onDragOver={onDragOver}
                onInit={setReactFlowInstance}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                proOptions={proOptions}
                snapGrid={[gridSize, gridSize]}
                connectionLineType='default'
            >
                <Background color="#aaa" gap={gridSize} />
                <Controls />
                <MiniMap />
            </ReactFlow>
        </div>
        </>
    )
}
