export type AuthStackParamList = {
  Landing: undefined;
  SignUp: undefined;
  SignIn: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Favorites: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  ProductDetails: { productId: string };
  Settings: undefined;
  CreateListing: undefined;
  MyListings: undefined;
};
