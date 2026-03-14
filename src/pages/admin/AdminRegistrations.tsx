import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAdmin } from '@/hooks/useAdmin';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { ArrowLeft, Search, Mail, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';

const STATUS_OPTIONS = [
  { value: 'registered', label: 'Registered', color: 'bg-muted text-muted-foreground' },
  { value: 'app_downloaded', label: 'App Downloaded', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  { value: 'challenge_joined', label: 'Challenge Joined', color: 'bg-amber-500/20 text-amber-400 border-amber-500/30' },
  { value: 'active', label: 'Active', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
];

function getStatusBadge(status: string) {
  const opt = STATUS_OPTIONS.find((s) => s.value === status) ?? STATUS_OPTIONS[0];
  return <Badge className={`${opt.color} text-xs`}>{opt.label}</Badge>;
}

const AdminRegistrations = () => {
  const { isAdmin, loading } = useAdmin();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, any>>({});
  const [sendingEmailId, setSendingEmailId] = useState<string | null>(null);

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

  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Record<string, any> }) => {
      const { error } = await supabase
        .from('challenge_registrations')
        .update(updates)
        .eq('id', id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-registrations'] });
      toast({ title: 'Updated', description: 'Registration updated successfully.' });
      setEditingId(null);
      setEditValues({});
    },
    onError: (err: any) => {
      toast({ title: 'Error', description: err.message, variant: 'destructive' });
    },
  });

  const startEditing = (reg: any) => {
    setEditingId(reg.id);
    setEditValues({
      onboarding_status: reg.onboarding_status ?? 'registered',
      hub_location: reg.hub_location,
      tshirt_size: reg.tshirt_size ?? '',
      admin_notes: reg.admin_notes ?? '',
    });
  };

  const saveEditing = () => {
    if (!editingId) return;
    updateMutation.mutate({ id: editingId, updates: editValues });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditValues({});
  };

  const sendOnboardingEmail = async (registrationId: string) => {
    setSendingEmailId(registrationId);
    try {
      const { data, error } = await supabase.functions.invoke('send-onboarding-email', {
        body: { registration_id: registrationId },
      });
      if (error) throw error;
      toast({ title: 'Email Sent', description: 'Onboarding email sent successfully.' });
    } catch (err: any) {
      toast({ title: 'Email Failed', description: err.message, variant: 'destructive' });
    } finally {
      setSendingEmailId(null);
    }
  };

  const filtered = registrations?.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      r.full_name.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q) ||
      (r.hub_location ?? '').toLowerCase().includes(q)
    );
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

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Challenge Registrations ({filtered?.length ?? 0})
          </h1>
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search name, email, hub…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        <div className="rounded-xl border border-border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Hub</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>T-Shirt</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered?.map((r) => {
                const isEditing = editingId === r.id;
                return (
                  <TableRow key={r.id}>
                    <TableCell className="font-medium text-foreground whitespace-nowrap">{r.full_name}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{r.email}</TableCell>
                    <TableCell className="text-muted-foreground">{r.phone}</TableCell>

                    {/* Status */}
                    <TableCell>
                      {isEditing ? (
                        <Select value={editValues.onboarding_status} onValueChange={(v) => setEditValues((p: Record<string, any>) => ({ ...p, onboarding_status: v }))}>
                          <SelectTrigger className="w-36 h-8 text-xs"><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {STATUS_OPTIONS.map((s) => (
                              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        getStatusBadge(r.onboarding_status ?? 'registered')
                      )}
                    </TableCell>

                    {/* Hub */}
                    <TableCell>
                      {isEditing ? (
                        <Input
                          value={editValues.hub_location}
                          onChange={(e) => setEditValues((p: Record<string, any>) => ({ ...p, hub_location: e.target.value }))}
                          className="w-40 h-8 text-xs"
                        />
                      ) : (
                        <span className="text-muted-foreground whitespace-nowrap">{r.hub_location}</span>
                      )}
                    </TableCell>

                    <TableCell><Badge variant="outline" className="text-xs">{r.hub_category ?? '–'}</Badge></TableCell>
                    <TableCell className="text-muted-foreground">{r.gender ?? '–'}</TableCell>
                    <TableCell className="text-muted-foreground">{r.age_group ?? '–'}</TableCell>

                    {/* T-Shirt */}
                    <TableCell>
                      {isEditing ? (
                        <Input
                          value={editValues.tshirt_size}
                          onChange={(e) => setEditValues((p: Record<string, any>) => ({ ...p, tshirt_size: e.target.value }))}
                          className="w-20 h-8 text-xs"
                        />
                      ) : (
                        <span className="text-muted-foreground">{r.tshirt_size ?? '–'}</span>
                      )}
                    </TableCell>

                    {/* Notes */}
                    <TableCell>
                      {isEditing ? (
                        <Textarea
                          value={editValues.admin_notes}
                          onChange={(e) => setEditValues((p: Record<string, any>) => ({ ...p, admin_notes: e.target.value }))}
                          className="w-48 h-16 text-xs"
                          placeholder="Add notes…"
                        />
                      ) : (
                        <span className="text-muted-foreground text-xs max-w-[200px] truncate block">{r.admin_notes ?? '–'}</span>
                      )}
                    </TableCell>

                    <TableCell className="text-muted-foreground whitespace-nowrap">{new Date(r.registered_at).toLocaleDateString()}</TableCell>

                    {/* Actions */}
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {isEditing ? (
                          <>
                            <Button size="sm" variant="default" className="h-7 text-xs" onClick={saveEditing} disabled={updateMutation.isPending}>
                              Save
                            </Button>
                            <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={cancelEditing}>
                              Cancel
                            </Button>
                          </>
                        ) : (
                          <>
                            <Button size="sm" variant="outline" className="h-7 text-xs" onClick={() => startEditing(r)}>
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 text-xs"
                              onClick={() => sendOnboardingEmail(r.id)}
                              disabled={sendingEmailId === r.id}
                            >
                              {sendingEmailId === r.id ? <Loader2 size={14} className="animate-spin" /> : <Mail size={14} />}
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
              {(!filtered || filtered.length === 0) && (
                <TableRow><TableCell colSpan={12} className="text-center text-muted-foreground py-8">No registrations found.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default AdminRegistrations;
