import type { TransactionFilter } from "../../../enums";
import { filterOptions } from "../../../data";

interface FilterButtonsProps {
  activeFilter: TransactionFilter;
  onFilterChange: (filter: TransactionFilter) => void;
}

const FilterButtons = ({ activeFilter, onFilterChange }: FilterButtonsProps) => {
  return (
    <div className="flex gap-2 mb-4">
      {filterOptions.map((option) => (
        <button
          key={option.value}
          onClick={() => onFilterChange(option.value)}
          className={`px-4 py-2 rounded text-xs font-medium transition-colors cursor-pointer ${
            activeFilter === option.value
              ? "bg-text-dark text-white"
              : "bg-gray-100 text-text-muted hover:bg-gray-200"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default FilterButtons;
