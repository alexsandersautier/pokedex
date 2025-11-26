<template>
    <section ref="listRef" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        <div v-for="pokemon in pokemons" :key="pokemon.name">
            <CardComponent :pokemonURL="pokemon.url" :pokemonName="pokemon.name" />
        </div>
    </section>

    <div v-if="loading" class="p-2 text-center">
        <span class="loading loading-spinner loading-xl"></span>
    </div>
</template>

<script setup>
import CardComponent from '@/components/CardComponent.vue';
import { usePokemonService } from '@/services';
import { onMounted, ref, useTemplateRef } from 'vue';
import { useInfiniteScroll } from '@vueuse/core'
import axios from 'axios';

const listRef = useTemplateRef('listRef')
const loading = ref(false)
const next = ref(null)
const service = usePokemonService()
const pokemons = ref([])

async function getPokemons() {
    const response = await service.getAll()
    next.value = response.next
}

async function getNextPokemons() {
    if (!next.value) return

    const response = await axios.get(next.value)

    pokemons.value.push(...response.data.results)

    next.value = response.data.next
}

async function loadMore() {
    loading.value = true
    await getNextPokemons()
    loading.value = false
}

useInfiniteScroll(
    window,
    loadMore,
    { distance: 1 }
)

onMounted(async () => {
    await getPokemons()
})
</script>
