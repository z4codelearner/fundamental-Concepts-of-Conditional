/**
 * Comparison
 * 1. equal: ==
 * 2. not equal: !=
 * 3. bigger than: >
 * 4. less than: <
 * 5. greater than or equal: >=
 * 6. less than or equal: <=
 * ---------------------------
 * 7. and: &&
 * 8. or: ||
 * ---------------------------
 * 9. strict equal: ===
 * 10. strict not equal: !==
 */

// বড় থেকে ছোট কিনা জানতে

// explain: Is 5 bigger than 10? Answer: false
// console.log(5 > 10);

// ছোট থেকে বড় কিনা জানতে

// explain: Is 5 less than 10? Answer: true
// console.log(5 < 10);

// বড় অথবা সমান কিনা জানতে

// explain: Is 10 greater than or equal to 10? Answer: true
// console.log(10 >= 10);

// explain: Is 15 greater than or equal to 10? Answer: true
// console.log(15 >= 10);

// explain: Is 5 greater than or equal to 10? Answer: false
// console.log(5 >= 10);


// ছোট অথবা সমান কিনা জানতে

// explain: Is 5 less than or equal to 10? Answer: true
// console.log(5 <= 10);

// explain: Is 10 less than or equal to 10? Answer: true
// console.log(10 <= 10);

// explain: Is 15 less than or equal to 10? Answer: false
// console.log(15 <= 10);




// -----------------------------------------------
var peyaraPrice = 50;
var applePrice = 350;
// console.log(peyaraPrice > applePrice);
// console.log(applePrice < peyaraPrice);










// সমান কিনা জানতে

// explain: Is 5 equal to 10? Answer: false
// console.log(5 == 10);

// explain: Is 10 equal to 5? Answer: false
// console.log(10 == 5);

// explain: Is 10 equal to 10? Answer: true
// console.log(10 == 10);

/**
 * 1. loose equality: == 
 * 
 * explain: == হচ্ছে loose equality operator, এটা শুধু value (মানে) চেক করে, টাইপ চেক করে না।
 *  এখানে: 10 হলো number এবং '10' হলো string
 * JavaScript স্বয়ংক্রিয়ভাবে '10' কে number-এ রূপান্তর করে এবং তারপর চেক করে:
 * Answer: 10 == 10 → ✅ true
 */
// console.log(10 == '10');


/**
 * 2. strict equality: ===
 * 
 * explain: === হচ্ছে strict equality operator, এটা শুধু value (মানে) ও টাইপ চেক করে।
 *  এখানে: 10 হলো number এবং '10' হলো string এবং টাইপ ভিন্ন, তাই:
 * Answer: 10 === 10 → ❌ false
 */
// console.log(10 === '10');



// অসমান কিনা জানতে

// explain: Is 5 not equal to 10? Answer: true
// console.log(5 != 10);

// explain: Is 10 not equal to 10? Answer: false
// console.log(10 != 10);

/**
 * 3. strict not equal: !==
 * 
 * explain: !== মানে strict not equal। এটা চেক করে value বা type যেকোনো একটাও আলাদা হলে true রিটার্ন করবে।
 *  এখানে: 10 হলো number এবং '10' হলো string এবং টাইপ ভিন্ন, তাই:
 * Answer: 10 !== 10 → ✅ true
 */
// console.log(10 !== '10');


