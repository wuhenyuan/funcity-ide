const testRoute = [
  {
    path: 'EnvManager',
    name: 'EnvManager',
    component: () => import('@/components/test/EnvManager.vue')
  },
  // {
  //   path: 'FileSystem',
  //   name: 'FileSystem',
  //   component: () => import('@/components/test/FileSystem.vue')
  // },
  {
    path: 'ViewControl',
    name: 'ViewControl',
    component: () => import('@/components/test/ViewControl.vue')
  },
  {
    path: 'DrawPolygon',
    name: 'DrawPolygon',
    component: () => import('@/components/test/DrawPolygon.vue')
  },
  {
    path: 'EnvThree',
    name: 'EnvThree',
    component: () => import('@/components/test/EnvThree.vue')
  },
  {
    path: 'GeoPolygon',
    name: 'GeoPolygon',
    component: () => import('@/components/test/GeoPolygon.vue')
  }
];

export default testRoute;
