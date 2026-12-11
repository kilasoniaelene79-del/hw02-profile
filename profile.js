
// შრომამ შექმნა ადამიანი

const fullName = "ელენე";
const city = "თბილისი";

let age = 23;
let completedLectures = 2;
let isStudent = true;

// გავლილ ლექციებს ვუმატებთ 1-ს

completedLectures = completedLectures + 1

console.log(`=== პროფილის ბარათი ===
სახელი: ${fullName}
ქალაქი: ${city}
ასაკი: ${age}
გავლილი ლექციები: ${completedLectures}
სტუდენტი: ${isStudent}`);

console.log("--- ტიპები (typeof) ---");
console.log("fullName:", typeof fullName);
console.log("age:", typeof age);
console.log("isStudent:", typeof isStudent)