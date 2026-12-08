import { List, useTheme, useMediaQuery, Box, Divider, Typography, ListItem } from '@mui/material';
import type { Routes, Route } from '../../types/routes';
import SidebarListItemWithIcon from './SidebarListItemWithIcon';


type Props = {
    items: Routes
}

export default function LeftSidebar({ items }: Props) {
    const icon = () => (<Box
        component='img'
        src='/favicon.svg'
        alt='logo'
        sx={{
            width: '25px',
            height: '25px',
            filter: 'grayscale(1)'
        }}
    />)

    const theme = useTheme()
    const shouldShowLargeSideBar = useMediaQuery(theme.breakpoints.up('sm'));

    return (
        <List sx={{
            border: `1px solid ${theme.palette.divider}`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'end',
            maxWidth: '30rem',
            gap: '1rem',
            pt: '5rem',
            pl: shouldShowLargeSideBar ? '3rem' : '1rem',
            pr: '1rem',
            overflow: 'hidden',
        }}>

            <SidebarListItemWithIcon title={`Job Applications Dashboard`} icon={icon} url={'/'} titleVisible={shouldShowLargeSideBar} />

            <Divider />



            {items.map((item: Route) =>
                <SidebarListItemWithIcon title={item.name} icon={item.icon} url={item.location} titleVisible={shouldShowLargeSideBar} />
            )}

        </List>
    )

}