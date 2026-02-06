import type {DishesApi, DishesMutation, IDishes} from "../types";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {axiosApi} from "../axiosApi.ts";
import type {AppDispatch} from "./store/store.ts";

interface DishesState {
    dishes: IDishes[],
    dish: DishesMutation | null,
    loading: boolean,
}

const initialState: DishesState = {
    dishes: [],
    dish: null,
    loading: false,
}
const dishesSlice = createSlice({
    name: 'dishes',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchAllDishes.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(fetchAllDishes.fulfilled, (state, action) => {
            state.loading = false;
            state.dishes = action.payload
        })
        builder.addCase(fetchAllDishes.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(addDish.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(addDish.fulfilled, (state) => {
            state.loading = false;
        })
        builder.addCase(addDish.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(deleteOneDish.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(deleteOneDish.fulfilled, (state) => {
            state.loading = false;
        })
        builder.addCase(deleteOneDish.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(editDishes.pending, (state) => {
            state.loading = true;
        })
        builder.addCase(editDishes.fulfilled, (state) => {
            state.loading = false;
        })
        builder.addCase(editDishes.rejected, (state) => {
            state.loading = false;
        });

        builder.addCase(getOneDishById.pending, (state) => {
            state.loading = true;
            state.dish = null;
        })
        builder.addCase(getOneDishById.fulfilled, (state, action) => {
            state.loading = false;
            state.dish = action.payload
        })
        builder.addCase(getOneDishById.rejected, (state) => {
            state.loading = false;
        });

    }
});


export const fetchAllDishes = createAsyncThunk<IDishes[], void>('dishes/fetchAllDishes',
    async () => {
        const response = await axiosApi.get<DishesApi | null>('dishes.json');
        const dataObject = response.data;

        if (dataObject) {
            return Object.keys(dataObject).map(key => {
                return {
                    ...dataObject[key],
                    id: key
                }
            });
        }
        return []
    });
export const addDish = createAsyncThunk<void, DishesMutation | null>('dishes/addDish',
    async (dish) => {
        await axiosApi.post<DishesMutation | null>('dishes.json', dish)
    });

export const deleteOneDish = createAsyncThunk<void, string, { dispatch: AppDispatch }>(`dishes/deleteOneDish`,
    async (id, thunkAPI) => {
        await axiosApi.delete(`dishes/${id}.json`);
        await thunkAPI.dispatch(fetchAllDishes())
    })

export const getOneDishById = createAsyncThunk<DishesMutation | null, string>('dishes/getOneDishById',
    async (id) => {
        const response = await axiosApi.get<DishesMutation | null>(`/dishes/${id}.json`)
        return response.data;
    })

export const editDishes = createAsyncThunk<void, { id: string, dish: DishesMutation }>('dishes/editDishes',
    async ({id, dish}) => {
        await axiosApi.put<DishesMutation | null>(`/dishes/${id}.json`, dish)
    })


export const dishesReducer = dishesSlice.reducer;