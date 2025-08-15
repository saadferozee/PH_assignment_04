function totalFine(fare) {
    if (typeof fare !== "number" || fare < 1) {
        return "Invalid";
    }
    const fine = fare + (fare * 0.2) + 30;
    return fine;
} 


const total = totalFine(200);
console.log(total);