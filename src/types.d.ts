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