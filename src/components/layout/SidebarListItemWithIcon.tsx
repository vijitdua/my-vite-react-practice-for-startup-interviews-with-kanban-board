import { ListItemButton, ListItemText, ListItem, ListItemIcon, Link } from '@mui/material';
import type { ComponentType } from 'react';

type Props = {
    title: string,
    icon: ComponentType,
    url: string,
    titleVisible: boolean | null,
}

export default function SidebarListItemWithIcon({ title, icon: Icon, url, titleVisible = true }: Props) {
    return (
        <ListItem sx={{width: '100%', p: 0}}>
            <ListItemButton component={Link} href={url} sx={{width: '100%'}}>
                <ListItemIcon>
                    <Icon />
                </ListItemIcon>
                {titleVisible && <ListItemText primary={title} />}
            </ListItemButton>
        </ListItem>
    )
}