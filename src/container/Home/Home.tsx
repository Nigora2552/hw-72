import NavBar from "../../components/NavBar/NavBar.tsx";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectDishes, selectLoading} from "../../app/SelectDishes.ts";
import {CircularProgress, Paper} from "@mui/material";
import {useEffect} from "react";
import {fetchAllDishes} from "../../app/DishesSlice.ts";


const Home = () => {
    const dispatch = useAppDispatch();
    const loading = useAppSelector(selectLoading);
    const dishes = useAppSelector(selectDishes);

    useEffect(() => {
        dispatch(fetchAllDishes())
    }, [dispatch]);

    return (
      <>
          <NavBar title='Turtle Pizza'/>
          {loading && <CircularProgress/>}
          {!loading && dishes && (
              dishes.map(dish => (
                  <Paper key={dish.id} sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px',
                      marginBottom: '25px',
                      width: '50%'
                  }}>
                      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '25px'}}>
                          <img width={'150px'} src={dish.image} alt={dish.name}/>
                          <h2 >{dish.name}</h2>
                      </div>

                      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '15px'}}>
                          <span>{dish.price}</span>KGS
                      </div>
                  </Paper>
              ))
          )}
      </>
    );
};

export default Home;