function  onlyCharacter(str) {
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



const string = "Cy   bar- At  tac k  ";
const call = onlyCharacter("Serv er : : Do wn");
console.log(call);