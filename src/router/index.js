import Vue from 'vue'
import Router from 'vue-router'
import OrganizationForm from '../components/companyDetailForm.vue'
import SuccessPage from '../components/SuccessPage.vue'

Vue.use(Router)

export default new Router({
  mode: 'history',
  routes: [
    {
      path: '/',
      component: OrganizationForm
    },
    {
      path: '/success',
      component: SuccessPage
    }
  ]
})