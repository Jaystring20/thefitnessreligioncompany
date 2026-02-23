import { cn } from '@/lib/utils';

const categories = [
  { value: 'all', label: 'All Hubs' },
  { value: 'gym_club', label: 'Gym Clubs' },
  { value: 'campus', label: 'Campuses' },
  { value: 'organization', label: 'Organizations' },
  { value: 'individual_family', label: 'Individuals & Families' },
] as const;

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

const CategoryFilter = ({ selected, onSelect }: CategoryFilterProps) => (
  <div className="flex flex-wrap gap-2 justify-center">
    {categories.map((cat) => (
      <button
        key={cat.value}
        onClick={() => onSelect(cat.value)}
        className={cn(
          'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border',
          selected === cat.value
            ? 'bg-accent text-accent-foreground border-accent'
            : 'bg-transparent text-muted-foreground border-border hover:border-accent hover:text-accent'
        )}
      >
        {cat.label}
      </button>
    ))}
  </div>
);

export default CategoryFilter;
