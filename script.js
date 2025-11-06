// function getData(dataId, getNextData) {
//   setTimeout(() => {
//     console.log("data", dataId);
//     if (getNextData) {
//       getNextData();
//     }
//   }, 2000);
// }

// getData(1, () => {
//   getData(2, () => {
//     getData(3);
//   });
// });0

// let promise = new Promise((resolve, reject) => {
//   console.log("im a promise");
//   // resolve("200");
//   // reject("something went wrong");
// });

// function getData(dataId) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("data", dataId);
//       resolve("success");
//       // reject("network eror");
//     }, 4000);
//   });
// }
// getData(1).then((result) => {
//   console.log(result);
//   getData(2).then(() => {
//     console.log(result);
//     getData(3).then(() => {
//       console.log(result);
//     });
//   });
// });

// getData(1)
//   .then((result) => {
//     return getData(2);
//   })
//   .then((result) => {
//     return getData(3);
//   })
//   .then((result) => {
//     console.log(result);
//   });

// function api() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       console.log("weather data");
//       resolve("success");
//     }, 3000);
//   });
// }

function getData(dataId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("data", dataId);
      resolve("success");
    }, 3000);
  });
}

(async function () {
  console.log("fetching data 1....");
  await getData(1);
  console.log("fetching data 2....");
  await getData(2);
  console.log("fetching data 3....");
  await getData(3);
})();
