<template>
    <div class="flex flex-col items-center justify-center gap-2">
        <h2>{{ capitalize(pokemonName) }}</h2>
        <figure class="hover-gallery max-w-60">
            <img v-for="(url, index) in images" :key="index" :src="url" :alt="url">
        </figure>
    </div>
</template>

<script setup>
import { usePokemonService } from '@/services';
import { onMounted, ref } from 'vue';

const images = ref([])
const service = usePokemonService()
const props = defineProps({
    pokemonName: String,
    pokemonURL: String
})

function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

onMounted(async () => {
    const id = props.pokemonURL.split("/").filter(Boolean).pop();

    if (id) {
        const response = await service.getById(id)
        delete response.sprites.other
        delete response.sprites.versions
        images.value.push(response.sprites.front_default)
        images.value.push(response.sprites.back_default)
        images.value.push(response.sprites.front_default)
    }
})

</script>