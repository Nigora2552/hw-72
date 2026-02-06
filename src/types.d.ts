export interface IDishes {
    id: string;
    name: string;
    price: number;
    image: string;
}


export interface DishesMutation {
    name: string;
    price: number;
    image: string;
}

export  interface DishesApi {
    [key: string]: DishesMutation;
}

export interface CartDish {
    dish: IDishes,
    count: number;
}


export interface Customer {
    name: string;
    address: string;
    phone: string;
}

export interface OrderDishFormate {
    id: string;
    count: number;
}
export interface OrderApi {
    [key: string]: OrderDishFormate
}
export interface OrderFullInfo {
    id: string;
    name: string;
    price: number;
    count: number;
}