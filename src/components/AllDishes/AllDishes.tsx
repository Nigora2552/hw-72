import {Button, CircularProgress} from "@mui/material";
import {NavLink} from "react-router-dom";
import Box from "@mui/material/Box";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectDishes, selectLoading} from "../../app/SelectDishes.ts";
import {useEffect} from "react";
import {fetchAllDishes} from "../../app/DishesSlice.ts";
import CardDish from "./CardDish.tsx";
import NavBarForAdmin from "../NavBarForAdmin/NavBarForAdmin.tsx";

const AllDishes = () => {
    const loading = useAppSelector(selectLoading);
    const dishes = useAppSelector(selectDishes);
    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(fetchAllDishes())
    }, [dispatch]);

    return (
        <>
            <NavBarForAdmin/>
            <Box maxWidth='lg' sx={{margin: '0 auto'}}>
                <Box maxWidth='lg' sx={{display: 'flex', justifyContent: 'space-between', marginBottom: '40px'}}>
                    <h1>Dishes</h1>
                    <Button sx={{alignSelf: 'center'}} variant='outlined' component={NavLink}
                            to='/admin/dishes/add-dish'>Add new Dish</Button>
                </Box>
                {loading && <CircularProgress/>}
                {!loading && dishes.length === 0 && <p>Dishes not yet</p>}
                {dishes && dishes.length > 0 && (
                    dishes.map(dish => (
                        <CardDish key={dish.id} dish={dish}/>
                    ))
                )}
            </Box>
        </>
    );
};

export default AllDishes;