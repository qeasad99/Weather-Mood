// let sea = document.querySelector("#search");
let btn = document.querySelector("#enBtn");
let goBtn = document.querySelector("button");
let iconEls = document.querySelectorAll("li img");
let timeEls = document.querySelectorAll("li p");
let tempEls = document.querySelectorAll("li .temp");
let APIkey = `5f6d83b6085d23475011f36673a9ff23`;
let user = document.querySelector("#user");
let result = document.querySelector("#result");
let bg = document.querySelector(".bg");
// 7e766285d8c60f6716840a126694359f

//도시 검색
function enter() {
  let city = user.value.trim();


  if (!/^[a-zA-Z\s]+$/.test(city) || city === "") {
    result.textContent = `Search for a city : 영문으로 입력해주세요`;
  } else {
    result.textContent = `Search for a city : ${city}`;
    weather1(city);
  }
};

// 데이터 출력
function render(data) {

  console.log("render", data);

  // 첫 번째 예보 데이터 가져오기
  let temp = data.list[0].main.temp;
  let description = data.list[0].weather[0].description;

  // 배경이미지 변경 (1번 실행)
  changeBg(temp, description);

  // 7개 예보 데이터 출력
  data.list.slice(0, 7).forEach((item, i) => {

    // 아이콘 이미지
    let icon = item.weather[0].icon;
    let iconUrl = `https://openweathermap.org/img/wn/${icon}@2x.png`;
    iconEls[i].src = iconUrl;

    // 기온
    tempEls[i].textContent = `${Math.round(item.main.temp)}℃`;

    // 시간
    let time = item.dt_txt.slice(11, 16);
    timeEls[i].textContent = `${time}`;

    // ul 스타일 적용
    document.querySelector("ul").style.opacity = 1;
  });

}
function getLocation() {
  navigator.geolocation.getCurrentPosition(success);
}
//위도 경도
async function success(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  console.log(lat, lon)
  let response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${APIkey}&units=metric&lang=kr`,

  );
  let data = await response.json();
  console.log(data);
  render(data);
}

//도시
async function weather1(cityname) {
  console.log(cityname);

  let response = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityname}&appid=${APIkey}&lang=kr&units=metric`,

  );
  // 도시 존재 여부 확인
  if (!response.ok) {
    result.textContent = "검색도시 : 도시명을 재확인해주세요.";
    return;
  }
  let data = await response.json();
  console.log(data);
  render(data);
}
//버튼
btn.addEventListener("click", () => {

  // let cityname = sea.value;
  // weather1(cityname);
  // sea.value = "";
  enter();
});
getLocation();
//입력값 초기화
user.addEventListener("focus", () => {
  console.log("포커스 실행!");
  user.value = "";
});
// 배경이미지 변경
function changeBg(temp, description) {

  if (description.includes("비")) {
    bg.style.backgroundImage = "url('img/rainy.webp')";

  } else if (description.includes("눈")) {
    bg.style.backgroundImage = "url('img/snow.webp')";

  } else if (description.includes("구름")) {
    bg.style.backgroundImage = "url('img/cloudy.webp')";

  } else if (temp >= 30) {
    bg.style.backgroundImage = "url('img/hot.webp')";

  } else if (temp >= 20) {
    bg.style.backgroundImage = "url('img/sunny.webp')";

  } else if (temp >= 10) {
    bg.style.backgroundImage = "url('img/cool.webp')";

  } else if (temp >= 0) {
    bg.style.backgroundImage = "url('img/cold.webp')";

  } else {
    bg.style.backgroundImage = "url('img/snow.webp')";
  }
}

/* Go 버튼 */
$("button").on("click", function () {
  alert("버튼 클릭 성공!");

  $(".bg_main").stop(true, true).fadeOut(500, function () {

    $(".bg").fadeIn(500);


  });

});