import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_ACTIVITY_FEED } from '../apollo/queries';
import { Gift, Heart, ShoppingBag, UserPlus } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import Sidebar from '../components/Sidebar';

function ActivityFeed({ user }) {
  const { data, loading } = useQuery(GET_ACTIVITY_FEED, {
    variables: { limit: 50 },
  });

  const getActivityIcon = (eventType) => {
    switch (eventType) {
      case 'user_created_wishlist':
        return <Gift className="w-5 h-5 text-primary" />;
      case 'user_added_item':
        return <Heart className="w-5 h-5 text-accent-love" />;
      case 'friend_purchased_item':
        return <ShoppingBag className="w-5 h-5 text-status-success" />;
      default:
        return <UserPlus className="w-5 h-5 text-text-secondary" />;
    }
  };

  const getActivityMessage = (activity) => {
    const metadata = activity.metadata;
    switch (activity.eventType) {
      case 'user_created_wishlist':
        return (
          <>
            <span className="font-semibold">{activity.user.name}</span> created wishlist{' '}
            <span className="font-semibold">"{metadata.title}"</span>
          </>
        );
      case 'user_added_item':
        return (
          <>
            <span className="font-semibold">{activity.user.name}</span> added{' '}
            <span className="font-semibold">{metadata.productName}</span> to{' '}
            <span className="font-semibold">"{metadata.wishlistTitle}"</span>
          </>
        );
      case 'friend_purchased_item':
        return (
          <>
            Someone purchased <span className="font-semibold">{metadata.productName}</span> from your wishlist!
          </>
        );
      default:
        return <span>New activity</span>;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const activities = data?.getActivityFeed || [];

  return (
    <div className="flex min-h-screen bg-background-subtle">
      <Sidebar user={user} currentPage="activity" />

      <div className="flex-1 lg:ml-64 pb-20 lg:pb-0">
        <div className="max-w-4xl mx-auto p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-text-primary mb-2">Activity Feed</h1>
            <p className="text-text-secondary">See what your friends are up to</p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : activities.length === 0 ? (
            <Card className="p-12 text-center border-border bg-white" data-testid="empty-activity-state">
              <ShoppingBag className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">
                No activity yet
              </h3>
              <p className="text-text-secondary">
                Add friends and create wishlists to see activity here
              </p>
            </Card>
          ) : (
            <div className="space-y-3" data-testid="activity-feed-list">
              {activities.map((activity) => (
                <Card
                  key={activity.id}
                  className="p-5 border-border bg-white hover:shadow-card-hover transition-shadow duration-200"
                  data-testid={`activity-${activity.id}`}
                >
                  <div className="flex items-start gap-4">
                    <Avatar className="w-12 h-12 flex-shrink-0">
                      <AvatarImage src={activity.user.avatar} />
                      <AvatarFallback className="bg-primary text-white">
                        {activity.user.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-text-primary mb-1">
                        {getActivityMessage(activity)}
                      </p>
                      <p className="text-sm text-text-tertiary">
                        {formatDate(activity.createdAt)}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.eventType)}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ActivityFeed;
