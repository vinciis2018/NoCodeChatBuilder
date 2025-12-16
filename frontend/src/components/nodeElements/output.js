
import { useState } from 'react';

export const Output = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('customOutput-', 'output_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <div className='flex flex-col gap-2'>
        <label className={`flex flex-col text-xs`}>
          Name:
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
            className='border border-gray-300 bg-white/10 rounded px-2 py-1 text-slate-800 text-sm focus:ring-1 focus:ring-primary focus:outline-none'
          />
        </label>
        <label className='flex flex-col text-xs'>
          Type:
          <select value={outputType} onChange={handleTypeChange} className='bg-white/10 border rounded p-1'>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
    </div>
  );
}
