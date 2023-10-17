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
  }
];

export default testRoute;
