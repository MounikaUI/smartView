import { Route } from "@angular/router";
import { Page404Component } from "../authentication/page404/page404.component";
import { DashboardComponent } from "./dashboard/dashboard.component";

export const DASHBOARD_ROUTE: Route[] = [
  {
    path: '',
    redirectTo: '',
    pathMatch: 'full',
  },
  {
    path: '',
    component: DashboardComponent,
  },
  { path: "**", component: Page404Component },
];

