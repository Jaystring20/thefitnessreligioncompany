import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAdmin } from '@/hooks/useAdmin';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Users, ClipboardList, Building2, Mail, FileText, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const AdminDashboard = () => {
  const { isAdmin, loading } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) navigate('/');
  }, [isAdmin, loading, navigate]);

  const { data: regCount } = useQuery({
    queryKey: ['admin-reg-count'],
    queryFn: async () => {
      const { count } = await supabase.from('challenge_registrations').select('*', { count: 'exact', head: true });
      return count ?? 0;
    },
    enabled: isAdmin,
  });

  const { data: hubCount } = useQuery({
    queryKey: ['admin-hub-count'],
    queryFn: async () => {
      const { count } = await supabase.from('community_hubs').select('*', { count: 'exact', head: true });
      return count ?? 0;
    },
    enabled: isAdmin,
  });

  const { data: profileCount } = useQuery({
    queryKey: ['admin-profile-count'],
    queryFn: async () => {
      const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true });
      return count ?? 0;
    },
    enabled: isAdmin,
  });

  const { data: contactCount } = useQuery({
    queryKey: ['admin-contact-count'],
    queryFn: async () => {
      const { count } = await supabase.from('contact_submissions').select('*', { count: 'exact', head: true });
      return count ?? 0;
    },
    enabled: isAdmin,
  });

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background"><p className="text-muted-foreground">Loading...</p></div>;
  }
  if (!isAdmin) return null;

  const cards = [
    { title: 'Challenge Registrations', count: regCount, icon: ClipboardList, href: '/admin/registrations', color: 'text-accent', external: false },
    { title: 'Community Hubs', count: hubCount, icon: Building2, href: '/admin/hubs', color: 'text-secondary', external: false },
    { title: 'Users', count: profileCount, icon: Users, href: '/admin/users', color: 'text-foreground', external: false },
    { title: 'Contact Messages', count: contactCount, icon: Mail, href: '/admin/contacts', color: 'text-accent', external: false },
    { title: 'Content Manager', count: null, icon: FileText, href: '/admin/content', color: 'text-secondary', external: false },
    { title: 'Content Studio', count: null, icon: ExternalLink, href: 'https://4r26covg.sanity.studio', color: 'text-primary', external: true },
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">Super Admin</h1>
        <p className="text-muted-foreground mb-8">Manage all platform activity from one place.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {cards.map((card) => {
            const cardContent = (
              <Card className="bg-card border-border hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/10 cursor-pointer">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{card.title}</CardTitle>
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-foreground">
                    {card.external ? 'Open →' : card.count !== null ? (card.count ?? '–') : 'Edit →'}
                  </div>
                  {card.external && <p className="text-xs text-muted-foreground mt-1">Sanity Studio (new tab)</p>}
                </CardContent>
              </Card>
            );

            return card.external ? (
              <a key={card.href} href={card.href} target="_blank" rel="noopener noreferrer">
                {cardContent}
              </a>
            ) : (
              <Link key={card.href} to={card.href}>
                {cardContent}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
