
import { useState } from 'react';

export const Personality = ({ id, data }) => {
  const [persona, setPersona] = useState(data?.persona || 'Helpful Assistant');

  const handlePersonaChange = (e) => {
    setPersona(e.target.value);
  };

  return (
    <div className='flex flex-col gap-2'>
        <label className='flex flex-col text-xs font-medium text-slate-800'>
          Persona:
          <textarea 
            value={persona} 
            onChange={handlePersonaChange} 
            rows={2}
            className='border border-gray-300 bg-white/10 rounded px-2 py-1 text-slate-800 text-sm resize-none overflow-hidden min-h-[50px] focus:ring-1 focus:ring-primary focus:outline-none'
          />
        </label>
        <div className='text-xs text-slate-800'>
            Define the agent's personality.
        </div>
    </div>
  );
}
