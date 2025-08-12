import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { RouteInfo } from './sidebar.metadata';

@Injectable({
  providedIn: 'root',
})
export class SidebarService {
  private routeData = new BehaviorSubject<any[]>([]);
  routes$ = this.routeData.asObservable();

  constructor(private http: HttpClient) {
    this.loadRoutes()
  }

  /**
   * Get sidebar menu items from JSON file
   * @returns Observable<RouteInfo[]>
   */
  getRouteInfo(): Observable<RouteInfo[]> {
    // Assuming the JSON file is in the assets folder
    return this.http
      .get<{ routes: RouteInfo[] }>('assets/data/routes.json')
      .pipe(map((response) => response.routes));
  }

  private sidebarOpen = new BehaviorSubject<boolean>(false);
  sidebarOpen$ = this.sidebarOpen.asObservable();

  toggleSidebar() {
    this.sidebarOpen.next(!this.sidebarOpen.value);
  }

  setSidebarState(isOpen: boolean) {
    this.sidebarOpen.next(isOpen);
  }

  loadRoutes() {
    this.http.get<any>('/assets/data/routes.json').subscribe(data => {
      this.routeData.next(data?.routes);
    });
  }

  getCurrentRouteTitle(currentPath: string): string {
    const flattenRoutes = (routes: any[]): any[] =>
      routes.flatMap(route => [
        route,
        ...flattenRoutes(route.submenu || [])
      ]);

    const allRoutes = flattenRoutes(this.routeData.getValue());

    // Match routes where current path *starts with* route.path
    const match = allRoutes.find(route =>
      currentPath.startsWith(route.path)
    );

    return match ? match.title : '';
  }
}
