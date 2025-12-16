
import { useState } from 'react';

export const Input = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <div className={`flex flex-col gap-2`}> 
        <label className='flex flex-col text-xs'>
          Node Name:
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
            className='border border-gray-300 bg-white/10 rounded px-2 py-1 text-slate-800 text-sm focus:ring-1 focus:ring-primary focus:outline-none bg-transparent'
          />
        </label>
        <label className='flex flex-col text-xs'>
          Input Type:
          <select value={inputType} onChange={handleTypeChange} className='border rounded p-1 bg-white/10'>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
    </div>
  );
}
