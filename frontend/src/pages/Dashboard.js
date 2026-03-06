import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { GET_MY_WISHLISTS } from '../apollo/queries';
import { CREATE_WISHLIST, DELETE_WISHLIST } from '../apollo/mutations';
import { toast } from 'sonner';
import { Plus, Gift, Lock, Users, Globe, Trash2, Eye, LogOut } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import Sidebar from '../components/Sidebar';

function Dashboard({ user }) {
  const navigate = useNavigate();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newWishlist, setNewWishlist] = useState({
    title: '',
    description: '',
    visibility: 'FRIENDS',
  });

  const { data, loading, refetch } = useQuery(GET_MY_WISHLISTS);
  const [createWishlist, { loading: creating }] = useMutation(CREATE_WISHLIST);
  const [deleteWishlist] = useMutation(DELETE_WISHLIST);

  const handleCreateWishlist = async (e) => {
    e.preventDefault();
    try {
      await createWishlist({
        variables: { input: newWishlist },
      });
      toast.success('Wishlist created!');
      setIsCreateModalOpen(false);
      setNewWishlist({ title: '', description: '', visibility: 'FRIENDS' });
      refetch();
    } catch (error) {
      toast.error(error.message || 'Failed to create wishlist');
    }
  };

  const handleDeleteWishlist = async (id, title) => {
    if (window.confirm(`Delete "${title}"?`)) {
      try {
        await deleteWishlist({ variables: { id } });
        toast.success('Wishlist deleted');
        refetch();
      } catch (error) {
        toast.error('Failed to delete wishlist');
      }
    }
  };

  const getVisibilityIcon = (visibility) => {
    switch (visibility) {
      case 'PRIVATE':
        return <Lock className="w-4 h-4" />;
      case 'PUBLIC':
        return <Globe className="w-4 h-4" />;
      default:
        return <Users className="w-4 h-4" />;
    }
  };

  const wishlists = data?.getMyWishlists || [];

  return (
    <div className="flex min-h-screen bg-background-subtle">
      <Sidebar user={user} currentPage="dashboard" />

      <div className="flex-1 lg:ml-64">
        <div className="max-w-7xl mx-auto p-6 lg:p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-4xl font-bold text-text-primary mb-2">My Wishlists</h1>
              <p className="text-text-secondary">Create and manage your wishlists</p>
            </div>

            <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
              <DialogTrigger asChild>
                <Button
                  className="bg-primary hover:bg-primary-hover text-white rounded-full gap-2 px-6 py-6 font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  data-testid="create-wishlist-button"
                >
                  <Plus className="w-5 h-5" />
                  Create Wishlist
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-white" data-testid="create-wishlist-modal">
                <DialogHeader>
                  <DialogTitle className="font-display text-2xl">Create New Wishlist</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleCreateWishlist} className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="title">Wishlist Title</Label>
                    <Input
                      id="title"
                      required
                      value={newWishlist.title}
                      onChange={(e) => setNewWishlist({ ...newWishlist, title: e.target.value })}
                      placeholder="e.g., Birthday 2026"
                      className="mt-1"
                      data-testid="wishlist-title-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="description">Description (optional)</Label>
                    <Input
                      id="description"
                      value={newWishlist.description}
                      onChange={(e) => setNewWishlist({ ...newWishlist, description: e.target.value })}
                      placeholder="Add a description"
                      className="mt-1"
                      data-testid="wishlist-description-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="visibility">Visibility</Label>
                    <Select
                      value={newWishlist.visibility}
                      onValueChange={(value) => setNewWishlist({ ...newWishlist, visibility: value })}
                    >
                      <SelectTrigger className="mt-1" data-testid="visibility-select">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PRIVATE">Private (Only me)</SelectItem>
                        <SelectItem value="FRIENDS">Friends</SelectItem>
                        <SelectItem value="PUBLIC">Public (Anyone)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    type="submit"
                    disabled={creating}
                    className="w-full bg-primary hover:bg-primary-hover text-white rounded-full"
                    data-testid="submit-wishlist"
                  >
                    {creating ? 'Creating...' : 'Create Wishlist'}
                  </Button>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          ) : wishlists.length === 0 ? (
            <Card className="p-12 text-center border-border bg-white" data-testid="empty-state">
              <Gift className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">
                No wishlists yet
              </h3>
              <p className="text-text-secondary mb-6">Create your first wishlist to get started</p>
              <Button
                onClick={() => setIsCreateModalOpen(true)}
                className="bg-primary hover:bg-primary-hover text-white rounded-full"
                data-testid="create-first-wishlist"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Wishlist
              </Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="wishlists-grid">
              {wishlists.map((wishlist) => (
                <Card
                  key={wishlist.id}
                  className="group p-6 border-border bg-white hover:shadow-card-hover transition-all duration-300 cursor-pointer hover:border-primary/50"
                  data-testid={`wishlist-card-${wishlist.id}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-display text-xl font-bold text-text-primary mb-1 group-hover:text-primary transition-colors">
                        {wishlist.title}
                      </h3>
                      {wishlist.description && (
                        <p className="text-sm text-text-secondary line-clamp-2">{wishlist.description}</p>
                      )}
                    </div>
                    <div className="text-text-tertiary" title={wishlist.visibility}>
                      {getVisibilityIcon(wishlist.visibility)}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-text-secondary">
                      {wishlist.items.length} {wishlist.items.length === 1 ? 'item' : 'items'}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => navigate(`/wishlist/${wishlist.id}`)}
                      className="flex-1 bg-primary hover:bg-primary-hover text-white rounded-full"
                      size="sm"
                      data-testid={`view-wishlist-${wishlist.id}`}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View
                    </Button>
                    <Button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteWishlist(wishlist.id, wishlist.title);
                      }}
                      variant="outline"
                      className="rounded-full border-border hover:bg-status-error hover:text-white hover:border-status-error"
                      size="sm"
                      data-testid={`delete-wishlist-${wishlist.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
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

export default Dashboard;
