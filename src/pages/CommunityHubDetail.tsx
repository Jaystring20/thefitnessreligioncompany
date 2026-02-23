import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import MemberCard from '@/components/community/MemberCard';
import { MapPin, Users, CheckCircle, ArrowLeft } from 'lucide-react';

const categoryLabels: Record<string, string> = {
  gym_club: 'Gym Club',
  campus: 'Campus',
  organization: 'Organization',
  individual_family: 'Individual / Family',
};

interface HubData {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string | null;
  location: string | null;
  is_verified: boolean;
}

interface Member {
  user_id: string;
  joined_at: string;
  display_name: string | null;
  avatar_url: string | null;
}

const CommunityHubDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [hub, setHub] = useState<HubData | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [isMember, setIsMember] = useState(false);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);

  useEffect(() => {
    const fetchHub = async () => {
      const { data: hubData } = await supabase
        .from('community_hubs')
        .select('*')
        .eq('slug', slug!)
        .single();

      if (!hubData) {
        navigate('/community');
        return;
      }
      setHub(hubData as HubData);

      // Fetch members with profiles
      const { data: memberData } = await supabase
        .from('community_memberships')
        .select('user_id, joined_at')
        .eq('hub_id', hubData.id)
        .order('joined_at', { ascending: false });

      if (memberData && memberData.length > 0) {
        const userIds = memberData.map((m: any) => m.user_id);
        const { data: profiles } = await supabase
          .from('profiles')
          .select('id, display_name, avatar_url')
          .in('id', userIds);

        const profileMap: Record<string, any> = {};
        profiles?.forEach((p: any) => { profileMap[p.id] = p; });

        setMembers(
          memberData.map((m: any) => ({
            user_id: m.user_id,
            joined_at: m.joined_at,
            display_name: profileMap[m.user_id]?.display_name ?? null,
            avatar_url: profileMap[m.user_id]?.avatar_url ?? null,
          }))
        );

        if (user) {
          setIsMember(memberData.some((m: any) => m.user_id === user.id));
        }
      }

      setLoading(false);
    };

    fetchHub();
  }, [slug, user, navigate]);

  const handleJoin = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    setJoining(true);
    const { error } = await supabase
      .from('community_memberships')
      .insert({ user_id: user.id, hub_id: hub!.id });

    if (error) {
      toast({ title: 'Could not join', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Welcome!', description: `You joined ${hub!.name}` });
      setIsMember(true);
      // Refresh members
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, display_name, avatar_url')
        .eq('id', user.id)
        .single();

      setMembers((prev) => [
        { user_id: user.id, joined_at: new Date().toISOString(), display_name: profiles?.display_name ?? null, avatar_url: profiles?.avatar_url ?? null },
        ...prev,
      ]);
    }
    setJoining(false);
  };

  const handleLeave = async () => {
    if (!user || !hub) return;
    setJoining(true);
    const { error } = await supabase
      .from('community_memberships')
      .delete()
      .eq('user_id', user.id)
      .eq('hub_id', hub.id);

    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Left hub', description: `You left ${hub.name}` });
      setIsMember(false);
      setMembers((prev) => prev.filter((m) => m.user_id !== user.id));
    }
    setJoining(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (!hub) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back link */}
        <Link to="/community" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-accent transition-colors">
          <ArrowLeft className="h-4 w-4" /> All Communities
        </Link>

        {/* Hub Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="secondary">{categoryLabels[hub.category] ?? hub.category}</Badge>
            {hub.is_verified && (
              <span className="flex items-center gap-1 text-xs text-accent font-medium">
                <CheckCircle className="h-3.5 w-3.5" /> Verified
              </span>
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">{hub.name}</h1>

          {hub.description && (
            <p className="text-muted-foreground text-lg">{hub.description}</p>
          )}

          <div className="flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            {hub.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" /> {hub.location}
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4" /> {members.length} {members.length === 1 ? 'member' : 'members'}
            </span>
          </div>

          {/* Join / Leave */}
          <div>
            {isMember ? (
              <Button variant="outline" onClick={handleLeave} disabled={joining}>
                {joining ? 'Leaving...' : 'Leave Hub'}
              </Button>
            ) : (
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" onClick={handleJoin} disabled={joining}>
                {joining ? 'Joining...' : 'Join This Hub'}
              </Button>
            )}
          </div>
        </div>

        {/* Members */}
        <div className="space-y-4">
          <h2 className="text-xl font-display font-bold text-foreground">Members</h2>
          {members.length === 0 ? (
            <p className="text-muted-foreground text-sm">No members yet. Be the first to join!</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {members.map((m) => (
                <MemberCard key={m.user_id} displayName={m.display_name} avatarUrl={m.avatar_url} joinedAt={m.joined_at} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommunityHubDetail;
