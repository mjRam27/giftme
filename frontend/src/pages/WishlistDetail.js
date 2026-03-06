import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_WISHLIST, EXTRACT_PRODUCT_METADATA } from '../apollo/queries';
import { ADD_ITEM, DELETE_ITEM, MARK_ITEM_PURCHASED } from '../apollo/mutations';
import { toast } from 'sonner';
import { ArrowLeft, Plus, ExternalLink, Trash2, ShoppingBag, Link as LinkIcon } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import Sidebar from '../components/Sidebar';

function WishlistDetail({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newItem, setNewItem] = useState({
    productName: '',
    productUrl: '',
    productImage: '',
    price: '',
    currency: 'USD',
    description: '',
  });
  const [extracting, setExtracting] = useState(false);

  const { data, loading, refetch } = useQuery(GET_WISHLIST, {
    variables: { id },
  });

  const [addItem, { loading: adding }] = useMutation(ADD_ITEM);
  const [deleteItem] = useMutation(DELETE_ITEM);
  const [markPurchased] = useMutation(MARK_ITEM_PURCHASED);
  const [extractMetadata] = useMutation(EXTRACT_PRODUCT_METADATA);

  const handleExtractUrl = async () => {
    if (!newItem.productUrl) {
      toast.error('Please enter a product URL');
      return;
    }

    setExtracting(true);
    try {
      const { data } = await extractMetadata({
        variables: { input: { url: newItem.productUrl } },
      });

      const metadata = data.extractProductMetadata;
      setNewItem({
        ...newItem,
        productName: metadata.title || newItem.productName,
        productImage: metadata.image || newItem.productImage,
        price: metadata.price ? metadata.price.toString() : newItem.price,
        currency: metadata.currency || newItem.currency,
        description: metadata.description || newItem.description,
      });
      toast.success('Product info extracted!');
    } catch (error) {
      toast.error('Could not extract product info');
    } finally {
      setExtracting(false);
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    try {
      await addItem({
        variables: {
          input: {
            wishlistId: id,
            productName: newItem.productName,
            productUrl: newItem.productUrl || null,
            productImage: newItem.productImage || null,
            price: newItem.price ? parseFloat(newItem.price) : null,
            currency: newItem.currency,
            description: newItem.description || null,
          },
        },
      });
      toast.success('Item added!');
      setIsAddModalOpen(false);
      setNewItem({
        productName: '',
        productUrl: '',
        productImage: '',
        price: '',
        currency: 'USD',
        description: '',
      });
      refetch();
    } catch (error) {
      toast.error(error.message || 'Failed to add item');
    }
  };

  const handleDeleteItem = async (itemId, productName) => {
    if (window.confirm(`Delete "${productName}"?`)) {
      try {
        await deleteItem({ variables: { id: itemId } });
        toast.success('Item removed');
        refetch();
      } catch (error) {
        toast.error('Failed to delete item');
      }
    }
  };

  const handleMarkPurchased = async (itemId, productName) => {
    try {
      await markPurchased({ variables: { id: itemId } });
      toast.success(`"${productName}" marked as purchased!`);
      refetch();
    } catch (error) {
      toast.error('Failed to mark as purchased');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-subtle">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const wishlist = data?.getWishlist;
  const isOwner = wishlist?.user?.id === user?.id;

  return (
    <div className="flex min-h-screen bg-background-subtle">
      <Sidebar user={user} />

      <div className="flex-1 lg:ml-64 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto p-6 lg:p-8">
          <div className="mb-6">
            <Button
              onClick={() => navigate('/dashboard')}
              variant="ghost"
              className="gap-2 mb-4 hover:bg-surface-hover rounded-full"
              data-testid="back-button"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Wishlists
            </Button>

            <div className="flex items-start justify-between">
              <div>
                <h1 className="font-display text-4xl font-bold text-text-primary mb-2">
                  {wishlist?.title}
                </h1>
                {wishlist?.description && (
                  <p className="text-text-secondary">{wishlist.description}</p>
                )}
                <p className="text-sm text-text-tertiary mt-2">
                  By {wishlist?.user?.name} • {wishlist?.items?.length || 0} items
                </p>
              </div>

              {isOwner && (
                <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                  <DialogTrigger asChild>
                    <Button
                      className="bg-primary hover:bg-primary-hover text-white rounded-full gap-2 px-6 py-6"
                      data-testid="add-item-button"
                    >
                      <Plus className="w-5 h-5" />
                      Add Item
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-white max-w-lg" data-testid="add-item-modal">
                    <DialogHeader>
                      <DialogTitle className="font-display text-2xl">Add Item to Wishlist</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleAddItem} className="space-y-4 mt-4">
                      <div>
                        <Label htmlFor="productUrl">Product URL (optional)</Label>
                        <div className="flex gap-2 mt-1">
                          <Input
                            id="productUrl"
                            value={newItem.productUrl}
                            onChange={(e) => setNewItem({ ...newItem, productUrl: e.target.value })}
                            placeholder="https://example.com/product"
                            data-testid="product-url-input"
                          />
                          <Button
                            type="button"
                            onClick={handleExtractUrl}
                            disabled={extracting || !newItem.productUrl}
                            variant="outline"
                            className="rounded-full"
                            data-testid="extract-button"
                          >
                            <LinkIcon className="w-4 h-4" />
                          </Button>
                        </div>
                        <p className="text-xs text-text-tertiary mt-1">Paste a product link to auto-fill details</p>
                      </div>
                      <div>
                        <Label htmlFor="productName">Product Name *</Label>
                        <Input
                          id="productName"
                          required
                          value={newItem.productName}
                          onChange={(e) => setNewItem({ ...newItem, productName: e.target.value })}
                          placeholder="e.g., Nike Air Max"
                          className="mt-1"
                          data-testid="product-name-input"
                        />
                      </div>
                      <div>
                        <Label htmlFor="productImage">Image URL (optional)</Label>
                        <Input
                          id="productImage"
                          value={newItem.productImage}
                          onChange={(e) => setNewItem({ ...newItem, productImage: e.target.value })}
                          placeholder="https://example.com/image.jpg"
                          className="mt-1"
                          data-testid="product-image-input"
                        />
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <Label htmlFor="price">Price (optional)</Label>
                          <Input
                            id="price"
                            type="number"
                            step="0.01"
                            value={newItem.price}
                            onChange={(e) => setNewItem({ ...newItem, price: e.target.value })}
                            placeholder="99.99"
                            className="mt-1"
                            data-testid="price-input"
                          />
                        </div>
                        <div className="w-24">
                          <Label htmlFor="currency">Currency</Label>
                          <Input
                            id="currency"
                            value={newItem.currency}
                            onChange={(e) => setNewItem({ ...newItem, currency: e.target.value })}
                            placeholder="USD"
                            className="mt-1"
                            data-testid="currency-input"
                          />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="description">Notes (optional)</Label>
                        <Input
                          id="description"
                          value={newItem.description}
                          onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                          placeholder="Size, color, etc."
                          className="mt-1"
                          data-testid="description-input"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={adding}
                        className="w-full bg-primary hover:bg-primary-hover text-white rounded-full"
                        data-testid="submit-item"
                      >
                        {adding ? 'Adding...' : 'Add to Wishlist'}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </div>

          {wishlist?.items?.length === 0 ? (
            <Card className="p-12 text-center border-border bg-white" data-testid="empty-items-state">
              <ShoppingBag className="w-16 h-16 text-text-tertiary mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-text-primary mb-2">
                No items yet
              </h3>
              <p className="text-text-secondary mb-6">Start adding items to your wishlist</p>
              {isOwner && (
                <Button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-primary hover:bg-primary-hover text-white rounded-full"
                  data-testid="add-first-item"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Your First Item
                </Button>
              )}
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="items-grid">
              {wishlist?.items?.map((item) => (
                <Card
                  key={item.id}
                  className={`group border-border bg-white overflow-hidden hover:shadow-card-hover transition-all duration-300 ${
                    item.isPurchased ? 'opacity-60' : ''
                  }`}
                  data-testid={`item-card-${item.id}`}
                >
                  {item.productImage && (
                    <div className="aspect-square overflow-hidden bg-background-subtle">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-display font-bold text-text-primary mb-2 line-clamp-2">
                      {item.productName}
                    </h3>
                    {item.price && (
                      <p className="text-lg font-semibold text-primary mb-2">
                        {item.currency} {item.price}
                      </p>
                    )}
                    {item.description && (
                      <p className="text-sm text-text-secondary mb-3 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    
                    {item.isPurchased && (
                      <div className="bg-status-success/10 text-status-success px-3 py-1 rounded-full text-xs font-medium mb-3">
                        Purchased
                      </div>
                    )}

                    <div className="flex gap-2">
                      {item.productUrl && (
                        <Button
                          onClick={() => window.open(item.productUrl, '_blank')}
                          variant="outline"
                          size="sm"
                          className="flex-1 rounded-full border-border"
                          data-testid={`view-product-${item.id}`}
                        >
                          <ExternalLink className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      )}
                      {isOwner ? (
                        <Button
                          onClick={() => handleDeleteItem(item.id, item.productName)}
                          variant="outline"
                          size="sm"
                          className="rounded-full border-border hover:bg-status-error hover:text-white"
                          data-testid={`delete-item-${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      ) : (
                        !item.isPurchased && (
                          <Button
                            onClick={() => handleMarkPurchased(item.id, item.productName)}
                            size="sm"
                            className="flex-1 bg-accent-gift hover:bg-accent-love text-white rounded-full"
                            data-testid={`mark-purchased-${item.id}`}
                          >
                            <ShoppingBag className="w-4 h-4 mr-1" />
                            Mark Purchased
                          </Button>
                        )
                      )}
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

export default WishlistDetail;
