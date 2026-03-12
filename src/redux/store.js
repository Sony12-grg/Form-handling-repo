import { productApi } from "@/pages/products/productApi";
import { configureStore } from "@reduxjs/toolkit";
import { userApi } from "@/pages/Users/userApi";

export const store = configureStore({
  reducer: {

   [productApi.reducerPath]: productApi.reducer,
   [userApi.reducerPath]: userApi.reducer
   
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
     productApi.middleware
      ,userApi.middleware


    ]),
});