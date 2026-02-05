import Box from "@mui/material/Box";
import AppBar from '@mui/material/AppBar';
import Typography from '@mui/material/Typography';
import { Toolbar} from "@mui/material";
import {NavLink} from "react-router-dom";

interface Props extends React.PropsWithChildren{
    title: string;
}

const NavBar:React.FC<Props> = ({title, children}) => {
    return (
        <Box sx={{ flexGrow: 1 , marginBottom: '20px'}}>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component={NavLink} to='/' sx={{ flexGrow: 1, color: '#fff', textDecoration: 'none' }}>
                        {title}
                    </Typography>
                    {children}
                </Toolbar>
            </AppBar>
        </Box>
    );
};

export default NavBar;