import NavBar from "../../components/NavBar/NavBar.tsx";
import {Button} from "@mui/material";
import AllDishes from "../../components/AllDishes/AllDishes.tsx";


const Admin = () => {
    return (
        <>
            <NavBar title='Turtle Pizza Admin'>
                <Button color="inherit">Dishes</Button>
                <Button color="inherit">Orders</Button>
            </NavBar>
            <AllDishes/>
        </>
    );
};

export default Admin;