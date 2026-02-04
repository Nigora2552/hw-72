import Box from "@mui/material/Box";
import AppBar from '@mui/material/AppBar';
import Typography from '@mui/material/Typography';
import {NavLink} from 'react-router-dom'

interface Props {
    title: string;
}

const NavBar:React.FC<Props> = ({title}) => {
    return (
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static" sx={{ padding: '15px'}}>
                <Typography>
                    <Typography variant="h6" component={NavLink} to='/' sx={{ flexGrow: 1, color: '#fff', textDecoration: 'none', padding: '1rem' }}>
                        {title}
                    </Typography>
                </Typography>
            </AppBar>
        </Box>
    );
};

export default NavBar;