import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '@/components/AuthForm';
import { useAuth } from '@/hooks/useAuth';
import { useAdmin } from '@/hooks/useAdmin';
import { ShieldCheck } from '@phosphor-icons/react';

const AdminLogin = () => {
  const { user, loading } = useAuth();
  const { isAdmin, loading: adminLoading } = useAdmin();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !adminLoading && user) {
      if (isAdmin) {
        navigate('/admin');
      } else {
        // Logged in but not admin — stay on page with a message
      }
    }
  }, [user, loading, isAdmin, adminLoading, navigate]);

  if (loading || adminLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  if (user && !isAdmin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-20">
        <ShieldCheck size={48} weight="duotone" className="text-destructive mb-4" />
        <h1 className="font-display text-2xl font-bold text-foreground mb-2">Access Denied</h1>
        <p className="text-muted-foreground text-center max-w-md">
          This account does not have administrator privileges. Please contact the site owner if you believe this is an error.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-20">
      <div className="flex items-center gap-3 mb-8">
        <ShieldCheck size={36} weight="duotone" className="text-accent" />
        <h1 className="font-display text-2xl font-bold text-foreground">Admin Access</h1>
      </div>
      <p className="text-muted-foreground text-sm mb-6 text-center max-w-sm">
        This login is for authorised administrators only.
      </p>
      <AuthForm onSuccess={() => navigate('/admin')} defaultMode="login" />
    </div>
  );
};

export default AdminLogin;
