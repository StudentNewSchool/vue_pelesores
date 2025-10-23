
<script setup>
//akong ge define sir kay aron ma specify ug tawag si Home nga table.
defineOptions({
  name: 'HomePage',
});
import { ref, onMounted } from 'vue';
import PetCard from '../components/PetCard.vue';

const pets = ref([]);

onMounted(() => {

  const storedPets = JSON.parse(localStorage.getItem('pets')) || [];
  pets.value = storedPets;
});
</script>

<template>
  <div class="container mt-4">
    <div class="row">
      <PetCard v-for="pet in pets" :key="pet.id" :pet="pet" />
    </div>
  </div>
</template>
