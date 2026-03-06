import { gql } from '@apollo/client';

export const GET_ME = gql`
  query GetMe {
    me {
      id
      name
      email
      avatar
      createdAt
    }
  }
`;

export const GET_MY_WISHLISTS = gql`
  query GetMyWishlists {
    getMyWishlists {
      id
      title
      description
      visibility
      createdAt
      items {
        id
        productName
        productImage
        price
        currency
        isPurchased
      }
    }
  }
`;

export const GET_WISHLIST = gql`
  query GetWishlist($id: String!) {
    getWishlist(id: $id) {
      id
      title
      description
      visibility
      createdAt
      user {
        id
        name
        email
      }
      items {
        id
        productName
        productUrl
        productImage
        price
        currency
        description
        isPurchased
        isReserved
        addedBy
        purchasedBy
        createdAt
      }
    }
  }
`;

export const GET_FRIEND_WISHLISTS = gql`
  query GetFriendWishlists {
    getFriendWishlists {
      id
      title
      description
      visibility
      createdAt
      user {
        id
        name
        avatar
      }
      items {
        id
        productName
        productImage
        price
        currency
      }
    }
  }
`;

export const GET_MY_FRIENDS = gql`
  query GetMyFriends {
    getMyFriends {
      id
      name
      email
      avatar
    }
  }
`;

export const GET_PENDING_FRIEND_REQUESTS = gql`
  query GetPendingFriendRequests {
    getPendingFriendRequests {
      id
      userId
      status
      createdAt
      user {
        id
        name
        email
        avatar
      }
    }
  }
`;

export const GET_ACTIVITY_FEED = gql`
  query GetActivityFeed($limit: Int) {
    getActivityFeed(limit: $limit) {
      id
      eventType
      metadata
      createdAt
      user {
        id
        name
        avatar
      }
    }
  }
`;

export const SEARCH_USERS = gql`
  query SearchUsers($query: String!) {
    searchUsers(query: $query) {
      id
      name
      email
      avatar
    }
  }
`;

export const EXTRACT_PRODUCT_METADATA = gql`
  query ExtractProductMetadata($input: ExtractProductInput!) {
    extractProductMetadata(input: $input) {
      title
      image
      description
      price
      currency
    }
  }
`;
