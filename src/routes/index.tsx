import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { routes } from '../config/routes'
import LayoutWrapper from '../layout/LayoutWrapper';

export default function Router() {

    return (
        <BrowserRouter>
            <Routes>
                {routes.map(({ location, rootComponent: Page }) =>
                    <Route key={location} path={location} element={
                        <Page />
                    } />
                )}
            </Routes>
        </BrowserRouter>
    )

}