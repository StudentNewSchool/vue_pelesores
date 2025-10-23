<template>
  <div class="p-4 border rounded shadow-sm">
    <h2 class="mb-3">Pet Manager 🐾</h2>

    <form @submit.prevent="savePet" class="p-3 mb-4 border rounded bg-light">
      <h4 class="mb-3">{{ isEditing ? 'Edit Pet' : 'Add New Pet' }}</h4>
      <input v-model="currentPet.name" class="form-control mb-2" placeholder="Pet Name" required />
      <input v-model="currentPet.breed" class="form-control mb-2" placeholder="Pet Breed" required />
      <button type="submit" class="btn btn-primary me-2">
        {{ isEditing ? 'Update Pet' : 'Save Pet' }}
      </button>
      <button v-if="isEditing" @click="cancelEdit" type="button" class="btn btn-secondary">
        Cancel Edit
      </button>
    </form>

    <h3>Pet List</h3>
    <ul class="list-group">
      <li v-for="pet in pets" :key="pet.id" class="list-group-item d-flex justify-content-between align-items-center">
        {{ pet.name }} ({{ pet.breed }})

        <div>
          <button @click="editPet(pet)" class="btn btn-sm btn-warning me-2">Edit</button>
          <button @click="deletePet(pet.id)" class="btn btn-sm btn-danger">Delete</button>
        </div>
      </li>
      <li v-if="pets.length === 0" class="list-group-item text-muted">No pets added yet!</li>
    </ul>
  </div>
</template>

<script>
export default {
  data() {
    return {
      pets: [
        { id: 1, name: 'Fido', breed: 'Golden Retriever' },
        { id: 2, name: 'Whiskers', breed: 'Siamese' },
      ],
      currentPet: { id: null, name: '', breed: '' },
      isEditing: false,
      nextId: 3,
    };
  },
  methods: {
    savePet() {
      if (this.isEditing) {
        const index = this.pets.findIndex(p => p.id === this.currentPet.id);
        if (index !== -1) {
          this.pets.splice(index, 1, { ...this.currentPet });
        }
        this.cancelEdit();
      } else {
        const newPet = {
          id: this.nextId++,
          name: this.currentPet.name,
          breed: this.currentPet.breed
        };
        this.pets.push(newPet);
        this.resetForm();
      }
    },

    editPet(pet) {
      this.currentPet = { ...pet };
      this.isEditing = true;
    },

    resetForm() {
      this.currentPet = { id: null, name: '', breed: '' };
    },

    cancelEdit() {
      this.resetForm();
      this.isEditing = false;
    },

    deletePet(petId) {
      this.pets = this.pets.filter(pet => pet.id !== petId);
      if (this.currentPet.id === petId) {
        this.cancelEdit();
      }
    },
  },
};
</script>

<style>
.list-group-item {
  margin-bottom: 5px;
}
</style>