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

export interface OrderDishFormate {
    id: string;
    count: number;
}

export interface OrderMutation {
    name: string;
    address: string;
    phone: string;
}