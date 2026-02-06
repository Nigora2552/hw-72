import type {CartDish, IDishes, OrderDishFormate} from "../types";
import {createAsyncThunk, createSlice, type PayloadAction} from "@reduxjs/toolkit";
import type {RootState} from "./store/store.ts";
import {axiosApi} from "../axiosApi.ts";

interface CartState {
    cartDishes: CartDish[];
    loading: boolean;
}

const initialState: CartState = {
    cartDishes: [],
    loading: false,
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
        onDeleteDishInCart: (state, action: PayloadAction<string>) => {
            const id = action.payload;
            const findDish = state.cartDishes.find((cartItem) => id === cartItem.dish.id);

            if (findDish && findDish.count > 1) {
                state.cartDishes = state.cartDishes.map(cartDish => {
                    if (cartDish.dish.id === id) {
                        return {
                            ...cartDish,
                            count: cartDish.count - 1}
                    }
                    return cartDish;
                })
            } else if (findDish && findDish.count <= 1) {
                state.cartDishes = state.cartDishes.filter((item => item.dish.id !== id))
            }
        },
    },
    extraReducers: (builder) => {
        builder.addCase(addDishToOrder.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(addDishToOrder.fulfilled, (state) => {
            state.loading = false;
        });
        builder.addCase(addDishToOrder.rejected, (state) => {
            state.loading = false;

        })
    }
});

export const selectCartDishes = (state: RootState) => state.cart.cartDishes

export const addDishToOrder = createAsyncThunk<void,  OrderDishFormate[] >('cart/addDishToOrder',
    async (dish) => {
        await axiosApi.post<OrderDishFormate>('orders.json', dish)
    })

export const cartReducer = cartSlice.reducer;
export const {addDishToCart, onDeleteDishInCart} = cartSlice.actions;


