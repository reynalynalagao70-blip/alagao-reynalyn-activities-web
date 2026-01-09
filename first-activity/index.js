console.log ("Hello World");
console.log("jdjjdjdhdhhdhhdhhdh");

var name = "Reynalyn";
console.log(name);
console.log("Name:", name);
console.log("Name: " + name);

//NEW 
let fname = "Reynalyn";
fname = "Dang";
const lname = "Alagao";
console.log("My name is " + fname + " " + lname);

const first = 20;
const second = 50;
const sum = first + second;
console.log("The sum is", sum);
const difference = second - first;
console.log("The difference is:", difference);
const product = first * second;
console.log("The Product is:", product);
const quotient = second / first;
console.log("The Quotient is:", quotient);

//LOOPS
for(let a = 0; a<= 5; a++){
    console.log(a);
}

let counter = 0; 
while(counter > 0){
    console.log(counter);
    counter--;
}


const student = ["Trisha", "Reynalyn", "Jovelyn"];
student.forEach((s) => {
    console.log("Hello ", s);
});


const ages = [18, 10, 20, 9, 100];

for (let i = 0; i < ages.length; i++) {
  const age = ages[i];

  if (age >= 18) {
    console.log(age + " is legal age");
  } else {
    console.log(age + " is minor");
  }
}


