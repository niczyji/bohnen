<script setup lang="ts">
const client = useSupabaseClient()
const email = ref('')
const password = ref('')

const signIn = async () => {
  const { error } = await client.auth.signInWithPassword({
    email: email.value,
    password: password.value
  })
  if (!error) {
    return navigateTo('/app') // wohin nach Login?
  }
  alert(error.message)
}
</script>

<template>
  <form class="p-6 max-w-sm mx-auto space-y-3" @submit.prevent="signIn">
    <input
      v-model="email"
      type="email"
      placeholder="Email"
      class="input input-bordered w-full"
    />
    <input
      v-model="password"
      type="password"
      placeholder="Password"
      class="input input-bordered w-full"
    />
    <button class="btn btn-primary w-full">Login</button>
  </form>
</template>
