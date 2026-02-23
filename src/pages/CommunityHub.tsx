import { useState, useEffect, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import InnerPageHero from '@/components/sections/InnerPageHero';
import CategoryFilter from '@/components/community/CategoryFilter';
import HubCard from '@/components/community/HubCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Search, Plus } from 'lucide-react';

interface Hub {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string | null;
  location: string | null;
  is_verified: boolean;
  memberCount: number;
}

const CommunityHub = () => {
  const [hubs, setHubs] = useState<Hub[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchHubs = async () => {
      // Fetch hubs
      const { data: hubData } = await supabase
        .from('community_hubs')
        .select('id, name, slug, category, description, location, is_verified')
        .order('name');

      // Fetch membership counts
      const { data: memberData } = await supabase
        .from('community_memberships')
        .select('hub_id');

      const countMap: Record<string, number> = {};
      memberData?.forEach((m: { hub_id: string }) => {
        countMap[m.hub_id] = (countMap[m.hub_id] || 0) + 1;
      });

      setHubs(
        (hubData ?? []).map((h: any) => ({
          ...h,
          memberCount: countMap[h.id] || 0,
        }))
      );
      setLoading(false);
    };

    fetchHubs();
  }, []);

  const filtered = useMemo(() => {
    return hubs.filter((h) => {
      if (category !== 'all' && h.category !== category) return false;
      if (search && !h.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [hubs, category, search]);

  return (
    <div className="min-h-screen bg-background">
      <InnerPageHero
        title="Community Hub"
        subtitle="Find your fitness tribe. Join a community hub and move together."
      />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 space-y-8">
        {/* Filters */}
        <div className="space-y-4">
          <CategoryFilter selected={category} onSelect={setCategory} />
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search communities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Hub Grid */}
        {loading ? (
          <div className="text-center py-16 text-muted-foreground">Loading communities...</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <p className="text-muted-foreground">No communities found.</p>
            <Button asChild variant="outline">
              <Link to="/auth">Create Your Hub</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((hub) => (
              <HubCard
                key={hub.id}
                slug={hub.slug}
                name={hub.name}
                category={hub.category}
                location={hub.location}
                description={hub.description}
                isVerified={hub.is_verified}
                memberCount={hub.memberCount}
              />
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="text-center pt-8 border-t border-border">
          <p className="text-muted-foreground mb-3">Don't see your community?</p>
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
            <Link to="/auth">
              <Plus className="h-4 w-4 mr-2" />
              Create Your Hub
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default CommunityHub;
