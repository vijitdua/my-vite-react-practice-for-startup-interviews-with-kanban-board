import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { routes } from '../config/routes'

export default function Router() {

    return <>
        <BrowserRouter>
        <Routes>
                {routes.map(({ location, rootComponent: Page }) =>
                    <Route path={location} element={<Page />} />
                )}
           </Routes>
        </BrowserRouter>
    </>

}