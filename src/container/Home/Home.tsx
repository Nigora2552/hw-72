import NavBar from "../../components/NavBar/NavBar.tsx";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectDishes, selectLoading} from "../../app/SelectDishes.ts";
import {Button, CircularProgress} from "@mui/material";
import {useEffect, useState} from "react";
import {fetchAllDishes} from "../../app/DishesSlice.ts";
import {addDishToOrder, onDeleteDishInCart, selectCartDishes} from "../../app/CartSlice.ts";
import CardFromUser from "../../components/CardFromUser/CardFromUser.tsx";
import Modal from "../../components/UI/Modal/Modal.tsx";
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import {toast} from "react-toastify";
import type {OrderDishFormate} from "../../types";


const Home = () => {
    const dispatch = useAppDispatch();
    const loading = useAppSelector(selectLoading);
    const dishes = useAppSelector(selectDishes);
    const cartDishes = useAppSelector(selectCartDishes);
    const [showModal, setShowModal] = useState<boolean>(false)


    const total = cartDishes.reduce((acc, cartDish) => {
        acc += cartDish.dish.price * cartDish.count;
        return acc;
    }, 0);


    const totalPriceWithDeliver = cartDishes.reduce((acc, dish) => {
        acc += dish.dish.price * dish.count;
        return acc;
    }, 150);

    const formateCart = () => {
        const ordersUser: OrderDishFormate[] = [];
        cartDishes.map(cartDish => {
            const data = {
                id: cartDish.dish.id,
                count: cartDish.count
            }
            ordersUser.push(data)
        })
        dispatch(addDishToOrder(ordersUser));
        toast.success('Order will be send!')
        setShowModal(false)
    }

    useEffect(() => {
        dispatch(fetchAllDishes())
    }, [dispatch]);

    return (
        <>

            <NavBar title='Turtle Pizza'/>
            {loading && <CircularProgress/>}
            {!loading && dishes && (
                dishes.map(dish => (
                    <CardFromUser key={dish.id} dish={dish}/>
                ))
            )}
            {cartDishes && cartDishes.length > 0 ? (
                <div style={{display: 'flex', gap: '20px'}}>
                    <p>Order total: {total} KGS</p>
                    <Button variant='outlined' onClick={() => setShowModal(true)}>Checkout</Button>
                </div>
            ) : <p>The cart is empty!</p>}


            <Modal show={showModal}>
                <h3 className='text-center'>Your order:</h3>
                {cartDishes && cartDishes.map(dish => (
                    <div key={dish.dish.id} style={{
                        padding: '0 8px 0',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                    }}>
                        <div>
                            <span>{dish.dish.name}</span>
                            <span> x{dish.count}</span>
                        </div>
                        <div>
                            <span>{dish.dish.price}</span>
                            <IconButton aria-label="delete" size="small">
                                <DeleteIcon
                                    fontSize="inherit"
                                    onClick={() => dispatch(onDeleteDishInCart(dish.dish.id))}
                                />
                            </IconButton>
                        </div>
                    </div>
                ))}
                <div style={{padding: '0 8px 0', marginTop: '20px'}}>
                    <p>delivery 150KGS</p>
                    <p>Total {totalPriceWithDeliver} KGS</p>
                </div>
                <div className='px-2'>
                </div>
                <Button sx={{marginBottom: '10px'}} fullWidth variant="outlined"
                        onClick={() => setShowModal(false)}>Cancel</Button>
                <Button fullWidth variant="outlined" onClick={formateCart}>Order</Button>
            </Modal>

        </>
    );
};

export default Home;