import { cn } from './utils/cn';

const nodeConfigs = {
  customInput: { label: 'Input', icon: '📥', gradient: 'from-blue-500 to-cyan-500' },
  llm: { label: 'LLM', icon: '🤖', gradient: 'from-purple-500 to-pink-500' },
  customOutput: { label: 'Output', icon: '📤', gradient: 'from-green-500 to-emerald-500' },
  text: { label: 'Text', icon: '📝', gradient: 'from-yellow-500 to-orange-500' },
  summarize: { label: 'Summarize', icon: '✂️', gradient: 'from-indigo-500 to-blue-500' },
  sentiment: { label: 'Sentiment', icon: '😊', gradient: 'from-pink-500 to-rose-500' },
  translate: { label: 'Translate', icon: '🌐', gradient: 'from-teal-500 to-green-500' },
  filter: { label: 'Filter', icon: '🔍', gradient: 'from-orange-500 to-red-500' },
  join: { label: 'Join', icon: '🔗', gradient: 'from-violet-500 to-purple-500' },
};

export const DraggableNode = ({ type, label }) => {
  const config = nodeConfigs[type] || { label, icon: '⚫', gradient: 'from-gray-500 to-gray-700' };
  
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden',
        'w-32 h-20',
        'rounded-xl',
        'cursor-grab active:cursor-grabbing',
        'flex flex-col items-center justify-center',
        'text-white font-medium',
        'transition-all duration-300',
        'hover:scale-105 hover:shadow-2xl',
        'shadow-lg',
        'group'
      )}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      {/* Background gradient */}
      <div className={cn(
        'absolute inset-0',
        `bg-gradient-to-br ${config.gradient}`,
        'opacity-90',
        'group-hover:opacity-100',
        'transition-opacity duration-300'
      )} />
      
      {/* Shine effect */}
      <div className={cn(
        'absolute inset-0',
        'bg-gradient-to-r',
        'from-transparent via-white/20 to-transparent',
        '-translate-x-full',
        'group-hover:translate-x-full',
        'transition-transform duration-1000'
      )} />
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-2">
        <span className="text-2xl">{config.icon}</span>
        <span className="text-sm font-semibold drop-shadow-sm">
          {config.label}
        </span>
      </div>
      
      {/* Type badge */}
      <div className="absolute top-2 right-2">
        <span className="text-xs bg-black/30 px-2 py-1 rounded-full">
          {type}
        </span>
      </div>
    </div>
  );
};