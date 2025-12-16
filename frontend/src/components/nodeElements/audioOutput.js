
import { useState } from 'react';

export const AudioOutput = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.outputName || id.replace('audioOutput-', 'audio_'));
  const [outputType, setOutputType] = useState(data.outputType || 'Audio');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  return (
    <div className='flex flex-col gap-2'>
        <label className={`flex flex-col text-xs font-medium text-slate-800`}>
          Name:
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
            className='border border-gray-300 bg-white/10 rounded px-2 py-1 text-slate-800 text-sm focus:ring-1 focus:ring-primary focus:outline-none'
          />
        </label>
        <label className='flex flex-col text-xs font-medium text-slate-800'>
          Type:
          <select value={outputType} onChange={handleTypeChange} className='bg-white/10 border rounded p-1 text-slate-800'>
            <option value="Audio">Audio</option>
            <option value="Stream">Stream</option>
          </select>
        </label>
        <div className='text-xs text-slate-800 opacity-80'>
            Plays audio from the input source.
        </div>
    </div>
  );
}
