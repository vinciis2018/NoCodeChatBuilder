import { BaseEdge, EdgeLabelRenderer, getBezierPath } from 'reactflow';
import { useDispatch } from 'react-redux';
import { onEdgesChange } from '../../slices/nodesSlice';

export const ButtonEdge = ({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  style = {},
  markerEnd,
}) => {
  const dispatch = useDispatch();
  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  const onEdgeClick = () => {
     dispatch(onEdgesChange([{ id, type: 'remove' }]));
  };

  return (
    <>
      <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
      <EdgeLabelRenderer>
        <div
          style={{
            position: 'absolute',
            transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
            fontSize: 12,
            pointerEvents: 'all',
          }}
          className="nodrag nopan"
        >
          <button
            className="px-2 py-1.5 bg-red-300 hover:bg-red-500 text-white rounded-full flex justify-center items-center cursor-pointer shadow-md transition-colors text-xs leading-none border border-red-300"
            onClick={onEdgeClick}
          >
            X
          </button>
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
