
const loveText = document.getElementById("loveText");
const nextBtn = document.getElementById("nextBtn");

const text = `كل سنة وانت شخصي المفضل🫵🏻<br>
وعقبال سنين كتير وحكايات اكتر سوا<br>
كان نفسي نكون مع بعض النهاردة بس عملتلك حاجة كده عشان نبقى قريبين مهما بعدت المسافات.....❤️`;
const words = text.trim().split(/\s+/);

let index = 0;

function typeWord() {

    if (index < words.length) {

        loveText.innerHTML += words[index] + " ";

        index++;

        setTimeout(typeWord, 250);

    } else {

        nextBtn.style.display = "block";

    }
}

typeWord();


nextBtn.addEventListener("click", function () {

    window.location.href = "Photo.html";

});