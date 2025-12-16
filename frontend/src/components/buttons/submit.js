// submit.js

export const SubmitButton = ({handleSubmit}) => {

    return (
        <div className='flex items-center justify-end p-2'>
            <button 
                className='flex items-center bg-gradient-to-r from-baby_pink-500 to-icy_blue-500 text-slate-800 p-3 rounded-lg shadow-md hover:shadow-lg transition-all font-medium text-sm' 
                onClick={handleSubmit}
            >
                <i className="fi fi-ss-paper-plane flex items-center mr-2"></i>

                Submit Pipeline
            </button>
        </div>
    );
}
