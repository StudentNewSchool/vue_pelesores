
<template>
  <div class="col-md-4">
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">{{ pet.name }}</h5>
        <p class="card-text">Breed: {{ pet.breed }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ pet: Object });
</script>
