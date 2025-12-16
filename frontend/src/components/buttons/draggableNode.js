// draggableNode.js

import { nodeConfig } from "../../constants/helperConstants";

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      console.log(appData, event);
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`flex items-center justify-center ${nodeConfig[type].nodeColor || 'bg-primary'} border border-transparent p-2 rounded-md cursor-grab active:cursor-grabbing shadow-sm hover:shadow-md transition-shadow min-w-[80px]`}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
          <i className={`p-1 ${nodeConfig[type].icon} text-sm flex items-center`} />
          <span className='text-sm font-medium'>{label}</span>
      </div>
    );
  };
  