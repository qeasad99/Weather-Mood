// let sea = document.querySelector("#search");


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
        result.textContent = `Enter city name in English.`;
    } else {
        result.textContent = `The Sky Of ${city}`;
        weather1(city);
    }
};
// 지역 버튼 검색
function selectCity(cityName) {
    console.log("버튼 클릭:", cityName);

    // 현재 스크롤 위치 저장
    let scrollY = window.scrollY;

    user.value = cityName;
    result.textContent = `The Sky Of ${cityName}`;

    weather1(cityName);
}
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
    // 현재 위치임을 표시 (render보다 먼저)
    result.textContent = `📍 The Sky Of Current Location (${data.city.name})`;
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
        result.textContent = "City not found. Please try again.";
        return;
    }
    let data = await response.json();
    console.log(data);
    render(data);
}
//버튼
let btn = document.querySelector("#enBtn");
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
// 문구 표시 (result 안에 추가)
function setMessage(descText, actText) {
    const title = result.firstChild ? result.firstChild.textContent : "";
    result.textContent = title;   // 이전 문구 제거

    const desc = document.createElement("p");
    desc.id = "msgDesc";
    desc.textContent = descText;

    const act = document.createElement("p");
    act.id = "msgAct";
    act.textContent = "추천 활동 : " + actText;

    result.append(desc, act);
}

// 배경이미지 변경
function changeBg(temp, description) {

    if (description.includes("비")) {
        bg.style.backgroundImage = "url('img/rainy_3.jpg')";
        setMessage("창밖에 내리는 빗소리에 귀 기울이며 잠시 여유를 가져보세요. 차분한 분위기 속에서 나만의 시간을 보내기 좋아요.", "재즈 음악 듣기, 영화 감상");

    } else if (description.includes("눈")) {
        bg.style.backgroundImage = "url('img/snow_2.png')";
        setMessage("하얗게 쌓이는 눈을 바라보며 따뜻한 음료 한 잔을 즐겨보세요", "따뜻한 디저트, 사진 찍기, 산책");

    } else if (description.includes("구름")) {
        bg.style.backgroundImage = "url('img/cloudy_2.jpg')";
        setMessage("오늘은 조금 천천히 움직여도 괜찮아요. 미뤄뒀던 작은 취미를 시작해 보는 건 어떨까요?", "홈카페, 그림 그리기, 식물 가꾸기");

    } else if (temp >= 30) {
        bg.style.backgroundImage = "url('img/hot_2.jpeg')";
        setMessage("뜨거운 햇살이 내리쬐는 날이에요. 잠시 여유를 갖고 시원한 곳에서 나만의 즐거움을 찾아보세요.", "수영, 빙수 먹기, 실내 전시 구경");

    } else if (temp >= 20) {
        bg.style.backgroundImage = "url('img/sunny_2.jpg.avif')";
        setMessage("따뜻한 햇살을 놓치지 마세요. 좋아하는 사람과 야외에서 맛있는 음식을 즐겨보는 건 어떨까요?", "피크닉, 자전거 타기, 산책");

    } else if (temp >= 10) {
        bg.style.backgroundImage = "url('img/cool_2.jpg')";
        setMessage("기분 좋은 바람이 불어오는 날이에요. 익숙한 일상에서 벗어나 새로운 풍경을 만나보는 건 어떨까요?", "러닝, 전시 관람 , 사진 찍기");

    } else if (temp >= 0) {
        bg.style.backgroundImage = "url('img/cold_3.jpg')";
        setMessage("공기가 제법 차가워졌어요. 따뜻한 옷을 챙겨 입고 소소한 행복으로 하루를 채워보세요.", "따뜻한 차 마시기, 독서, 홈베이킹");

    } else {
        bg.style.backgroundImage = "url('img/snow_2.png')";
        setMessage("창밖에 내리는 빗소리에 귀 기울이며 잠시 여유를 가져보세요. 차분한 분위기 속에서 나만의 시간을 보내기 좋아요.", "재즈 음악 듣기, 영화 감상");
    }
}
// // 배경이미지 변경
// function changeBg(temp, description) {

//   if (description.includes("비")) {
//     bg.style.backgroundImage = "url('img/rainy_3.jpg')";

//   } else if (description.includes("눈")) {
//     bg.style.backgroundImage = "url('img/snow_2.png')";

//   } else if (description.includes("구름")) {
//     bg.style.backgroundImage = "url('img/cloudy_2.jpg')";

//   } else if (temp >= 30) {
//     bg.style.backgroundImage = "url('img/hot_2.jpeg')";

//   } else if (temp >= 20) {
//     bg.style.backgroundImage = "url('img/sunny_2.jpg.avif')";

//   } else if (temp >= 10) {
//     bg.style.backgroundImage = "url('img/cool_2.jpg')";

//   } else if (temp >= 0) {
//     bg.style.backgroundImage = "url('img/cold_3.jpg')";

//   } else {
//     bg.style.backgroundImage = "url('img/snow_2.png')";
//   }
// }

/* Go 버튼 */
let goBtn = document.querySelector("#goBtn");

goBtn.addEventListener("click", function () {
    $(".bg_main").fadeOut(500, function () {
        $(".bg").fadeIn(500);
    });
});

