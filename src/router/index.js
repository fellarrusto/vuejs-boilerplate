import AppLayout from '@/layout/AppLayout.vue'
import UserService from '@/services/UserService'
import { useUserStore } from '@/stores/user'
import { createRouter, createWebHistory } from 'vue-router'

// Check if mock auth is enabled
const MOCK_AUTH_ENABLED = import.meta.env.VITE_MOCK_AUTH === 'true'

const authGuard = async (to, from, next) => {
  const token = localStorage.getItem('token')
  const userStore = useUserStore()

  if (!token) {
    return next('/auth/login')
  }

  try {
    const user = await UserService.getCurrentUser()
    userStore.setUser(user)
    return next()
  } catch (err) {
    localStorage.removeItem('token')
    userStore.clearUser()
    return next('/auth/login')
  }
}

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: AppLayout,
            children: [
                {
                    path: '/',
                    name: 'dashboard-original',
                    component: () => import('@/views/pages/dashboard/DashboardOriginal.vue')
                },
                {
                    path: '/uikit/formlayout',
                    name: 'formlayout',
                    component: () => import('@/views/uikit/FormLayout.vue')
                },
                {
                    path: '/uikit/input',
                    name: 'input',
                    component: () => import('@/views/uikit/InputDoc.vue')
                },
                {
                    path: '/uikit/button',
                    name: 'button',
                    component: () => import('@/views/uikit/ButtonDoc.vue')
                },
                {
                    path: '/uikit/table',
                    name: 'table',
                    component: () => import('@/views/uikit/TableDoc.vue')
                },
                {
                    path: '/uikit/list',
                    name: 'list',
                    component: () => import('@/views/uikit/ListDoc.vue')
                },
                {
                    path: '/uikit/tree',
                    name: 'tree',
                    component: () => import('@/views/uikit/TreeDoc.vue')
                },
                {
                    path: '/uikit/panel',
                    name: 'panel',
                    component: () => import('@/views/uikit/PanelsDoc.vue')
                },
                {
                    path: '/uikit/overlay',
                    name: 'overlay',
                    component: () => import('@/views/uikit/OverlayDoc.vue')
                },
                {
                    path: '/uikit/media',
                    name: 'media',
                    component: () => import('@/views/uikit/MediaDoc.vue')
                },
                {
                    path: '/uikit/message',
                    name: 'message',
                    component: () => import('@/views/uikit/MessagesDoc.vue')
                },
                {
                    path: '/uikit/file',
                    name: 'file',
                    component: () => import('@/views/uikit/FileDoc.vue')
                },
                {
                    path: '/uikit/menu',
                    name: 'menu',
                    component: () => import('@/views/uikit/MenuDoc.vue')
                },
                {
                    path: '/uikit/charts',
                    name: 'charts',
                    component: () => import('@/views/uikit/ChartDoc.vue')
                },
                {
                    path: '/uikit/misc',
                    name: 'misc',
                    component: () => import('@/views/uikit/MiscDoc.vue')
                },
                {
                    path: '/uikit/timeline',
                    name: 'timeline',
                    component: () => import('@/views/uikit/TimelineDoc.vue')
                },
                {
                    path: '/pages/empty',
                    name: 'empty',
                    component: () => import('@/views/pages/Empty.vue')
                },
                {
                    path: '/pages/crud',
                    name: 'crud',
                    component: () => import('@/views/pages/Crud.vue')
                },
                {
                    path: '/documentation',
                    name: 'documentation',
                    component: () => import('@/views/pages/Documentation.vue')
                }
            ]
        },
        {
                path: '/:catchAll(.*)*',
                redirect: '/notfound'
        },
        {
            path: '/notfound',
            name: 'notfound',
            component: () => import('@/views/pages/auth/NotFound.vue')
        },
        {
            path: '/landing',
            name: 'landing',
            component: () => import('@/views/pages/Landing.vue')
        },
        {
            path: '/auth/login',
            name: 'login',
            component: () => import('@/views/pages/auth/Login.vue')
        },
        {
            path: '/auth/access',
            name: 'accessDenied',
            component: () => import('@/views/pages/auth/Access.vue')
        },
        {
            path: '/auth/error',
            name: 'error',
            component: () => import('@/views/pages/auth/Error.vue')
        }
    ]
});

router.beforeEach(async (to, from, next) => {
  const publicPaths = ['/auth/login', '/auth/access', '/auth/error', '/landing'];
  const authRequired = !publicPaths.includes(to.path);
  const token = localStorage.getItem('token');
  const userStore = useUserStore();

  if (!authRequired) return next();

  if (!token) {
    userStore.clearUser();
    return next('/auth/login');
  }

  try {
    if (!userStore.user) {
      // If mock auth is enabled, restore user from localStorage
      if (MOCK_AUTH_ENABLED) {
        const mockUser = localStorage.getItem('mockUser')
        if (mockUser) {
          userStore.setUser(JSON.parse(mockUser))
        } else {
          throw new Error('No mock user found')
        }
      } else {
        const user = await UserService.getCurrentUser();
        userStore.setUser(user);
      }
    }

    // Verifica se la rotta richiede un ruolo specifico
    const allowedRoles = to.meta.roles;
    if (allowedRoles && !allowedRoles.includes(userStore.user.role)) {
      return next('/auth/access'); // o una pagina custom
    }

    return next();
  } catch (err) {
    localStorage.removeItem('token');
    userStore.clearUser();
    return next('/auth/login');
  }
});

export default router;
