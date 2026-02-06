import {Paper} from "@mui/material";
import type {IDishes} from "../../types";
import {useAppDispatch} from "../../app/hooks.ts";
import {addDishToCart} from "../../app/CartSlice.tsx";

interface Props {
    dish: IDishes;
}
const CardFromUser:React.FC<Props> = ({dish}) => {
    const dispatch = useAppDispatch();

    return (
        <Paper
        onClick={() => dispatch(addDishToCart(dish))}
        sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px',
            marginBottom: '25px',
            width: '50%'
        }}

    >
        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '25px'
        }}>
            <img width={'150px'} src={dish.image} alt={dish.name}/>
            <h2>{dish.name}</h2>
        </div>

        <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '15px'
        }}>
            <span>{dish.price}</span>KGS
        </div>
    </Paper>
    );
};

export default CardFromUser;