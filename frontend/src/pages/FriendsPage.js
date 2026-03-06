import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { GET_MY_FRIENDS, GET_PENDING_FRIEND_REQUESTS, GET_FRIEND_WISHLISTS } from '../apollo/queries';
import { SEND_FRIEND_REQUEST, ACCEPT_FRIEND_REQUEST, REJECT_FRIEND_REQUEST } from '../apollo/mutations';
import { toast } from 'sonner';
import { UserPlus, Check, X, Eye, Users as UsersIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import Sidebar from '../components/Sidebar';

function FriendsPage({ user }) {
  const navigate = useNavigate();
  const [friendEmail, setFriendEmail] = useState('');

  const { data: friendsData, loading: friendsLoading, refetch: refetchFriends } = useQuery(GET_MY_FRIENDS);
  const { data: requestsData, loading: requestsLoading, refetch: refetchRequests } = useQuery(GET_PENDING_FRIEND_REQUESTS);
  const { data: wishlistsData, loading: wishlistsLoading, refetch: refetchWishlists } = useQuery(GET_FRIEND_WISHLISTS);

  const [sendRequest, { loading: sending }] = useMutation(SEND_FRIEND_REQUEST);
  const [acceptRequest] = useMutation(ACCEPT_FRIEND_REQUEST);
  const [rejectRequest] = useMutation(REJECT_FRIEND_REQUEST);

  const handleSendRequest = async (e) => {
    e.preventDefault();
    if (!friendEmail) return;

    try {
      await sendRequest({ variables: { friendEmail } });
      toast.success('Friend request sent!');
      setFriendEmail('');
    } catch (error) {
      toast.error(error.message || 'Failed to send request');
    }
  };

  const handleAcceptRequest = async (friendshipId) => {
    try {
      await acceptRequest({ variables: { friendshipId } });
      toast.success('Friend request accepted!');
      refetchRequests();
      refetchFriends();
      refetchWishlists();
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  const handleRejectRequest = async (friendshipId) => {
    try {
      await rejectRequest({ variables: { friendshipId } });
      toast.success('Friend request rejected');
      refetchRequests();
    } catch (error) {
      toast.error('Failed to reject request');
    }
  };

  const friends = friendsData?.getMyFriends || [];
  const requests = requestsData?.getPendingFriendRequests || [];
  const friendWishlists = wishlistsData?.getFriendWishlists || [];

  return (
    <div className="flex min-h-screen bg-background-subtle">
      <Sidebar user={user} currentPage="friends" />

      <div className="flex-1 lg:ml-64 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-text-primary mb-2">Friends</h1>
            <p className="text-text-secondary">Connect with friends to share wishlists</p>
          </div>

          <Card className="p-6 mb-8 border-border bg-white">
            <h2 className="font-display text-xl font-bold text-text-primary mb-4">Add Friend</h2>
            <form onSubmit={handleSendRequest} className="flex gap-3" data-testid="add-friend-form">
              <Input
                type="email"
                value={friendEmail}
                onChange={(e) => setFriendEmail(e.target.value)}
                placeholder="Enter friend's email"
                className="flex-1"
                data-testid="friend-email-input"
              />
              <Button
                type="submit"
                disabled={sending || !friendEmail}
                className="bg-primary hover:bg-primary-hover text-white rounded-full gap-2 px-6"
                data-testid="send-request-button"
              >
                <UserPlus className="w-5 h-5" />
                {sending ? 'Sending...' : 'Send Request'}
              </Button>
            </form>
          </Card>

          {requests.length > 0 && (
            <div className="mb-8">
              <h2 className="font-display text-2xl font-bold text-text-primary mb-4">Pending Requests</h2>
              <div className="space-y-3" data-testid="pending-requests-list">
                {requests.map((request) => (
                  <Card key={request.id} className="p-4 border-border bg-white flex items-center justify-between" data-testid={`request-${request.id}`}>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={request.user.avatar} />
                        <AvatarFallback className="bg-primary text-white">
                          {request.user.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-text-primary">{request.user.name}</p>
                        <p className="text-sm text-text-secondary">{request.user.email}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleAcceptRequest(request.id)}
                        size="sm"
                        className="bg-status-success hover:bg-status-success/90 text-white rounded-full"
                        data-testid={`accept-${request.id}`}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Accept
                      </Button>
                      <Button
                        onClick={() => handleRejectRequest(request.id)}
                        size="sm"
                        variant="outline"
                        className="rounded-full border-border hover:bg-status-error hover:text-white"
                        data-testid={`reject-${request.id}`}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-text-primary mb-4">
              My Friends ({friends.length})
            </h2>
            {friendsLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : friends.length === 0 ? (
              <Card className="p-8 text-center border-border bg-white" data-testid="no-friends-state">
                <UsersIcon className="w-12 h-12 text-text-tertiary mx-auto mb-3" />
                <p className="text-text-secondary">No friends yet. Send friend requests to get started!</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="friends-grid">
                {friends.map((friend) => (
                  <Card key={friend.id} className="p-4 border-border bg-white" data-testid={`friend-${friend.id}`}>
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={friend.avatar} />
                        <AvatarFallback className="bg-primary text-white">
                          {friend.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-text-primary truncate">{friend.name}</p>
                        <p className="text-sm text-text-secondary truncate">{friend.email}</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-text-primary mb-4">
              Friends' Wishlists
            </h2>
            {wishlistsLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              </div>
            ) : friendWishlists.length === 0 ? (
              <Card className="p-8 text-center border-border bg-white" data-testid="no-wishlists-state">
                <p className="text-text-secondary">No wishlists from friends yet</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="friend-wishlists-grid">
                {friendWishlists.map((wishlist) => (
                  <Card
                    key={wishlist.id}
                    className="group p-6 border-border bg-white hover:shadow-card-hover transition-all duration-300 cursor-pointer"
                    data-testid={`wishlist-${wishlist.id}`}
                  >
                    <div className="flex items-start gap-3 mb-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={wishlist.user.avatar} />
                        <AvatarFallback className="bg-primary text-white">
                          {wishlist.user.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-lg font-bold text-text-primary group-hover:text-primary transition-colors">
                          {wishlist.title}
                        </h3>
                        <p className="text-sm text-text-secondary">{wishlist.user.name}</p>
                      </div>
                    </div>
                    {wishlist.description && (
                      <p className="text-sm text-text-secondary mb-4 line-clamp-2">
                        {wishlist.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-text-tertiary">
                        {wishlist.items.length} {wishlist.items.length === 1 ? 'item' : 'items'}
                      </span>
                      <Button
                        onClick={() => navigate(`/wishlist/${wishlist.id}`)}
                        size="sm"
                        className="bg-primary hover:bg-primary-hover text-white rounded-full"
                        data-testid={`view-wishlist-${wishlist.id}`}
                      >
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FriendsPage;
