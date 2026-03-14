import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdmin } from '@/hooks/useAdmin';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const AdminHubs = () => {
  const { isAdmin, loading } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) navigate('/');
  }, [isAdmin, loading, navigate]);

  const { data: hubs, isLoading } = useQuery({
    queryKey: ['admin-hubs'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('community_hubs')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: isAdmin,
  });

  const { data: memberCounts } = useQuery({
    queryKey: ['admin-hub-member-counts'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('community_memberships')
        .select('hub_id');
      if (error) throw error;
      const counts: Record<string, number> = {};
      data?.forEach((m) => { counts[m.hub_id] = (counts[m.hub_id] || 0) + 1; });
      return counts;
    },
    enabled: isAdmin,
  });

  if (loading || isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><p className="text-muted-foreground">Loading...</p></div>;
  }
  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <Link to="/admin" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent mb-6">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-6">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
          Community Hubs ({hubs?.length ?? 0})
        </h1>

        <div className="rounded-xl border border-border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Members</TableHead>
                <TableHead>Verified</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hubs?.map((hub) => (
                <TableRow key={hub.id}>
                  <TableCell className="font-medium text-primary-foreground whitespace-nowrap">{hub.name}</TableCell>
                  <TableCell><Badge variant="outline" className="text-xs">{hub.category}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{hub.location ?? '–'}</TableCell>
                  <TableCell className="text-primary-foreground font-semibold">{memberCounts?.[hub.id] ?? 0}</TableCell>
                  <TableCell>{hub.is_verified ? <Badge className="bg-accent/20 text-accent border-accent/30">✓</Badge> : '–'}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">{new Date(hub.created_at).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
              {(!hubs || hubs.length === 0) && (
                <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-8">No hubs yet.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AdminHubs;
