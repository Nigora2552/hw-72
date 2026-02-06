import {Grid, TextField} from "@mui/material";
import type {OrderMutation} from "../../types";
import {useState} from "react";
import {toast} from "react-toastify";

const FormForModal = () => {
    const [user, setUser] = useState<OrderMutation>({name: '', address: '', phone: ''});

    const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        setUser({
            ...user,
            [name]: value
        })
    }

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

       if(user.name.trim().length > 0 && user.address.trim().length > 0 && user.phone.trim().length > 0){
           setUser({...user})
       } else {
           toast.error('Fields cant be empty! Please write correct information!')
       }
        setUser({name: '', address: '', phone: ''})
    }

    return (
        <form onSubmit={onSubmit} className='my-3'>
            <Grid spacing={2}>
                <Grid size={8} sx={{marginBottom: '10px'}}>
                    <TextField
                        type='text'
                        fullWidth
                        id="name"
                        name="name"
                        value={user.name}
                        onChange={onInputChange}
                        label="name"
                        variant="outlined"/>
                </Grid> <Grid size={8} sx={{marginBottom: '10px'}}>
                <TextField
                    type='text'
                    fullWidth
                    id="address"
                    name="address"
                    value={user.address}
                    onChange={onInputChange}
                    label="address"
                    variant="outlined"/>
            </Grid> <Grid size={8} sx={{marginBottom: '10px'}}>
                <TextField
                    type='text'
                    fullWidth
                    id="phone"
                    name="phone"
                    value={user.phone}
                    onChange={onInputChange}
                    label="phone"
                    variant="outlined"/>
            </Grid>
            </Grid>
            <button type='submit' className='btn btn-secondary'>Send</button>
        </form>
    );
};

export default FormForModal;