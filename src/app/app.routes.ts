import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'folder/inbox',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
  {
    path: 'home',
    loadComponent: () => import('./modules/home/home.page').then( m => m.HomePage)
  },
  {
    path: 'add-product',
    loadComponent: () => import('./Components/add-product/add-product.component').then( m => m.AddProductComponent)
  }
];
