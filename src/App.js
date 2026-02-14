import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <PipelineToolbar />
      <div className="p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
            <PipelineUI />
          </div>
          <SubmitButton />
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-8 py-6 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">VectorShift Pipeline Builder</h3>
              <p className="text-sm text-gray-600">Technical Assessment</p>
            </div>
            <div className="text-sm text-gray-500">
              Drag nodes from the toolbar above to start building your pipeline
            </div>
          </div>
        </div>
      </footer>
      <Toaster position="top-center" richColors />
    </div>
  );
}

export default App;