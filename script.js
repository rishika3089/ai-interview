let questions = [
"Tell me about yourself",
"What are your strengths?",
"Why should we hire you?",
"Describe a challenging project",
"What are your career goals?"
];

function startInterview(){

let random = Math.floor(Math.random()*questions.length);

document.getElementById("questionBox").innerText =
"AI Interviewer: " + questions[random];

}

function submitAnswer(){

let answer = document.getElementById("answerInput").value.toLowerCase();

let feedback="";

if(answer.length < 10){

feedback="AI Feedback: Your answer is too short.";

}

else if(answer.includes("team") || answer.includes("project")){

feedback="AI Feedback: Good! Mentioning teamwork or projects is great.";

}

else{

let responses=[
"AI Feedback: Good answer but add more details.",
"AI Feedback: Try explaining with an example.",
"AI Feedback: Nice response but be more specific."
];

let random=Math.floor(Math.random()*responses.length);

feedback=responses[random];

}

document.getElementById("feedback").innerText=feedback;

}