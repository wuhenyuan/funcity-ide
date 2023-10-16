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
    path: 'DataLoader',
    name: 'DataLoader',
    component: () => import('@/components/test/DataLoader.vue')
  }
];

export default testRoute;
