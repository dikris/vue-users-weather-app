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
    ]
})

export default router