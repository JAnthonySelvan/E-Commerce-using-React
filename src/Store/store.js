import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice"
import userReducer from "./userSlice"
const store = configureStore({
  reducer: {
    cart: cartReducer,
    users : userReducer,
  },
});

export default store
