
import { useState } from 'react';

export const KnowledgeBase = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('knowledgeBase-', 'kb_'));

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  return (
    <div className='flex flex-col gap-2'>
        <label className='flex flex-col text-xs'>
          Name:
          <input 
            type="text" 
            value={currName} 
            onChange={handleNameChange} 
            className='border bg-white/10 rounded p-1'
          />
        </label>
        <div className='text-xs text-slate-800'>
            Connect a Query to retrieve data.
        </div>
    </div>
  );
}
