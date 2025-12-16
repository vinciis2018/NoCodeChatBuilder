import { PipelineToolbar } from './components/molecules/toolbar';
import { PipelineUI } from './components/layouts/ui';
import { SubmitButton } from './components/buttons/submit';
import { submitPipeline } from './slices/nodesSlice';
import { useDispatch } from 'react-redux';
import { useState } from 'react';
import { SubmitResultModal } from './components/modals/SubmitResultModal';

function App() {

  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pipelineResult, setPipelineResult] = useState(null);

  const handleSubmit = async () => {
    console.log('Submit');
    try {
      const result = await dispatch(submitPipeline()).unwrap();
      setPipelineResult(result);
      setIsModalOpen(true);
    } catch (error) {
      console.error('Submission failed:', error);
      alert('Submission failed. See console for details.');
    }
  }
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setPipelineResult(null);
  }

  return (
    <div>
      <div className='flex items-center justify-between p-2'>
        <PipelineToolbar />
        <SubmitButton handleSubmit={handleSubmit} />
      </div>
      <PipelineUI />
      <SubmitResultModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        result={pipelineResult} 
      />
    </div>
  );
}

export default App;
