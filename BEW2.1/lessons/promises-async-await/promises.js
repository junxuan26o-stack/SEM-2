const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    reject("I just want to simulate an error with Promise Chaining");
  }, 2000);
});
console.log(promise);

// You need to use something called Then and Catch
promise
  .then((value) => console.log(value)) // Promise is resolved
  .catch((error) => console.log("Error: ", error))
  .finally(() => console.log("Promise is settled!"));
//Technically , we can put a variable in .finally. But, why? The value will always be undefined

let promiseChain = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve(1);
  }, 1000);
});

promiseChain
  .then((value) => {
    console.log("First .then() value: ", value);
    return value + 1;
  })
  .then((value) => {
    console.log("Second .then() value: ", value);
    //Error Propagation - to spread , multiply , or transmit something
    //Meaning you are transmitting an error mid-way
    throw new Error("Error in the second promise"); //Toggle this lane to see the diff
    return value + 5;
  })
  .then((finalValue) => {
    console.log("Final value of last .then is: ", finalValue);
  })
  .catch((error) => console.log("Error: ", error))
  .finally(() => console.log("Clean-Up actions"));

//   Promise API (Promise All)

const promise1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise 1 completed");
  }, 2000);
});

const promise2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    // resolve("Promise 2 completed");
    reject("Promise 2 error");
  }, 2000);
});

Promise.all([promise1, promise2])
  .then(values => console.log(values))
  .catch(error=> console.log("Error : ", error));
