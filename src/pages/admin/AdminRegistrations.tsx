import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '@/hooks/useAdmin';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const AdminRegistrations = () => {
  const { isAdmin, loading } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) navigate('/');
  }, [isAdmin, loading, navigate]);

  const { data: registrations, isLoading } = useQuery({
    queryKey: ['admin-registrations'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('challenge_registrations')
        .select('*')
        .order('registered_at', { ascending: false });
      if (error) throw error;
      return data;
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
          Challenge Registrations ({registrations?.length ?? 0})
        </h1>

        <div className="rounded-xl border border-border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Hub</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>T-Shirt</TableHead>
                <TableHead>Device</TableHead>
                <TableHead>Event Pass</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {registrations?.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-medium text-primary-foreground whitespace-nowrap">{r.full_name}</TableCell>
                  <TableCell className="text-muted-foreground">{r.email}</TableCell>
                  <TableCell className="text-muted-foreground">{r.phone}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">{r.hub_location}</TableCell>
                  <TableCell><Badge variant="outline" className="text-xs">{r.hub_category ?? '–'}</Badge></TableCell>
                  <TableCell className="text-muted-foreground">{r.gender ?? '–'}</TableCell>
                  <TableCell className="text-muted-foreground">{r.age_group ?? '–'}</TableCell>
                  <TableCell className="text-muted-foreground">{r.tshirt_size ?? '–'}</TableCell>
                  <TableCell className="text-muted-foreground">{r.tracking_device}</TableCell>
                  <TableCell>{r.includes_event_pass ? <Badge className="bg-accent/20 text-accent border-accent/30">Yes</Badge> : '–'}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">{new Date(r.registered_at).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
              {(!registrations || registrations.length === 0) && (
                <TableRow><TableCell colSpan={11} className="text-center text-muted-foreground py-8">No registrations yet.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AdminRegistrations;
