import { Link } from 'react-router-dom';
import { MapPin, Users, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const categoryLabels: Record<string, string> = {
  gym_club: 'Gym Club',
  campus: 'Campus',
  organization: 'Organization',
  individual_family: 'Individual / Family',
};

interface HubCardProps {
  slug: string;
  name: string;
  category: string;
  location: string | null;
  description: string | null;
  isVerified: boolean;
  memberCount: number;
}

const HubCard = ({ slug, name, category, location, description, isVerified, memberCount }: HubCardProps) => (
  <Link
    to={`/community/${slug}`}
    className="group block rounded-2xl border border-border bg-card p-6 hover:border-accent/50 hover:shadow-lg transition-all duration-300"
  >
    <div className="flex items-start justify-between mb-3">
      <Badge variant="secondary" className="text-xs">
        {categoryLabels[category] ?? category}
      </Badge>
      {isVerified && (
        <CheckCircle className="h-4 w-4 text-accent shrink-0" />
      )}
    </div>

    <h3 className="text-lg font-display font-bold text-foreground group-hover:text-accent transition-colors mb-1">
      {name}
    </h3>

    {description && (
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{description}</p>
    )}

    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      {location && (
        <span className="flex items-center gap-1">
          <MapPin className="h-3.5 w-3.5" />
          {location}
        </span>
      )}
      <span className="flex items-center gap-1">
        <Users className="h-3.5 w-3.5" />
        {memberCount} {memberCount === 1 ? 'member' : 'members'}
      </span>
    </div>
  </Link>
);

export default HubCard;
