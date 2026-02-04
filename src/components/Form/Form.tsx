import type {DishesMutation} from "../../types";
import {type ChangeEvent, useState} from "react";
import {Button, TextField} from "@mui/material";

interface Props {
    initialValues?: DishesMutation | null;
    isEdit?: boolean;
    addDishes: (dish: DishesMutation) => void;
}

const Form:React.FC<Props> = ({isEdit=false, addDishes, initialValues = null}) => {
    const [form, setForm] = useState<DishesMutation>(initialValues || {
        name: '',
        price: 0,
        image: '',
    });

    const onInputChange= (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;

        setForm({
            ...form,
        [name]: value,
        });
    }

    const onSubmit = (e: React.FormEvent<HTMLFormElement>)=> {
        e.preventDefault();

        if(form.name.trim().length > 0 && form.price > 0 ){
            addDishes({...form, price: Number(form.price)});
        }

        setForm({ name: '', price: 0, image: '',})
    }

    return (

           <form onSubmit={onSubmit}>
               <TextField type='text'
                          id="name"
                          name="name"
                          value={form.name}
                          onChange={onInputChange}
                          label="name"
                          variant="outlined" />
               <TextField type='number'
                          id="price"
                          name="price"
                          value={form.price}
                          onChange={onInputChange}
                          label="price"
                          variant="outlined" />
               <TextField type='url'
                          id="image"
                          name='image'
                          value={form.image}
                          onChange={onInputChange}
                          label="image"
                          variant="outlined" />
               <Button variant="outlined">{isEdit ? 'Edit' : 'Save'}</Button>
           </form>
    );
};

export default Form;