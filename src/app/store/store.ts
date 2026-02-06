import {configureStore} from "@reduxjs/toolkit";
import {dishesReducer} from "../DishesSlice.ts";
import {cartReducer} from "../CartSlice.ts";
import {orderReducer} from "../OrderSlice.ts";

export  const store = configureStore({
    reducer: {
        dishes: dishesReducer,
        cart: cartReducer,
        order: orderReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;