import React from 'react';
import Button from 'components/ui/Button';
import Icon from 'components/AppIcon';
import { useAuth } from '../../../contexts/AuthContext';

const SocialLogin = () => {
  const { signInWithProvider } = useAuth();

  const handleSocialLogin = async (provider) => {
    try {
      await signInWithProvider(provider);
      // Supabase OAuth will redirect; toast will display after return via AuthProvider
    } catch (e) {
      console.error('Social login error', e);
    }
  };

  const socialProviders = [
    {
      name: 'Google',
      icon: 'Chrome',
    }
  ];

  return (
    <div className="space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-card text-muted-foreground">Or continue with</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {socialProviders?.map((provider) => (
          <Button
            key={provider?.name}
            variant="outline"
            onClick={() => handleSocialLogin(provider?.name.toLowerCase())}
            className="w-full"
          >
            <Icon name={provider?.icon} size={18} className="mr-2" />
            {provider?.name}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default SocialLogin;