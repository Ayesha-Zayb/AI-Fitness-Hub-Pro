/* ==========================================================
   AI FITNESS HUB PRO
   Main JavaScript
========================================================== */


/* ================= AI TRAINER ================= */


const aiButton = document.querySelector(".ai-box button");
const goalInput = document.querySelector(".ai-box input");
const aiResult = document.querySelector(".ai-result");


if(aiButton){

aiButton.addEventListener("click", function(){

    let goal = goalInput.value.toLowerCase();


    if(goal.includes("weight") || goal.includes("lose")){

        aiResult.innerHTML =
        `
        <h4>Weight Loss Workout Plan</h4>
        <p>
        • 30 minutes cardio<br>
        • Squats and lunges<br>
        • High protein meals<br>
        • Drink plenty of water
        </p>
        `;

    }


    else if(goal.includes("muscle") || goal.includes("gain")){

        aiResult.innerHTML =
        `
        <h4>Muscle Gain Workout Plan</h4>
        <p>
        • Strength training<br>
        • Push-ups and deadlifts<br>
        • Protein rich diet<br>
        • Proper rest
        </p>
        `;

    }


    else if(goal.includes("fit") || goal.includes("healthy")){

        aiResult.innerHTML =
        `
        <h4>Healthy Fitness Plan</h4>
        <p>
        • Full body workouts<br>
        • Balanced nutrition<br>
        • Daily activity tracking
        </p>
        `;

    }


    else{

        aiResult.innerHTML =
        `
        <h4>Personal Fitness Advice</h4>
        <p>
        Start with regular exercise, healthy food choices,
        and consistent progress tracking.
        </p>
        `;

    }


});

}



/* ================= BMI CALCULATOR ================= */


function calculateBMI(){


let weight = document.getElementById("weight").value;

let height = document.getElementById("height").value;


if(weight==="" || height===""){

document.getElementById("bmi-result").innerHTML =
"Please enter your weight and height.";

return;

}



height = height / 100;


let bmi = weight / (height * height);


let category="";


if(bmi < 18.5){

category="Underweight";

}

else if(bmi < 25){

category="Normal Weight";

}

else if(bmi < 30){

category="Overweight";

}

else{

category="Obese";

}



document.getElementById("bmi-result").innerHTML =

`
Your BMI: ${bmi.toFixed(2)}
<br>
Category: ${category}
`;

}

// ================= MOBILE MENU TOGGLE =================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks){

    menuToggle.onclick = function(){

        navLinks.classList.toggle("active");

    };

}

// ==========================================================
// MOBILE NAVIGATION
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (!menuToggle || !navLinks) {
        console.warn("Mobile navigation elements not found.");
        return;
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("mobile-active");

        menuToggle.classList.toggle("menu-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });


    // Close menu when navigation link is clicked

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("mobile-active");

            menuToggle.classList.remove("menu-open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

});
