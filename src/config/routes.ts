import type { Routes } from '../types/routes';
import Home from '../routes/home'

import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import TableChartOutlinedIcon from '@mui/icons-material/TableChartOutlined';
import ViewKanbanOutlinedIcon from '@mui/icons-material/ViewKanbanOutlined';

export const routes: Routes = [
    {
        location: '/',
        name: 'Dashboard',
        rootComponent: Home,
        icon: HomeOutlinedIcon,
    },
    {
        location: '/table',
        name: 'Table View',
        rootComponent: null,
        icon: TableChartOutlinedIcon
    },
    {
        location: '/kanban',
        name: 'Kanban View',
        rootComponent: null,
        icon: ViewKanbanOutlinedIcon
    }
]