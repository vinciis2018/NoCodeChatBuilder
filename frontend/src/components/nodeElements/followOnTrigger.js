
import { useState } from 'react';

export const FollowOnTrigger = ({ id, data }) => {
  const [triggerName, setTriggerName] = useState(data?.triggerName || id.replace('followOnTrigger-', 'trigger_'));
  const [triggerType, setTriggerType] = useState(data.triggerType || 'Immediate');

  const handleNameChange = (e) => {
    setTriggerName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setTriggerType(e.target.value);
  };

  return (
    <div className='flex flex-col gap-2'>
        <label className={`flex flex-col text-xs font-medium text-slate-800`}>
          Trigger Name:
          <input 
            type="text" 
            value={triggerName} 
            onChange={handleNameChange} 
            className='border border-gray-300 bg-white/10 rounded px-2 py-1 text-slate-800 text-sm focus:ring-1 focus:ring-primary focus:outline-none'
          />
        </label>
        <label className='flex flex-col text-xs font-medium text-slate-800'>
          Type:
          <select value={triggerType} onChange={handleTypeChange} className='bg-white/10 border rounded p-1 text-slate-800'>
            <option value="Immediate">Immediate</option>
            <option value="Delay">Delay</option>
            <option value="Conditional">Conditional</option>
          </select>
        </label>
        <div className='text-xs text-slate-800 opacity-80'>
            Triggers the next step in the flow.
        </div>
    </div>
  );
}
