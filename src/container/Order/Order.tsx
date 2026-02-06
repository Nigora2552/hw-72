import {useAppDispatch} from "../../app/hooks.ts";
import {fetchDishes, fetchOrders} from "../../app/OrderSlice.ts";
import {useEffect} from "react"
import NavBarForAdmin from "../../components/NavBarForAdmin/NavBarForAdmin.tsx";

const Order = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchDishes())
        dispatch(fetchOrders())
    }, [dispatch]);

    return (
        <>
            <NavBarForAdmin/>
            <h1>Orders</h1>

        </>
    );
};

export default Order;