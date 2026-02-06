import {Button, CircularProgress, Paper} from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import {NavLink} from "react-router-dom";
import type {IDishes} from "../../types";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {deleteOneDish} from "../../app/DishesSlice.ts";
import {toast} from "react-toastify";
import {selectLoading} from "../../app/SelectDishes.ts";


interface Props extends React.PropsWithChildren {
    dish: IDishes
}

const CardDish: React.FC<Props> = ({dish}) => {
    const dispatch = useAppDispatch();
    const loading = useAppSelector(selectLoading)

    const remove = async(id: string) => {
        await dispatch(deleteOneDish(id));
        toast.success('Dishes will be deleted!');
    }


    let pic = dish.image
    if (dish.image === '') {
        pic = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX-4OAgLydxiocfzdMedGlcfDYwv1aWYROvA&s';
    }
    const dishImage = {
        background: `url(${pic}) no-repeat  center / cover`,
        width: '100px',
        height: '100px'
    }

    return (
  <>
      {loading && <CircularProgress/>}
      {!loading && (
          <Paper sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '10px',
              marginBottom: '15px'
          }}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '25px'}}>
                  <div style={dishImage}></div>
                  <h2 >{dish.name}</h2>
              </div>

              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px'}}>
                  <span>{dish.price}KGS</span>
                  <Button variant="outlined" component={NavLink} to={`/admin/dishes/${dish.id}/edit`}>
                      Edit
                  </Button>
                  <Button variant="outlined" startIcon={<DeleteIcon/>} onClick={() => remove(dish.id)}>
                      Delete
                  </Button>
              </div>
          </Paper>
      )}
  </>
    );
};

export default CardDish;