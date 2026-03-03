const arr = [
           "stay positive",
           "stay calm",
           "do hardwork",
           "talent beat by hard work",
           "stay safe",
           "cool buddy",
           "stay healthy",
           "do workout",
           "be kind",
           "be helpful"
]

// math.floor(math.random(max-min+1))+min;



const btn = document.getElementById("btn");
const quiz = document.getElementById("h3")

btn.addEventListener('click',  ()=>{
    const random = Math.floor(Math.random()*(10-0));
    quiz.textContent=arr[random];
});