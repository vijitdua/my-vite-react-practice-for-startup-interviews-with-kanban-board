import { Box } from '@mui/material';
import LeftSidebar from '../components/layout/LeftSidebar';

export default function LayoutWrapper({ children }) {

    return (
        <Box sx={{
            display: 'grid',
            gridTemplateColumns: `auto 1fr`,
            height: '100vh',
            width: '100vw',
            overflow: 'hidden',
        }}>
            <LeftSidebar/>
            {children}
        </Box>
    )

}