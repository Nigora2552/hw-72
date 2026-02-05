import Form from "../../components/Form/Form.tsx";
import {useNavigate, useParams} from "react-router-dom";
import {useEffect} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {editDishes, getOneDishById} from "../../app/DishesSlice.ts";
import {selectLoading, selectOneDishById} from "../../app/SelectDishes.ts";
import type {DishesMutation} from "../../types";


const EditDish = () => {
    const dispatch = useAppDispatch()
    const editDish = useAppSelector(selectOneDishById)
    const loading = useAppSelector(selectLoading)
    const {id} = useParams<{ id: string }>();
    const navigate = useNavigate()


    const editOneDish = async (dish: DishesMutation) => {
        if (id) {
            await dispatch(editDishes({id, dish}))
            navigate('/admin')
        }
    }

    useEffect(() => {
        if (id) {
            dispatch(getOneDishById(id))
        }
    }, [dispatch, id]);

    return (
        <>
            {editDish && <Form isEdit={true} addDishes={editOneDish} initialValues={editDish} loading={loading}/>}
        </>
    );
};

export default EditDish;