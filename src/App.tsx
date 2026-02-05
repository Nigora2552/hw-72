import './App.css'
import {Route, Routes} from "react-router-dom";
import Home from "./container/Home/Home.tsx";
import AllDishes from "./components/AllDishes/AllDishes.tsx";
import Admin from "./container/Admin/Admin.tsx";
import NewDishes from "./container/NewDishes/NewDishes.tsx";
import EditDish from "./container/EditDish/EditDish.tsx";


const App = () => {

    return (
        <>
            <Routes>
                <Route path='/' element={(<Home/>)}/>
                <Route path='/admin' element={(<Admin/>)}/>
                <Route path='/admin' element={(<AllDishes/>)}/>
                <Route path='/admin/dishes' element={(<AllDishes/>)}/>
                <Route path='/admin/dishes/:id/edit' element={(<EditDish/>)}/>
                <Route path='/admin/dishes/add-dish' element={(<NewDishes/>)}/>
                <Route path='*' element={(<h1>Page not found</h1>)}/>
            </Routes>
        </>
    )
};

export default App
