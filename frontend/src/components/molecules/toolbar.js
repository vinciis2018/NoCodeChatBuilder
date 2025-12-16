import { DraggableNode } from '../buttons/draggableNode';
import { nodeConfig } from '../../constants/helperConstants';
import { useState } from 'react';

export const PipelineToolbar = () => {
    const [activeTab, setActiveTab] = useState('basic');

    return (
        <div className='p-5 flex items-center gap-4'>
            {/* Tabs */}
            <div className="flex gap-2 border-r pr-4">
                {['basic', 'advance'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex items-center gap-2 px-6 py-2 text-slate-700 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md ${
                            activeTab === tab && tab === 'basic'
                            ? 'bg-icy_blue-500 shadow-icy_blue-500/30' 
                            : activeTab === tab && tab === 'advance'
                            ? 'bg-baby_pink-500 shadow-baby_pink-500/30'
                            : 'bg-white hover:bg-slate-50 border border-gray-200'
                        }`}
                    >
                        <i className={`fi ${tab === "basic" ? "fi-rr-calculator-simple" : "fi-rr-calculator"} flex items-center`} />
                        <span className=''>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                    </button>
                ))}
            </div>

            {/* Draggable Nodes Grid */}
            <div className='flex flex-wrap items-start justify-start gap-4'>
                {Object.keys(nodeConfig)
                    .filter(key => (nodeConfig[key].type || 'basic') === activeTab)
                    .map(key => (
                         <DraggableNode key={key} type={key} label={nodeConfig[key].label} />
                    ))
                }
            </div>
        </div>
    );
};
