"use client";

interface FilterBarProps {
  onFilter: (priority: string) => void;
}

export default function FilterBar({ onFilter }: FilterBarProps) {
  return (
    <div className="mb-4">
      <select
        onChange={(e) => onFilter(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="All">All</option>
        <option value="High">High Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="Low">Low Priority</option>
      </select>
    </div>
  );
}
