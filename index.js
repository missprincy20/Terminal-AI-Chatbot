//import { askGroq } from "./services/groq.js";

//async function main() {
  //const response = await askGroq("Who are you?");

  //console.log(response);
//}

//main();



//import { askGemini } from "./services/gemini.js";

//async function main() {
  //const response = await askGemini("Who are you?");

  //console.log(response);
//}


//main();



//import { generateResponse } from "./utils/fallback.js";

//async function main() {

  //const response =
    //await generateResponse(
      //"What is AI?",
      //"gemini"
    //);
//
  //console.log(response);
//}

//main();


import readline from "readline";
import { generateResponse } from "./utils/fallback.js";

let model = "groq";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("AI Chat Started");
console.log("Current Model: Groq");

function chat() {

    rl.question("\nYou: ", async (input) => {

        if (!input.trim()) {
            console.log("Please enter something");
            return chat();
        }

        if (input === "/exit") {
            console.log("Goodbye!");
            rl.close();
            return;
        }

        if (input === "/groq") {
            model = "groq";
            console.log("Using Groq");
            return chat();
        }

        if (input === "/gemini") {
            model = "gemini";
            console.log("Using Gemini");
            return chat();
        }

        if (input === "/help") {

    console.log(`
Commands:

/groq    - Switch to Groq
/gemini  - Switch to Gemini
/help    - Show commands
/exit    - Exit chatbot
    `);

    return chat();
}

if (input === "/clear") {

    console.clear();

    return chat();
}

       // const answer =
            //await generateResponse(input, model);

        //console.log("\nAI:", answer);

        try {

    const answer =
        await generateResponse(input, model);

    console.log("\nAI:", answer);

}
catch(error) {

    console.log(
        "Something went wrong."
    );

    console.log(
        error.message
    );
}    


        chat();
    });
}

chat();
