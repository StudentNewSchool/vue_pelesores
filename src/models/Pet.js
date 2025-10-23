
export default class Pet {
  constructor(name, breed) {
    this.id = Date.now();
    this.name = name;
    this.breed = breed;
  }
}
