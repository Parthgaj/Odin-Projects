class Animal {
  constructor(name) {
    this.name = name;
  }
  getName() {
    return this.name;
  }
  setName(value) {
    this.name = value;
  }
  sound() {
    console.log("this animal makes sound");
  }
}

class Mammal extends Animal {
  sound() {
    super.sound();
    console.log("this animal runs..");
  }
}

const elephant = new Mammal("elephant");

elephant.sound();
