import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { LOGIN, SIGNUP } from '../apollo/mutations';
import { toast } from 'sonner';
import { Gift, Heart, Users, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';

function AuthPage({ onAuth }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [login, { loading: loginLoading }] = useMutation(LOGIN);
  const [signup, { loading: signupLoading }] = useMutation(SIGNUP);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isLogin) {
        const { data } = await login({
          variables: {
            input: {
              email: formData.email,
              password: formData.password,
            },
          },
        });

        localStorage.setItem('accessToken', data.login.accessToken);
        localStorage.setItem('refreshToken', data.login.refreshToken);
        toast.success('Welcome back!');
        onAuth();
      } else {
        const { data } = await signup({
          variables: {
            input: {
              name: formData.name,
              email: formData.email,
              password: formData.password,
            },
          },
        });

        localStorage.setItem('accessToken', data.signup.accessToken);
        localStorage.setItem('refreshToken', data.signup.refreshToken);
        toast.success('Account created successfully!');
        onAuth();
      }
    } catch (error) {
      toast.error(error.message || 'Authentication failed');
    }
  };

  const loading = loginLoading || signupLoading;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background-subtle to-primary/5 flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-hover"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent-gift rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center text-white px-12 w-full">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <Gift className="w-12 h-12" />
              <h1 className="font-display text-5xl font-bold">GiftMe</h1>
            </div>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              The social wishlist platform that helps you share what you love and avoid duplicate gifts.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <p className="text-white/80">Create wishlists for any occasion</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <p className="text-white/80">Share with friends and family</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <p className="text-white/80">Never get duplicate gifts again</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8 bg-white border-border shadow-card-hover">
          <div className="mb-8 text-center lg:hidden">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Gift className="w-8 h-8 text-primary" />
              <h1 className="font-display text-3xl font-bold text-text-primary">GiftMe</h1>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-2">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-text-secondary">
              {isLogin ? 'Sign in to your account' : 'Start sharing your wishlists today'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" data-testid="auth-form">
            {!isLogin && (
              <div>
                <Label htmlFor="name" className="text-text-primary">Name</Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1"
                  placeholder="Enter your name"
                  data-testid="name-input"
                />
              </div>
            )}
            <div>
              <Label htmlFor="email" className="text-text-primary">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="mt-1"
                placeholder="you@example.com"
                data-testid="email-input"
              />
            </div>
            <div>
              <Label htmlFor="password" className="text-text-primary">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="mt-1"
                placeholder="Enter password"
                data-testid="password-input"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary-hover text-white rounded-full py-6 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
              disabled={loading}
              data-testid="submit-button"
            >
              {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-text-secondary hover:text-primary transition-colors"
              data-testid="toggle-auth-mode"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default AuthPage;
