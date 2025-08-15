function  resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    // defining final score;
    let totalNumber = 0;
    for (const i of marks) {
        totalNumber = totalNumber + i;
    }
    // finding the average number;
    const averageNumber = marks.length === 0 ? 0: totalNumber / marks.length;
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

const sample = [34, 19, 100, 50, 36, 58];

const check = resultReport(sample);
console.log(check);