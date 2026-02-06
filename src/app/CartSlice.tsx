import type {CartDish, IDishes} from "../types";
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {RootState} from "./store/store.ts";

interface CartState {
    cartDishes: CartDish[];
}

const initialState: CartState = {
    cartDishes: [],
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addDishToCart: (state, action: PayloadAction<IDishes>) => {
            const dish = action.payload;
            const findDish = state.cartDishes.find((cartItem) =>
                dish.id === cartItem.dish.id
            );

            if (findDish) {
                state.cartDishes = state.cartDishes.map(cartDish => {
                    if (cartDish.dish.id === dish.id) {
                        return {...cartDish, count: cartDish.count + 1}
                    }
                    return cartDish;
                });
            } else {
                state.cartDishes.push({count: 1, dish});
            }
        },
        onDelete: (state, action: PayloadAction<string>) => {
            const id = action.payload;
            const findDish = state.cartDishes.find((cartItem) => id === cartItem.dish.id);

            if(findDish && findDish.count > 1) {
                state.cartDishes = state.cartDishes.map(cartDish => {
                    if(cartDish.dish.id === id){
                        return{...cartDish,count: cartDish.count - 1}
                    }
                    return cartDish;
                })
            } else if(findDish && findDish.count <= 1){
                state.cartDishes = state.cartDishes.filter((item => item.dish.id !== id))
            }
        },
    },
});

export  const selectCartDishes = (state: RootState) => state.cart.cartDishes

export const cartReducer = cartSlice.reducer;
export  const {addDishToCart,onDelete} = cartSlice.actions;


