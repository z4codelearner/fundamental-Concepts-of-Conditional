/**
 * if Statement কি?
 *  *if হলো JavaScript-এর একটি condition checking স্টেটমেন্ট।
 *  *মানে: যদি কোনো শর্ত (condition) সত্য হয়, তাহলে একটি নির্দিষ্ট কোড ব্লক চালাও।
 *  
 *  *🛠️ গঠন (Syntax):
 *  *if (condition) {
      // যদি condition সত্য হয়, তাহলে এই কোডটি চালাও
      }
      *example 1: (যদি শর্ত সত্য হয়)
      var age = 20;
      if (age >= 18) {
          console.log("You are eligible to vote");
      }
    
      *Explain:
        *এখানে condition হচ্ছে: age >= 18
        *age এর মান ২০, যেটা ১৮ এর চেয়ে বড়, তাই শর্তটা সত্য (true)।
        তাই console.log() লাইনটা চালানো হবে।

        *Example 2: (যদি শর্ত মিথ্যা হয়)
        var age = 15;
        if (age >= 18) {
            console.log("You are eligible to vote");
        }
    
        *Explain:
        *এখানে condition হচ্ছে: age >= 18
        *age এর মান ১৫, যেটা ১৮ এর চেয়ে ছোট, তাই শর্তটা মিথ্যা (false)।
        তাই console.log() লাইনটা চালানো হবে না।

        *Example 3:
        var number = 10;
        if (number % 2 === 0) {
            console.log("The number is even");
        }

        *Explain:
        *এখানে condition হচ্ছে: number % 2 === 0
        *number এর মান ১০, যেটা ২ এর চেয়ে বড়, তাই শর্তটা সত্য (true)।
        তাই console.log() লাইনটা চালানো হবে।
 */

/**
 * *Basic if Statement Structure:
 * if (condition) {
      // যদি condition সত্য হয়, তাহলে এই কোডটি চালাও
      }
 *
 * *2. Structure: if....else
 * if (condition) {
      // যদি condition সত্য হয়, তাহলে এই কোডটি চালাও
      } else {
      // যদি condition মিথ্যা হয়, তাহলে এই কোডটি চালাও
      }

    *Example:
    var age = 20;
    if (age >= 18) {
        console.log("You are eligible to vote");
    } else {
        console.log("You are not eligible to vote");
    }

    *Explain:
    *এখানে condition হচ্ছে: age >= 18
    *age এর মান ২০, যেটা ১৮ এর চেয়ে বড়, তাই শর্তটা সত্য (true)।
    তাই console.log() লাইনটা চালানো হবে।

 * *3. Structure: if....else if....else
 * if (condition) {
      // যদি condition সত্য হয়, তাহলে এই কোডটি চালাও
      } else if (condition) {
      // যদি condition সত্য হয়, তাহলে এই কোডটি চালাও
      } else {
      // যদি condition মিথ্যা হয়, তাহলে এই কোডটি চালাও
      }

      *Example:
      var age = 15;
      if (age >= 18) {
          console.log("You are eligible to vote");
      } else if (age >= 13) {
          console.log("You are a teenager");
      } else {
          console.log("You are not eligible to vote");
      }
 */


// if(3 < 10){
//     console.log("i have a smaller value");
// }
// if(13 < 10){
//     console.log("i have a smaller value");
// }

// var biryaniPrice = 250;

// if (biryaniPrice < 300) {
//     console.log("may be i can eat biryani")
// }

var weight = 40;
if (weight < 20){
    console.log('i will carry it by myself')
} else {
    console.log('i will take a rickshaw')
}