
import { useState, useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateNodeField, onEdgesChange } from '../../slices/nodesSlice';

export const Text = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);
  const dispatch = useDispatch();
  const edges = useSelector((state) => state.nodes.edges);

  // Auto-resize logic
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  // Dynamic Handle Logic
  useEffect(() => {
    const handleRegex = /{{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*}}/g;
    const matches = [...currText.matchAll(handleRegex)].map(match => match[1]);
    const uniqueVars = [...new Set(matches)]; // Unique variable names

    // Construct new inputs array
    const newInputs = uniqueVars.map(varName => ({
      id: varName,
      className: '!w-3 !h-3 !bg-icy_blue-500 !border-2 !border-white' // Standard handle style
    }));

    // Check if inputs have changed
    const currentInputIds = (data?.inputs || []).map(input => input.id).sort();
    const newInputIds = newInputs.map(input => input.id).sort();
    
    const isDifferent = currentInputIds.length !== newInputIds.length || 
                        !currentInputIds.every((val, index) => val === newInputIds[index]);

    if (isDifferent) {
      const removedHandles = currentInputIds.filter(id => !newInputIds.includes(id));
      
      // Update inputs in node data
      dispatch(updateNodeField({ nodeId: id, fieldName: 'inputs', fieldValue: newInputs }));

      // Remove edges connected to removed handles
      if (removedHandles.length > 0) {
        const edgesToRemove = edges.filter(
          edge => edge.target === id && removedHandles.includes(edge.targetHandle)
        ).map(edge => ({ id: edge.id, type: 'remove' }));

        if (edgesToRemove.length > 0) {
            dispatch(onEdgesChange(edgesToRemove));
        }
      }
    }
    
    // Also update the text field in store to persist connection state
    if (data?.text !== currText) {
        dispatch(updateNodeField({ nodeId: id, fieldName: 'text', fieldValue: currText }));
    }

  }, [currText, id, dispatch, data, edges]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <div className='flex flex-col gap-2'>
        <label className='flex flex-col text-xs'>
          Text:
          <textarea 
            ref={textareaRef}
            value={currText} 
            onChange={handleTextChange} 
            rows={1}
            className='border border-gray-300 bg-white/10 rounded px-2 py-1 text-slate-800 text-sm resize-none overflow-hidden min-h-[30px] focus:ring-1 focus:ring-primary focus:outline-none'
          />
        </label>
    </div>
  );
}
