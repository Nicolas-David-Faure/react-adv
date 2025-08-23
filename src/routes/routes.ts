import { lazy , LazyExoticComponent } from "react";
import { NoLazy } from "../lazyload/pages/NoLazy";
// import { LazyPage1, LazyPage2, LazyPage3 } from "../lazyload/pages";



const LazyLayout1 = lazy(() => import(/* webpackChunkName: "lazyLayout1" */ "../lazyload/layout/LazyLayout"));

type JSXComponent = () => JSX.Element;

interface Route {
  to: string;
  path: string;
  Component: LazyExoticComponent<JSXComponent> | JSXComponent;
  name: string;
}

export const routes : Route[] = [
  {
    to: '/lazyload/',
    path: '/lazyload/*',
    Component: LazyLayout1,
    name: 'Lazy Dashboard'
  }, {
    to: '/no-lazy',
    path: 'no-lazy',
    Component: NoLazy,
    name: 'No Lazy'
  }
]