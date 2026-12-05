const cba = {
  user: "jatin2maoin",
  greet() {
    return {
      greet2(name) {
        console.log("hi" + this.user + name);
      },
    };
  },
};

const func = cba.greet().greet2;
const binded = func.bind({ user: "haha" }, ["np"]);
binded();
