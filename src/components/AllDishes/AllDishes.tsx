import {Button} from "@mui/material";
import {NavLink} from "react-router-dom";
import Box from "@mui/material/Box";


const AllDishes = () => {
    return (
        <>
            <Box maxWidth='lg' sx={{display: 'flex', justifyContent: 'space-between', margin: '0 auto'}}>
                <h1>Dishes</h1>
                <Button component={NavLink} to='/'>Add new Dish</Button>
            </Box>
        </>
    );
};

export default AllDishes;