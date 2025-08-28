<script setup lang="ts">
const rc = useRuntimeConfig()
console.log('supabaseUrl:', rc.public.supabaseUrl)
console.log('supabaseKey set?', !!rc.public.supabaseKey)
useSeoMeta({
  title: 'Bohnen Website – Schnelle, einfache Rezepte',
  description: 'Gesunde Bohnen-Rezepte, Tipps & Einkaufsguides.',
  ogTitle: 'Bohnen Website – Schnelle, einfache Rezepte',
  ogDescription: 'Gesunde Bohnen-Rezepte, Tipps & Einkaufsguides.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  ogImage: '/og/default.png'
})

useSchemaOrg([
  defineWebSite({ name: 'Bohnen Website', url: 'https://example.com' }),
  defineOrganization({ name: 'Bohnen UG' })
])
</script>

<template>
  <main class="prose mx-auto p-6">
    <h1>Lecker & gesund: Bohnen!</h1>
    <p>Starte hier…</p>
  </main>
</template>
