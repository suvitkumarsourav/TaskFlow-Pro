import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import api from '@/lib/axios';
import { toast } from 'sonner';

const Billing = () => {
  const { user, refreshUser } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      const response = await api.post('/stripe/create-checkout-session');
      window.location.href = response.data.url;
    } catch (error) {
      toast.error('Failed to create checkout session');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Billing & Subscription</h1>
          <p className="text-muted-foreground">Manage your subscription and billing information</p>
        </div>

        <div className="mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold mb-1">Current Plan</h2>
                <p className="text-muted-foreground">
                  {user?.subscriptionStatus === 'active' 
                    ? 'You are on the Premium plan' 
                    : 'You are on the Free plan'}
                </p>
              </div>
              <Badge className={user?.subscriptionStatus === 'active' ? 'bg-green-500' : 'bg-gray-500'}>
                {user?.subscriptionStatus === 'active' ? 'Premium' : 'Free'}
              </Badge>
            </div>
          </Card>
        </div>

        {user?.subscriptionStatus !== 'active' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-8">
              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold mb-2">TaskFlow Pro Premium</h2>
                <div className="flex items-baseline justify-center gap-2 mb-4">
                  <span className="text-5xl font-bold">$19.99</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-muted-foreground">
                  Unlock all premium features and boost your productivity
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span>Unlimited tasks and projects</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span>Advanced task filtering and search</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span>Priority support</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span>Team collaboration features</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <span>Analytics and insights</span>
                </div>
              </div>

              <Button
                onClick={handleSubscribe}
                disabled={loading}
                className="w-full bg-gradient-primary hover:opacity-90 transition-opacity shadow-strong"
                size="lg"
              >
                {loading ? 'Loading...' : 'Upgrade to Premium'}
              </Button>
            </Card>
          </div>
        )}

        {user?.subscriptionStatus === 'active' && (
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 text-center">
              <div className="h-16 w-16 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4">
                <Check className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">You're all set!</h2>
              <p className="text-muted-foreground mb-6">
                You have access to all premium features. To manage your subscription or billing details, 
                please visit your Stripe customer portal.
              </p>
              <Button variant="outline">
                Manage Subscription
              </Button>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
};

export default Billing;
