
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

let noClicks = 0;

const excuses = [
    "Scusa??? Ho letto bene? 😭",
    "Avete appena detto NO a me?!",
    "Ma avete visto quanto sono carina? 🥺",
    "Mi state spezzando il cuoricino...",
    "I miei umani saranno distrutti.",
    "Secondo me avete cliccato per sbaglio.",
    "Riproviamo, dai. La risposta giusta la sapete. 😌"
];

noBtn.addEventListener("click", function() {

    const message = excuses[
        Math.min(noClicks, excuses.length - 1)
    ];

    response.textContent = message;

    noClicks++;

});

yesBtn.addEventListener("click", function() {

    document.querySelector(".invitation").innerHTML = `

        <h1>YEEEEEE! 🥳</h1>

        <img
            src="pesto.webp"
            class="pesto-photo"
            alt="Pesto"
        >

        <h2>OTTIMA DECISIONE! 🐰</h2>

        <p>
            Sapevo che avresti detto di sì!
        </p>

        <p>
            I miei umani vi aspettano in Sicilia
            per festeggiare insieme il Capodanno!
        </p>

        <p>
            Io mi occuperò dell'accoglienza.
            Voi portate le coccole.
        </p>

        <h2>A prestissimo! ❤️</h2>

        <p>
            Con affetto,<br>
            Pesto, CEO di questa famiglia 🥕
        </p>

    `;

});
