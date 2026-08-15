function PriorityBadge({ priority }) {
  const colors = {
    Low: 'bg-gray-200 text-gray-700',
    Medium: 'bg-yellow-200 text-yellow-800',
    High: 'bg-red-200 text-red-800',
  };

  return (
    <span className={`text-xs px-2 py-0.5 rounded-full ${colors[priority] || colors.Medium}`}>
      {priority || 'Medium'}
    </span>
  );
}

export default PriorityBadge;