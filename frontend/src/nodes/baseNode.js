import { Handle, Position, useUpdateNodeInternals } from "reactflow";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { onNodesChange, removeNode } from "../slices/nodesSlice";
import { Input } from "../components/nodeElements/input";
import { LLM } from "../components/nodeElements/llm";
import { Output } from "../components/nodeElements/output";
import { Text } from "../components/nodeElements/text";
import { KnowledgeBase } from "../components/nodeElements/knowledgebase";
import { Memory } from "../components/nodeElements/memory";
import { Personality } from "../components/nodeElements/personality";
import { AudioOutput } from "../components/nodeElements/audioOutput";
import { FollowOnTrigger } from "../components/nodeElements/followOnTrigger";

const nodeContentMapping = {
  customInput: Input,
  llm: LLM,
  customOutput: Output,
  text: Text,
  knowledgeBase: KnowledgeBase,
  memory: Memory,
  personality: Personality,
  audioOutput: AudioOutput,
  followOnTrigger: FollowOnTrigger,
};

export const BaseNode = ({ id, data, type }) => {
  const dispatch = useDispatch();
  const updateNodeInternals = useUpdateNodeInternals();
  // Use 'type' prop from React Flow, or fallback to 'data.type' if needed
  const nodeType = type || data?.type;
  
  // Resolve content component
  const ContentComponent = nodeContentMapping[nodeType] || (() => <span>Unknown Node Type: {nodeType}</span>);

  // Extract handles configuration from data
  const inputs = data?.inputs || [];
  const outputs = data?.outputs || [];

  // Generate a key based on handle IDs to detect changes
  const handlesKey = [...inputs, ...outputs].map(h => h.id).join(',');

  useEffect(() => {
    updateNodeInternals(id);
  }, [id, handlesKey, updateNodeInternals]);

  console.log(data);

  const handleDelete = () => {
    dispatch(removeNode(id));
  };

  return (
    <div className={`rounded-xl border shadow-sm w-node h-auto min-h-node p-3 relative hover:shadow-md transition-all ${data?.className || 'bg-white border-gray-200'}`}>
      {/* Dynamic Input Handles */}
      {inputs.map((input, index) => (
         <Handle 
            key={input.id}
            type="target" 
            position={Position.Left} 
            id={input.id} 
            style={{ ...(input.style || {}), top: input.style?.top || `${(index + 1) * 100 / (inputs.length + 1)}%` }}
            className={`${input.className} !w-3 !h-3 !z-50`}
            isConnectable={true}
         />
      ))}

      <div className={`mb-2 border-b border-gray-200 pb-2 flex items-center gap-2 text-slate-800`}>
        {data?.icon && (
            <i className={`${data.icon} p-1 flex items-center justify-center text-slate-800`} />
        )}
        <span className="font-semibold text-sm capitalize flex-grow">{data?.label || nodeType}</span>
        <button 
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-500 bg-transparent border-none cursor-pointer flex items-center p-1"
        >
          <i className="fi fi-rr-cross-small leading-none"></i>
        </button>
      </div>
      
      <div className="">
        <ContentComponent id={id} data={data} />
      </div>

      {/* Dynamic Output Handles */}
      {outputs.map((output) => (
         <Handle 
            key={output.id}
            type="source" 
            position={Position.Right} 
            id={output.id} 
            className={`${output.className} !w-3 !h-3`}
         />
      ))}
    </div>
  );
};