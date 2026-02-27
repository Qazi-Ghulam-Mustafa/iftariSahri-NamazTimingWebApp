var cityInput = document.getElementById("cityInput");                              //getting City input element
var countryInput = document.getElementById("countryInput");                        //getting country input element
var InformationContainer = document.querySelector(".InformationContainer");        //getting InformationContainer element
var searchCityImgContainer = document.querySelector(".search-city-img-container"); //getting searchCityImgContainer element
var errorImgContainer = document.querySelector(".error-img-container");            //getting errorImgContainer element
var cityNameElement = document.getElementById("cityName");                         //getting cityName element
var dateElement = document.getElementById("currentDate");                                 //getting date element
var seharTime = document.getElementById("seharTime");                              //getting seharTime element
var iftarTime = document.getElementById("iftarTime");                              // getting iftarTime element
var fajrTime = document.getElementById("fajrTime");                                //getting fajrTime element
var dhuhrTime = document.getElementById("dhuhrTime");                              //getting dhuhrTime element
var asrTime = document.getElementById("asrTime");                                  //getting asrTime element
var maghribTime = document.getElementById("maghribTime");                          //getting maghribTime element
var ishaTime = document.getElementById("ishaTime");                                //getting ishaTime element
var timer;

countryInput.addEventListener("input", () => {
    clearTimeout(timer); // Clear the previous timer
    timer = setTimeout(() => {
        if (countryInput.value != "" && cityInput.value != "") {
            getFetchTime();
        }
    }, 2000);
})
cityInput.addEventListener("input", () => {
    clearTimeout(timer); // Clear the previous timer
    timer = setTimeout(() => {
        if (cityInput.value != "" && countryInput.value != "") {
            getFetchTime();
        }
    }, 3000);
})
var getFetchTime = async () => {
    var date = new Date();
    date = `${date.getDate()}-${date.getMonth() + 1}}`;
    await fetch(`https://api.aladhan.com/v1/timingsByCity/${date}?city=${cityInput.value}&country=${countryInput.value}&method=1`)
        .then(async (res) => {
            console.log(cityInput.value);
            console.log(countryInput.value);    
            var data = await res.json();
            console.log(data.data.timings);
            cityNameElement.innerText = `${cityInput.value}`;
            seharTime.innerText = `${data.data.timings.Fajr}`;
            iftarTime.innerText = data.data.timings.Maghrib;
            fajrTime.innerText = data.data.timings.Fajr;
            dhuhrTime.innerText = data.data.timings.Dhuhr;
            asrTime.innerText = data.data.timings.Asr;
            maghribTime.innerText = data.data.timings.Maghrib;
            ishaTime.innerText = data.data.timings.Isha;
            dateElement.innerText = `${data.data.date.readable}`;
            searchCityImgContainer.style.display = "none";
            InformationContainer.style.display = "block";
            errorImgContainer.style.display = "none";
        })
        .catch((e) => {
            console.log(e);
        });
}
InformationContainer.style.display = "none";
errorImgContainer.style.display = "none";


