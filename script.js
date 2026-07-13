// "Parrot" (Chat Simulation)

// let lettersOnlyRule = /^[a-zA-Z]+$/

// let start = true

// while(start){
//     let parrot = prompt("Please write something: (Just type quiet to silence the parrot)")
//     if (parrot === null) {
//         alert("You logged out!")
//         break
//     } else if(parrot.trim() === ""){
//         alert("Empty space is forbidden!")
//     } else if(!isNaN(parrot)){
//         alert("Numbers are forbidden!")
//     } else if(!lettersOnlyRule.test(parrot)){
//         alert("Please enter only letters! Symbols or characters are forbidden!")
//     } else if(parrot === "Quiet" || parrot === "quiet" || parrot === "QUIET") {
//         alert("PARROT FELL ASLEEP")
//         break
//     } else {
//         alert(parrot)
//     }
// }


console.log("-----------------------------------------")


// Protected Login System

// let password = 12345678

// for(let attempt = 3; attempt >= 1; attempt--){
//     let loginPassword = prompt("Please enter your password:")
//     if (loginPassword === null) {
//         alert("You exited the system without entering your password!")
//         break
//     } else if(loginPassword.trim() === ""){
//         alert("Empty space is forbidden!")
//         attempt++
//     } else if (loginPassword == password){
//         alert("Your password is correct. You logged in successfully...")
//         break
//     } else {
//         let remainingAttempts = attempt - 1
//         if (remainingAttempts == 2) {
//             alert(`Your password is incorrect! You have ${remainingAttempts} attempts left. Please try again!`)
//         } else if(remainingAttempts == 1){
//             alert(`Your password is incorrect! This is your last attempt. Otherwise, the system will be locked!`)
//         } else {
//             alert("Your password is incorrect! You have no attempts left. The system is locked!"); 
//         }
//     }
// }


console.log("-----------------------------------------")


// Text-Based Dungeon Escape (Path Selection)

// let isEscaped = false
// let exit = false

// do {
//     let path = prompt("There are 3 doors in front of you: 1.Right, 2.Left, 3.Forward. Which one do you choose?")
//     if (path === null) {
//         alert("You logged out of the system!")
//         exit = true
//     } else if(path.trim() === ""){
//         alert("Leaving empty spaces is forbidden! Please choose 1 (Right), 2 (Left) or 3 (Forward)! Write as a number 1, 2 or 3!")
//     } else if(isNaN(path)){
//         alert("Entering letters or characters is forbidden! Please choose 1 (Right), 2 (Left) or 3 (Forward)! Write as a number 1, 2 or 3!")
//     } else {
//         path = Number(path)
//         if (!Number.isInteger(path)) {
//             alert("Entering decimal numbers is forbidden! Please choose 1 (Right), 2 (Left) or 3 (Forward)! Write as a number 1, 2 or 3!")
//         } else if(path < 0){
//             alert("You entered a negative number! This is completely wrong! Please choose 1 (Right), 2 (Left) or 3 (Forward)! Write as a number 1, 2 or 3!")
//         } else {
//             switch (path) {
//                 case 1:
//                     alert("You chose the Right side, You hit the wall! Please try to find the right path!")
//                     continue
//                 case 2:
//                     alert("You chose the Left side! You saw a dark pit and stepped back. Please try to find the right path!")
//                     continue
//                 case 3:
//                     alert("You found the exit, Congratulations...")
//                     isEscaped = true
//                     break
//                 default:
//                     alert("Please choose 1, 2 or 3! 1 - Right side, 2 - Left side, 3 - Forward")
//                     break;
//             }
//         }
//     }      
// } while (isEscaped === false && exit === false);


console.log("--------------------------------------------")


// 30 Days Book Reading Tracker

let readDaysCount = 0
let isLoggedOut = false

for(let day = 1; day<=30; day++){
    let question = prompt(`Did you read a book today, on day ${day}? (Yes/No/Pass)`)
    if (question === null) {
        alert("You logged out!")
        isLoggedOut = true
        break
    } else if(question.trim() === ""){
        alert("Empty space is forbidden!")
        day--
    } else if(!isNaN(question)){
        alert("Numbers are forbidden! Please reply as Yes/No/Pass.")
        day--
    } else{
        if (question === "Yes" || question === "yes" || question === "YES") {
            readDaysCount++
        } else if(question === "No" || question === "no" || question === "NO"){
            continue
            // Doing nothing!
        } else if(question === "Pass" || question === "pass" || question === "PASS"){
            continue
            // Moving to the next day.
        } else {
            alert("Please write Yes, No, or Pass!")
            day--
        }
    }
}

if (!isLoggedOut) {
    if (readDaysCount > 20) {
        alert("You read a lot of books this month. Great, you should keep it up...")
    } else if(readDaysCount > 10 && readDaysCount <= 20){
        alert("Not bad but you should try a bit harder and read more books!")
    } else {
        alert("Unfortunately, you spent less time reading books this month!")
    }
}