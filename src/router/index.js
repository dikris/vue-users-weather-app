import { createRouter, createWebHistory } from 'vue-router'
import UserListView from '../views/UserListView.vue'
import UserDetailView from '../views/UserDetailView.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'users',
            component: UserListView
        },
        {
            path: '/users/:id',
            name: 'user-detail',
            component: UserDetailView,
            props: true
        }
    ],
    scrollBehavior(to, from, savedPosition) {
        if (to.name === 'user-detail') {
            return {
                top: 0,
                behavior: 'smooth'
            }
        }

        return savedPosition || {}
    }
})

export default router