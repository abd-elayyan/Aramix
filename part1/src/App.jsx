const a = [1, 2, 3, 4, 5];
const [f, s, ...r] = a;
//  ..r collect the rest of the array .
console.log(f, s, r);

const arto = {
  name: "arto",
  age: 44,
  greet: function () {
    console.log("hello , this is ", this.name, ", age : ", this.age);
  },
};

arto.greet();

arto.older = function () {
  this.age = this.age + 1;
};
arto.older();
console.log(arto.age);

const App = () => {
  return (
    <div>
      <p> </p>
    </div>
  );
};

export default App;
