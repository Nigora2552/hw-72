import {configureStore} from "@reduxjs/toolkit";
import {dishesReducer} from "../DishesSlice.ts";
import {cartReducer} from "../CartSlice.tsx";

export  const store = configureStore({
    reducer: {
        dishes: dishesReducer,
        cart: cartReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;