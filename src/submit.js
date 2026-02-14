import { useStore } from './store';
import { toast } from 'sonner';
import axios from 'axios';

export const SubmitButton = () => {
  const { nodes, edges } = useStore();

  const handleSubmit = async () => {
    const pipelineData = { nodes, edges };

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/pipelines/parse`, pipelineData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = response.data;

      toast.success('Pipeline Parsed Successfully', {
        description: (
          <div className="flex flex-col gap-1">
            <p>Nodes: {data.num_nodes}</p>
            <p>Edges: {data.num_edges}</p>
            <p>Is DAG: {data.is_dag ? 'Yes' : 'No'}</p>
          </div>
        ),
        duration: 5000,
      });

    } catch (error) {
      console.error('Error submitting pipeline:', error);
      toast.error('Failed to parse pipeline', {
        description: error.response?.data?.message || error.message || 'Unknown error occurred',
      });
    }
  };

  return (
    <div className="flex justify-center items-center p-6">
      <button
        onClick={handleSubmit}
        className="px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 relative overflow-hidden group bg-gradient-to-r from-blue-600 to-purple-600 text-white"
      >
        {/* Shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

        {/* Button content */}
        <div className="relative flex items-center justify-center gap-3">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>Submit Pipeline</span>
        </div>
      </button>
    </div>
  );
};