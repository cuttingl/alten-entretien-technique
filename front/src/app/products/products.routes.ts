import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, Routes } from "@angular/router";
import { ProductsListComponent } from "./features/product-list/products-list.component";

export const PRODUCTS_ROUTES: Routes = [
    {
        path: "list",
        component: ProductsListComponent,
    },
    { path: "**", redirectTo: "list" },
];
