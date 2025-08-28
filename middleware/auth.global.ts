export default defineNuxtRouteMiddleware((to) => {
    const user = useSupabaseUser()
    if (to.path.startsWith('/app') && !user.value) return navigateTo('/login')
  })