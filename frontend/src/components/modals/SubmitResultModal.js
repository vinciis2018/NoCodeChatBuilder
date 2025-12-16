

export const SubmitResultModal = ({ isOpen, onClose, result }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 animate-fade-in">
        <div className="relative w-full max-w-md">
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">
                
                {/* Decorative Header Background */}
                <div className="h-2 bg-gradient-to-r from-baby_pink-500 to-icy_blue-500"></div>

                <div className="p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 shadow-sm">
                                <i className="fi fi-rr-check-circle text-xl flex items-center"></i>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-800">Pipeline Parsed</h3>
                                <p className="text-xs text-slate-500 font-medium">Execution details</p>
                            </div>
                        </div>
                         <button 
                            onClick={onClose}
                            className="text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full hover:bg-slate-100"
                        >
                            <i className="fi fi-rr-cross-small text-2xl flex items-center"></i>  
                        </button>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100/50 hover:bg-slate-100 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-mauve-100 text-mauve-600 flex items-center justify-center">
                                    <i className="fi fi-rr-circle-nodes text-sm flex items-center"></i>
                                </div>
                                <span className="font-medium text-slate-700 text-sm">Total Nodes</span>
                            </div>
                            <span className="font-bold text-slate-800 text-lg">{result?.num_nodes}</span>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100/50 hover:bg-slate-100 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-icy_blue-100 text-icy_blue-600 flex items-center justify-center">
                                    <i className="fi fi-rr-network text-sm flex items-center"></i>
                                </div>
                                <span className="font-medium text-slate-700 text-sm">Total Edges</span>
                            </div>
                            <span className="font-bold text-slate-800 text-lg">{result?.num_edges}</span>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100/50 hover:bg-slate-100 transition-colors">
                             <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-baby_pink-100 text-baby_pink-600 flex items-center justify-center">
                                    <i className="fi fi-rr-shield-check text-sm flex items-center"></i>
                                </div>
                                <span className="font-medium text-slate-700 text-sm">DAG Structure</span>
                            </div>
                             <span className={`font-bold px-3 py-1 rounded-full text-xs uppercase tracking-wide ${result?.is_dag ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {result?.is_dag ? 'Valid' : 'Invalid'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="p-6 pt-0">
                    <button 
                        onClick={onClose} 
                        type="button" 
                        className="w-full py-3 px-4 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                    >
                        Close Details
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
}
