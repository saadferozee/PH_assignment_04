/**
 * Saad Ferozee 
 * PH Assignment 04.
 */

// Problem no. 1 (solved)
function totalFine(fare) {
    if (typeof fare !== "number" || fare < 1) {
        return "Invalid";
    }
    const fine = fare + (fare * 0.2) + 30;
    return fine;
}


// Problem no. 2 (solved)
function onlyCharacter(str) {
    if (typeof str !== 'string') {
        return "Invalid"
    }
    let finalWord = "";
    for (const i of str) {
        if (i === " ") {
            continue;
        } else {
            finalWord = finalWord + i;
        }
    }
    finalWord = finalWord.toUpperCase();
    return finalWord;
}


// Problem no. 3 (solved)
function bestTeam(player1, player2) {
    if (typeof player1 !== "object" || Array.isArray(player1)) {
        return "Invalid";
    } else if (typeof player2 !== "object" || Array.isArray(player2)) {
        return "Invalid"
    }
    let team1 = player1.foul + player1.cardY + player1.cardR;
    let team2 = player2.foul + player2.cardY + player2.cardR;
    if (team1 < team2) {
        return player1.name;
    } else if (team2 < team1) {
        return player2.name;
    } else {
        return "Tie";
    }
}


// Problem no. 4 (solved)
function isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    } else if (arr1.length !== arr2.length) {
        return false;
    } else {
        for (const i in arr1) {
            if (arr1[i] !== arr2[i]) {
                return false;
            }
        }
        return true;
    }
}


// Problem no. 5 (solved)
function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    // defining final score;
    let totalNumber = 0;
    for (const i of marks) {
        totalNumber = totalNumber + i;
    }
    // finding the average number;
    const averageNumber = marks.length === 0 ? 0 : totalNumber / marks.length;
    // counting fail subjects;
    let failSubjects = 0;
    let passSubjects = 0;
    for (const i of marks) {
        if (i <= 40) {
            failSubjects = failSubjects + 1;
        } else {
            passSubjects = passSubjects + 1;
        }
    }
    // cooking final output;
    let output = {
        finalScore: Math.round(averageNumber),
        pass: passSubjects,
        fail: failSubjects,
    }
    return output;
}



/**
 * Testing start.
 */

// const test1 = totalFine(200);
// console.log(test1);
// const test2 = onlyCharacter("serv er :: d w    on");
// console.log(test2);
// const test3 = bestTeam({name: "Brazil", foul: 5, cardY: 1, cardR: 0}, {name: "Argentina", foul: 7, cardY: 1, cardR: 0});
// console.log(test3);
// const test4 = isSame([34,5, 7, 9], [34, 5, 9, 7]);
// console.log(test4);
// const test5 = resultReport([98, 87, 67, 91, 92, 33, 87])
// console.log(test5);