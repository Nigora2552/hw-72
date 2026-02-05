import type {RootState} from "./store/store.ts";

export const selectLoading = (state: RootState) =>  state.dishes.loading;

export const selectDishes = (state: RootState) =>  state.dishes.dishes;
export const selectOneDishById = (state: RootState) =>  state.dishes.dish;