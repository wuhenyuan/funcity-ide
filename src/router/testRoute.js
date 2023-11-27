const testRoute = [
  {
    path: 'LayersManager',
    name: 'LayersManager',
    component: () => import('@/components/test/LayersManager.vue')
  },
  {
    path: 'EnvManager',
    name: 'EnvManager',
    component: () => import('@/components/test/EnvManager.vue')
  },
  {
    path: 'FileSystem',
    name: 'FileSystem',
    component: () => import('@/components/test/FileSystem.vue')
  },
  {
    path: 'LayerLoader',
    name: 'LayerLoader',
    component: () => import('@/components/test/LayerLoader.vue')
  },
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
    path: 'GeoVTControl',
    name: 'GeoVTControl',
    component: () => import('@/components/test/GeoVTControl.vue')
  },
  {
    path: 'EnvThree',
    name: 'EnvThree',
    component: () => import('@/components/test/EnvThree.vue')
  }
];

export default testRoute;
