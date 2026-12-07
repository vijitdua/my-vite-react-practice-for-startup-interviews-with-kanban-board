import { ListItemButton } from '@mui/material';
import ListItem from '@mui/material/ListItem';
import type { ComponentType } from 'react';

type props = {
    title: string,
    icon: ComponentType,
    url: string,
    titleVisible: boolean,
    align: 'left' | 'center' | 'right',
}

export default function SidebarListItemWithIcon({ title, icon: Icon, url, titleVisible = true, align = 'left' }: props) {
    return (
        <ListItem>
            <ListItemButton>
                <Icon/>
            </ListItemButton>
        </ListItem>
    )
}