import type { ComponentType } from 'react'

type Route = {
    location: `/${string}`,
    name: string,
    rootComponent: ComponentType,
}

type Routes = Route[]

export type {Route, Routes}