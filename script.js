// var firstName = prompt("Enter first name")
// var lastName = prompt("Enter last name")

// var fullName = firstName + " " + lastName

// alert("Hello " + fullName);  



// var mobile = prompt("Enter your favorite mobile")

// document.write("My favorite phone is: " + mobile + "<br>")
// document.write("Length of string: " + mobile.length);


// var word = "Pakistani"

// document.write("String: " + word + "<br>")
// document.write("Index of 'n': " + word.indexOf("n"));



// var text = "Hello World"

// document.write("String: " + text + "<br>")
// document.write("Last index of 'l': " + text.lastIndexOf("l"));



// var word = "Pakistani"

// document.write("Character at index 3: " + word.charAt(3))


// var firstName = prompt("Enter first name")
// var lastName = prompt("Enter last name")

// var fullName = firstName.concat(" ", lastName)

// alert("Hello " + fullName)
// ;

// var city = "Hyderabad"

// var newCity = city.replace("Hyder", "Islam")

// document.write("City: " + newCity);



// var message = "Ali and Sami are best friends. They play cricket and football together."

// var newMessage = message.replace(/and/g, "&")

// document.write(newMessage);



// var str = "472"

// var num = Number(str)

// document.write("Value: " + str + "<br>")
// document.write("Type: " + typeof str + "<br>")
// document.write("Value: " + num + "<br>")
// document.write("Type: " + typeof num);



// var input = prompt("Enter text")

// document.write("User input: " + input + "<br>")
// document.write("Upper case: " + input.toUpperCase())


// var input = prompt("Enter text")

// var firstLetter = input.charAt(0).toUpperCase()
// var remaining = input.slice(1).toLowerCase()

// document.write("Title case: " + firstLetter + remaining);



// var num = 35.36

// var str = num.toString()
// var result = str.replace(".", "")

// document.write(result);



// var username = prompt("Enter username")

// if (username.includes("@") || username.includes(".") || username.includes(",") || username.includes("!")) {
//     alert("Please enter valid username")
// } else {
//     alert("Valid username")
// };




// var items = ["cake", "apple pie", "cookie", "chips", "patties"]

// var userInput = prompt("Welcome! What do you want?").toLowerCase()

// var found = false

// for (var i = 0 i < items.length i++) {
//     if (items[i] === userInput) {
//         found = true
//         break
//     }
// }

// if (found) {
//     alert(userInput + " is available")
// } else {
//     alert(userInput + " is not available")
// };



// var password = prompt("Enter password")

// if (password.length < 6) {
//     alert("Password must be at least 6 characters")
// } else if (!isNaN(password[0])) {
//     alert("Password should not start with number")
// } else {
//     alert("Valid password")
// };




// var university = "University of Karachi"

// var arr = university.split("")

// for (var i = 0 i < arr.length i++) {
//     document.write(arr[i] + "<br>")
// }



// var input = prompt("Enter text")

// var lastChar = input.charAt(input.length - 1)

// document.write("Last character: " + lastChar);


// var text = "The quick brown fox jumps over the lazy dog"

// var count = 0

// var words = text.toLowerCase().split(" ")

// for (var i = 0 i < words.length i++) {
//     if (words[i] === "the") {
//         count++
//     }
// }

// document.write("Occurrences of 'the': " + count);



// var num = +prompt("Enter a positive number")

// document.write("Number: " + num + "<br>")
// document.write("Round off: " + Math.round(num) + "<br>")
// document.write("Floor value: " + Math.floor(num) + "<br>")
// document.write("Ceil value: " + Math.ceil(num));



// var num = +prompt("Enter a negative decimal number")

// document.write("Number: " + num + "<br>")
// document.write("Round off: " + Math.round(num) + "<br>")
// document.write("Floor value: " + Math.floor(num) + "<br>")
// document.write("Ceil value: " + Math.ceil(num));


// var num = +prompt("Enter a number")

// var absValue = Math.abs(num)

// document.write("Absolute value of " + num + " is " + absValue);


// var dice = Math.floor(Math.random() * 6) + 1

// document.write("Random dice value: " + dice);



// var toss = Math.floor(Math.random() * 2) + 1

// if (toss === 1) {
//     document.write("Heads")
// } else {
//     document.write("Tails")
// };


// var num = Math.floor(Math.random() * 100) + 1

// document.write("Random number between 1 and 100: " + num)


// var weight = prompt("Enter your weight")

// var parsedWeight = parseFloat(weight)

// document.write("Your weight is: " + parsedWeight + " kg") ;


// var secret = Math.floor(Math.random() * 10) + 1

// var guess = +prompt("Guess a number between 1 to 10")

// if (guess === secret) {
//     alert("Congratulations! You guessed the correct number")
// } else {
//     alert("Try again! Secret number was " + secret)
// };


// var now = new Date()

// document.write(now)




// var now = new Date()

// var months = ["January","February","March","April","May","June","July","August","September","October","November","December"]

// var month = months[now.getMonth()]

// alert("Current Month: " + month);




// var now = new Date()

// var days = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]

// var day = days[now.getDay()]

// alert("Today is: " + day)




// var now = new Date()

// var day = now.getDay()

// if (day === 0 || day === 6) {
//     alert("It's Fun day")
// }




// var now = new Date()

// var date = now.getDate()

// if (date < 16) {
//     document.write("First fifteen days of the month")
// } else {
//     document.write("Last days of the month")
// }




// var now = new Date()

// var minutes = now.getTime() / (1000 * 60)

// document.write("Minutes since Jan 1, 1970: " + minutes)



// var now = new Date()

// var hours = now.getHours()

// if (hours < 12) {
//     alert("It's AM")
// } else {
//     alert("It's PM")
// }



// var laterDate = new Date(2020, 11, 31)

// document.write(laterDate)


// var ramadan = new Date("June 18, 2015")
// var today = new Date()

// var diff = today - ramadan

// var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24))

// alert(daysPassed + " days have passed since 1st Ramadan 2015")


// var refDate = new Date()
// var start2015 = new Date("Jan 1, 2015")

// var diff = refDate - start2015

// var seconds = Math.floor(diff / 1000)

// document.write("Seconds since 2015: " + seconds)



// var now = new Date()

// document.write("Current date: " + now + "<br>")

// now.setHours(now.getHours() + 1)

// document.write("After 1 hour: " + now)


// var now = new Date()

// now.setFullYear(now.getFullYear() - 100)

// alert("100 years back: " + now)


// var age = +prompt("Enter your age")

// var currentYear = new Date().getFullYear()

// var birthYear = currentYear - age

// document.write("Your birth year is: " + birthYear)



// var customerName = "Ali"
// var month = "April"

// var units = 410
// var chargesPerUnit = 16

// var netAmount = units * chargesPerUnit
// var lateSurcharge = 350
// var grossAmount = netAmount + lateSurcharge

// document.write("<h2>K-Electric Bill</h2>")
// document.write("Customer Name: " + customerName + "<br>")
// document.write("Month: " + month + "<br>")
// document.write("Number of units: " + units + "<br>")
// document.write("Charges per unit: " + chargesPerUnit + "<br><br>")

// document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>")
// document.write("Late Payment Surcharge: " + lateSurcharge.toFixed(2) + "<br>")
// document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2))




// // chapter 38 to 40


// function power(a, b) {
//     let result = 1
//     for (let i = 0 i < b i++) {
//         result = result * a
//     }
//     return result
// }

// console.log(power(2, 3)) 




// function isLeapYear(year) {
//     if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
//         return "Leap Year"
//     } else {
//         return "Not Leap Year"
//     }
// }

// console.log(isLeapYear(2020))




// function calcS(a, b, c) {
//     return (a + b + c) / 2
// }

// function triangleArea(a, b, c) {
//     let S = calcS(a, b, c)
//     let area = Math.sqrt(S * (S - a) * (S - b) * (S - c))
//     return area
// }

// console.log(triangleArea(3, 4, 5))




// function average(m1, m2, m3) {
//     return (m1 + m2 + m3) / 3
// }

// function percentage(m1, m2, m3) {
//     return ((m1 + m2 + m3) / 300) * 100
// }

// function mainFunction() {
//     let m1 = 80, m2 = 70, m3 = 90

//     let avg = average(m1, m2, m3)
//     let per = percentage(m1, m2, m3)

//     console.log("Average:", avg)
//     console.log("Percentage:", per)
// }

// mainFunction()



// function myIndexOf(str, ch) {
//     for (let i = 0 i < str.length i++) {
//         if (str[i] === ch) {
//             return i
//         }
//     }
//     return -1
// }

// console.log(myIndexOf("hello", "e"))



// function removeVowels(str) {
//     let result = ""
//     for (let i = 0 i < str.length i++) {
//         let ch = str[i].toLowerCase()
//         if (ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u') {
//             result += str[i]
//         }
//     }
//     return result
// }

// console.log(removeVowels("hello world"))



// function countVowelPairs(str) {
//     let count = 0

//     for (let i = 0 i < str.length - 1 i++) {
//         let pair = str[i] + str[i + 1]

//         switch (pair) {
//             case "ae": case "ea": case "ui": case "io":
//             case "ou": case "aa": case "ee": case "ii":
//             case "oo": case "uu":
//                 count++
//         }
//     }
//     return count
// }

// console.log(countVowelPairs("Pleases read this application"))




// function toMeters(km) {
//     return km * 1000
// }

// function toFeet(km) {
//     return km * 3280.84
// }

// function toInches(km) {
//     return km * 39370.1
// }

// function toCM(km) {
//     return km * 100000
// }

// let km = 2
// console.log(toMeters(km))
// console.log(toFeet(km))
// console.log(toInches(km))
// console.log(toCM(km))





// function overtimePay(hours) {
//     let overtime = 0

//     if (hours > 40) {
//         overtime = (hours - 40) * 12
//     }

//     return overtime
// }

// console.log(overtimePay(45))





// function currencyNotes(amount) {
//     let notes100 = Math.floor(amount / 100)
//     amount = amount % 100

//     let notes50 = Math.floor(amount / 50)
//     amount = amount % 50

//     let notes10 = Math.floor(amount / 10)

//     console.log("100s:", notes100)
//     console.log("50s:", notes50)
//     console.log("10s:", notes10)
// }

// currencyNotes(380)