
/*
 * -------------------------------------------------------
 * THIS FILE WAS AUTOMATICALLY GENERATED (DO NOT MODIFY)
 * -------------------------------------------------------
 */

/* tslint:disable */
/* eslint-disable */

export enum Visibility {
    PRIVATE = "PRIVATE",
    FRIENDS = "FRIENDS",
    PUBLIC = "PUBLIC"
}

export enum FriendshipStatus {
    PENDING = "PENDING",
    ACCEPTED = "ACCEPTED",
    REJECTED = "REJECTED"
}

export interface SignupInput {
    name: string;
    email: string;
    password: string;
}

export interface LoginInput {
    email: string;
    password: string;
}

export interface CreateWishlistInput {
    title: string;
    description?: Nullable<string>;
    visibility?: Nullable<Visibility>;
}

export interface UpdateWishlistInput {
    title?: Nullable<string>;
    description?: Nullable<string>;
    visibility?: Nullable<Visibility>;
}

export interface AddItemInput {
    wishlistId: string;
    productName: string;
    productUrl?: Nullable<string>;
    productImage?: Nullable<string>;
    price?: Nullable<number>;
    currency?: Nullable<string>;
    description?: Nullable<string>;
}

export interface ExtractProductInput {
    url: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: Nullable<string>;
    createdAt: string;
    wishlists: Wishlist[];
    friends: User[];
}

export interface Wishlist {
    id: string;
    userId: string;
    title: string;
    description?: Nullable<string>;
    visibility: Visibility;
    createdAt: string;
    updatedAt: string;
    user: User;
    items: WishlistItem[];
}

export interface WishlistItem {
    id: string;
    wishlistId: string;
    productName: string;
    productUrl?: Nullable<string>;
    productImage?: Nullable<string>;
    price?: Nullable<number>;
    currency: string;
    description?: Nullable<string>;
    isPurchased: boolean;
    isReserved: boolean;
    addedBy: string;
    purchasedBy?: Nullable<string>;
    createdAt: string;
    updatedAt: string;
    wishlist: Wishlist;
    adder: User;
    purchaser?: Nullable<User>;
}

export interface Friendship {
    id: string;
    userId: string;
    friendId: string;
    status: FriendshipStatus;
    createdAt: string;
    friend: User;
}

export interface Activity {
    id: string;
    userId: string;
    eventType: string;
    metadata: JSON;
    createdAt: string;
    user: User;
}

export interface AuthPayload {
    accessToken: string;
    refreshToken: string;
    user: User;
}

export interface ProductMetadata {
    title?: Nullable<string>;
    image?: Nullable<string>;
    description?: Nullable<string>;
    price?: Nullable<number>;
    currency?: Nullable<string>;
}

export interface IQuery {
    me(): User | Promise<User>;
    getMyWishlists(): Wishlist[] | Promise<Wishlist[]>;
    getWishlist(id: string): Nullable<Wishlist> | Promise<Nullable<Wishlist>>;
    getFriendWishlists(): Wishlist[] | Promise<Wishlist[]>;
    getPublicWishlist(id: string): Nullable<Wishlist> | Promise<Nullable<Wishlist>>;
    getMyFriends(): User[] | Promise<User[]>;
    getPendingFriendRequests(): Friendship[] | Promise<Friendship[]>;
    getActivityFeed(limit?: Nullable<number>): Activity[] | Promise<Activity[]>;
    searchUsers(query: string): User[] | Promise<User[]>;
    extractProductMetadata(input: ExtractProductInput): Nullable<ProductMetadata> | Promise<Nullable<ProductMetadata>>;
}

export interface IMutation {
    signup(input: SignupInput): AuthPayload | Promise<AuthPayload>;
    login(input: LoginInput): AuthPayload | Promise<AuthPayload>;
    refreshToken(refreshToken: string): AuthPayload | Promise<AuthPayload>;
    updateProfile(name?: Nullable<string>, avatar?: Nullable<string>): User | Promise<User>;
    createWishlist(input: CreateWishlistInput): Wishlist | Promise<Wishlist>;
    updateWishlist(id: string, input: UpdateWishlistInput): Wishlist | Promise<Wishlist>;
    deleteWishlist(id: string): boolean | Promise<boolean>;
    addItemToWishlist(input: AddItemInput): WishlistItem | Promise<WishlistItem>;
    updateItem(id: string, productName?: Nullable<string>, price?: Nullable<number>, description?: Nullable<string>): WishlistItem | Promise<WishlistItem>;
    deleteItem(id: string): boolean | Promise<boolean>;
    markItemPurchased(id: string): WishlistItem | Promise<WishlistItem>;
    markItemReserved(id: string): WishlistItem | Promise<WishlistItem>;
    sendFriendRequest(friendEmail: string): Friendship | Promise<Friendship>;
    acceptFriendRequest(friendshipId: string): Friendship | Promise<Friendship>;
    rejectFriendRequest(friendshipId: string): boolean | Promise<boolean>;
    removeFriend(friendId: string): boolean | Promise<boolean>;
}

export type JSON = any;
type Nullable<T> = T | null;
