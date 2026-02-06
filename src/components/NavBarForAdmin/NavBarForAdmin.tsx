
import NavBar from "../NavBar/NavBar.tsx";
import {Button} from "@mui/material";
import {NavLink} from "react-router-dom";

const NavBarForAdmin = () => {
    return (
        <>
            <NavBar title='Turtle Pizza Admin'>
                <Button color="inherit" component={NavLink} to='/admin/dishes'>Dishes</Button>
                <Button color="inherit" component={NavLink} to='/admin/orders'>Orders</Button>
            </NavBar>
        </>
    );
};

export default NavBarForAdmin;