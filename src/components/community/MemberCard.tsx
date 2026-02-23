import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface MemberCardProps {
  displayName: string | null;
  avatarUrl: string | null;
  joinedAt: string;
}

const MemberCard = ({ displayName, avatarUrl, joinedAt }: MemberCardProps) => {
  const initials = (displayName ?? '?')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border">
      <Avatar className="h-10 w-10">
        <AvatarImage src={avatarUrl ?? undefined} alt={displayName ?? 'Member'} />
        <AvatarFallback className="bg-accent/20 text-accent text-sm font-bold">{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{displayName ?? 'Anonymous'}</p>
        <p className="text-xs text-muted-foreground">
          Joined {new Date(joinedAt).toLocaleDateString('en-NG', { month: 'short', year: 'numeric' })}
        </p>
      </div>
    </div>
  );
};

export default MemberCard;
