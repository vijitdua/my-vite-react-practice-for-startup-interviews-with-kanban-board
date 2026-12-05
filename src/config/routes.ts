import type { Routes } from '../types/routes';
import Home from '../routes/home'

export const routes: Routes = [
    {
        location: '/',
        name: 'Home',
        rootComponent: Home,
    },
]