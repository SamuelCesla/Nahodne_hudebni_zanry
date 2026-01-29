const dogImg = document.getElementById("dog");
const btn = document.getElementById("btn");

const options = {
  method: "GET",
  headers: {
    accept: "application/json"
  }
};

function loadDog() {
  dogImg.src = "";
  fetch("https://dog.ceo/api/breeds/image/random", options)
    .then(res => res.json())
    .then(data => {
      dogImg.src = data.message;
    })
    .catch(err => {
      console.error(err);
      alert("Nepodařilo se načíst pejska 😢");
    });
}

btn.addEventListener("click", loadDog);

// načte pejska hned po otevření
loadDog();
