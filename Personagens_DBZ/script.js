let music = document.getElementById("bgMusic");

function playMusic(){
    music.play();
}

function pauseMusic(){
    music.pause();
}

function changeVolume(value){
    music.volume = value;
}

async function buscar() {

  let url = "https://dragonball-api.com/api/characters?limit=58";
  let allCharacters = [];

  let race = document.querySelector("#race").value;
  let genderInput = document.querySelector('input[name="g"]:checked');
  let gender = genderInput ? genderInput.value : "";

  if (race !== "") {
    url += "&race=" + race;
  }

  if (gender !== "") {
    url += "&gender=" + gender;
  }

  try {
    let resposta = await fetch(url);
    let dados = await resposta.json();

    if (dados.items) {
      allCharacters = dados.items;
    } else {
      allCharacters = dados;
    }

  } catch (erro) {
    console.log("Erro ao buscar dados:", erro);
    return;
  }

  document.querySelector(".allUsers").innerHTML = "";

  for (let character of allCharacters) {

    let divUser = document.createElement("div");
    divUser.classList.add("user");

    divUser.innerHTML = `
      <div class="avatar">
        <img src="${character.image}" />
      </div>
      <div class="data">
        <p>${character.name}</p>
        <p>
          <span>${character.race} - ${character.gender}</span>
        </p>
        <p>
          <span>Base KI:</span><br>
          <span>${character.ki}</span>
        </p>
        <p>
          <span>Total KI:</span><br>
          <span>${character.maxKi}</span>
        </p>
      </div>
    `;

    document.querySelector(".allUsers").appendChild(divUser);
  }

}