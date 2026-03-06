import { gql } from '@apollo/client';

export const SIGNUP = gql`
  mutation Signup($input: SignupInput!) {
    signup(input: $input) {
      accessToken
      refreshToken
      user {
        id
        name
        email
        avatar
      }
    }
  }
`;

export const LOGIN = gql`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      refreshToken
      user {
        id
        name
        email
        avatar
      }
    }
  }
`;

export const CREATE_WISHLIST = gql`
  mutation CreateWishlist($input: CreateWishlistInput!) {
    createWishlist(input: $input) {
      id
      title
      description
      visibility
      createdAt
    }
  }
`;

export const UPDATE_WISHLIST = gql`
  mutation UpdateWishlist($id: String!, $input: UpdateWishlistInput!) {
    updateWishlist(id: $id, input: $input) {
      id
      title
      description
      visibility
    }
  }
`;

export const DELETE_WISHLIST = gql`
  mutation DeleteWishlist($id: String!) {
    deleteWishlist(id: $id)
  }
`;

export const ADD_ITEM = gql`
  mutation AddItem($input: AddItemInput!) {
    addItemToWishlist(input: $input) {
      id
      productName
      productImage
      price
      currency
    }
  }
`;

export const UPDATE_ITEM = gql`
  mutation UpdateItem($id: String!, $productName: String, $price: Float, $description: String) {
    updateItem(id: $id, productName: $productName, price: $price, description: $description) {
      id
      productName
      price
      description
    }
  }
`;

export const DELETE_ITEM = gql`
  mutation DeleteItem($id: String!) {
    deleteItem(id: $id)
  }
`;

export const MARK_ITEM_PURCHASED = gql`
  mutation MarkItemPurchased($id: String!) {
    markItemPurchased(id: $id) {
      id
      isPurchased
      purchasedBy
    }
  }
`;

export const MARK_ITEM_RESERVED = gql`
  mutation MarkItemReserved($id: String!) {
    markItemReserved(id: $id) {
      id
      isReserved
    }
  }
`;

export const SEND_FRIEND_REQUEST = gql`
  mutation SendFriendRequest($friendEmail: String!) {
    sendFriendRequest(friendEmail: $friendEmail) {
      id
      status
      friend {
        id
        name
        email
      }
    }
  }
`;

export const ACCEPT_FRIEND_REQUEST = gql`
  mutation AcceptFriendRequest($friendshipId: String!) {
    acceptFriendRequest(friendshipId: $friendshipId) {
      id
      status
    }
  }
`;

export const REJECT_FRIEND_REQUEST = gql`
  mutation RejectFriendRequest($friendshipId: String!) {
    rejectFriendRequest(friendshipId: $friendshipId)
  }
`;

export const UPDATE_PROFILE = gql`
  mutation UpdateProfile($name: String, $avatar: String) {
    updateProfile(name: $name, avatar: $avatar) {
      id
      name
      avatar
    }
  }
`;
