
<script setup>
import { useRouter } from 'vue-router';
import PetForm from '../components/PetForm.vue';
import Pet from '../models/Pet.js';
import { ref } from 'vue';

const pets = ref(JSON.parse(localStorage.getItem('pets')) || []);
const router = useRouter();

const addPet = (petData) => {
  const newPet = new Pet(petData.name, petData.breed);
  pets.value.push(newPet);
  localStorage.setItem('pets', JSON.stringify(pets.value));
  router.push('/'); // Redirect to the home page
};
</script>

<template>
  <div class="container mt-4">
    <h2>Add a New Pet</h2>
    <PetForm @add-pet="addPet" />
  </div>
</template>
