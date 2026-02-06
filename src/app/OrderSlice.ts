import type {DishesApi, IDishes, OrderApi, OrderDishFormate} from "../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {axiosApi} from "../axiosApi.ts";
import type {RootState} from "./store/store.ts";

interface OrdersState {
    orders: OrderDishFormate[];
    dishes: IDishes[];
    loading: boolean;
}

const initialState: OrdersState = {
    orders: [],
    dishes: [],
    loading: false,
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchDishes.pending, (state) => {
            state.loading = true
        });
        builder.addCase(fetchDishes.fulfilled, (state, action) => {
            state.loading = false;
            state.dishes = action.payload;
        });
        builder.addCase(fetchDishes.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(fetchOrders.pending, (state) => {
            state.loading = true
        });
        builder.addCase(fetchOrders.fulfilled, (state, action) => {
            state.loading = false;
            state.orders = action.payload;
        });
        builder.addCase(fetchOrders.rejected, (state) => {
            state.loading = false;
        });
    }
});

export const selectOrderDishes = (state: RootState) => state.order.dishes;
export const selectOrder = (state: RootState) => state.order.orders;


export const fetchDishes = createAsyncThunk<IDishes[], void>('order/fetchDishes',
    async () => {
        const response = await axiosApi.get<DishesApi | null>('dishes.json');
        const dishesObject = response.data;
        if (dishesObject) {
            return Object.keys(dishesObject).map(key => {
                return {
                    ...dishesObject[key],
                    id: key
                }
            })
        }
        return [];
    }
)

export const fetchOrders = createAsyncThunk<OrderDishFormate[], void>('order/fetchOrders',
    async () => {
        const response = await axiosApi.get<OrderApi | null>('orders.json')
        const orderObject = response.data;
        if (orderObject) {
            return Object.keys(orderObject).map(key => {
                return {
                    ...orderObject[key],
                    id: key
                }
            })
        }
        return [];
    })


export const orderReducer = orderSlice.reducer;