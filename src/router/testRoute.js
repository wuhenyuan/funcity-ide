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
  }
];

export default testRoute;
