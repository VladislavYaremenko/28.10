//1
// const car = {
//   manufacturer: "Mercedes-Benz",
//   model: "Vito",
//   year: 2014,
//   averageSpeed: 80,

//   showInfo() {
//     console.log(`Виробник: ${this.manufacturer}`);
//     console.log(`Модель: ${this.model}`);
//     console.log(`Рік випуску: ${this.year}`);
//     console.log(`Середня швидкість: ${this.averageSpeed} км/год`);
//   },

//   calculateTime(distance) {
//     let time = distance / this.averageSpeed;
//     const breaks = Math.floor(time / 4);
//     time += breaks;
//     return time;
//   }
// };
// car.showInfo();
// const carTime = car.calculateTime(400);
// console.log(time);

//3
const time = {
  hours: 20,
  minutes: 30,
  seconds: 45,

  showTime() {
    const pad = (num) => String(num).padStart(2, '0');
    console.log(`${pad(this.hours)}:${pad(this.minutes)}:${pad(this.seconds)}`);
  },

  addSeconds(sec) {
    let total = this.hours * 3600 + this.minutes * 60 + this.seconds + sec;
    this.hours = Math.floor((total / 3600) % 24);
    this.minutes = Math.floor((total % 3600) / 60);
    this.seconds = total % 60;
  },

  addMinutes(min) {
    this.addSeconds(min * 60);
  },

  addHours(hr) {
    this.addSeconds(hr * 3600);
  }
};
time.showTime();
time.addSeconds(30);
time.showTime();
time.addMinutes(45);
time.showTime();
time.addHours(5);
time.showTime();
