import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '@/components/AuthForm';
import { useAuth } from '@/hooks/useAuth';
import fitnessReligionLogo from '@/assets/logos/fitness-religion-logo-new.png';

const Auth = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/community');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4 py-20">
      <img
        src={fitnessReligionLogo}
        alt="Fitness Religion"
        className="h-16 mb-8"
        style={{ mixBlendMode: 'screen' }}
      />
      <AuthForm onSuccess={() => navigate('/community')} defaultMode="signup" />
    </div>
  );
};

export default Auth;
