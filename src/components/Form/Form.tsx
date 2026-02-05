import type {DishesMutation} from "../../types";
import {type ChangeEvent, useState} from "react";
import {Button, CircularProgress, Grid, TextField} from "@mui/material";

interface Props {
    initialValues?: DishesMutation | null;
    isEdit?: boolean;
    addDishes: (dish: DishesMutation) => void;
    loading?: boolean
}

const Form: React.FC<Props> = ({isEdit = false, addDishes, loading, initialValues = null}) => {
    const [form, setForm] = useState<DishesMutation>(initialValues || {
        name: '',
        price: 0,
        image: '',
    });

    const onInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;

        setForm({
            ...form,
            [name]: value,
        });
    }

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (form.name.trim().length > 0 && form.price > 0) {
            addDishes({...form, price: Number(form.price)});
        }

        setForm({name: '', price: 0, image: '',})
    }

    return (

        <form onSubmit={onSubmit} style={{width: '50%', margin: ' 70px auto 0'}}>
            <h1>{isEdit ? 'Edit' : 'Save'} dishes</h1>
            <Grid spacing={2} >
                <Grid size={8} sx={{marginBottom: '10px'}}>
                    <TextField
                        type='text'
                        fullWidth
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={onInputChange}
                        label="name"
                        variant="outlined"/>
                </Grid>
                <Grid size={8}  sx={{marginBottom: '10px'}}>
                    <TextField
                        type='number'
                        fullWidth
                        id="price"
                        name="price"
                        value={form.price}
                        onChange={onInputChange}
                        label="price"
                        variant="outlined"/></Grid>
                <Grid size={8}  sx={{marginBottom: '10px'}}>
                    <TextField
                        type='url'
                        fullWidth
                        id="image"
                        name='image'
                        value={form.image}
                        onChange={onInputChange}
                        label="image"
                        variant="outlined"/></Grid>
            </Grid>
            <Button type='submit' variant="outlined">{isEdit ? 'Edit' : 'Save'}{loading && <CircularProgress/>}</Button>
        </form>
    );
};

export default Form;