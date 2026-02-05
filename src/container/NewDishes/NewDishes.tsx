import Form from "../../components/Form/Form.tsx";

import type {DishesMutation} from "../../types";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectLoading} from "../../app/SelectDishes.ts";
import {addDish} from "../../app/DishesSlice.ts";
import {useNavigate} from "react-router-dom";
import {toast} from "react-toastify";

const NewDishes = () => {
    const dispatch = useAppDispatch();
    const loading = useAppSelector(selectLoading);
    const navigate = useNavigate();

    const addNewDishes = async (dish: DishesMutation) => {
        await dispatch(addDish(dish));
        toast.success('Dishes added successfully!');
        navigate('/admin')
    }
    return (
        <Form addDishes={addNewDishes} loading={loading}/>
    );
};

export default NewDishes;