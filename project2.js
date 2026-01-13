
  
  function myFunction() {
    var nightt = document.body;
    nightt.classList.toggle("nightday");
    
     /*document.getElementById("myImage").src="day.png"*/
     var switchmode = document.getElementById("switch_mode").src;
     if(switchmode.indexOf("day.png")!=-1){
      document.getElementById("switch_mode").src="night.png";
     }
     else{
      document.getElementById("switch_mode").src="day.png";
     }
    }

function conversion(){
        var f = parseInt(document.getElementsByName('input1')[0].value);

        var result = (f- 32)*5/9;
        result = parseFloat(result).toFixed(2)
        document.getElementsByName('display')[0].value= result;

        if (result < 4 ) {
            document.getElementById("alter").src = "snow-removebg-preview.png";
            document.getElementById("alter").style.height = "235px";
            document.getElementById("alter").style.width = "250px";
            document.getElementById("alter").style.padding = "0px";
            document.getElementById("hello").innerHTML=
            "<b><u>DISCLAIMER:</u></b><br><br><br>Avoid travelling if possible and listen to local news and weather reports for current road and weather conditions. <br>Be aware of the wind chill.<br>Avoid unnecessary exposure of any part of the body to the cold.<br>If you have to go outside, dress appropriately, and watch for signs of frostbite and hypothermia .";
            
        }
        else if (result < 17) {
                document.getElementById("alter").src  = "winter-removebg-preview.png";
                document.getElementById("alter").style.height = "235px";
                document.getElementById("alter").style.width = "250px";
                document.getElementById("alter").style.padding = "0px";
                document.getElementById("hello").innerHTML="<b><u>DISCLAIMER:</u></b><br><br><br>Check the Forecast at your favorite weather app, station, etc.: Make checking the forecast part of your regular routine so you'll know when to expect cold weather.<br>Adjust Your Schedule: If possible, adjust your schedule to avoid being outside during the coldest part of the day, typically the early morning. <br>Try to find a warm spot for your children while waiting for the school bus outside."
            }
       else if (result < 28 ) {
                document.getElementById("alter").src  = "cloudy-removebg-preview.png";
                document.getElementById("alter").style.height = "235px";
                document.getElementById("alter").style.width = "250px";
                document.getElementById("alter").style.padding = "0px";
                document.getElementById("hello").innerHTML="<b><u>DISCLAIMER:</u></b><br><br><br>Wear protective clothing and seek indoor shelter.<br> Stay away from windows and doors during heavy rain and strong winds.<br>Avoid roadway underpasses, drainage ditches, low lying areas and areas where water collects they can unexpectedly flood or overflow.<br>Avoid driving in heavy rain due to poor visibility.<br> If possible, park and wait until the rain has slowed or stopped to continue your journey."
       }
        else if (result > 30) {
            document.getElementById("alter").src  = "sunny-removebg-preview.png";
            document.getElementById("alter").style.height = "235px";
            document.getElementById("alter").style.width = "250px";
            document.getElementById("alter").style.padding = "0px";
            document.getElementById("hello").innerHTML=
            "<b><u>DISCLAIMER:</u></b><br><br><br> Plan strenuous outdoor activities for early or late in the day when temperatures are cooler; then gradually build up tolerance for warmer condition.<br> Take frequent breaks when working outdoors.<br> Wear a wide-brimmed hat, sun block and light-colored, loose-fitting clothes when outdoors. <br>Drink plenty of fluids but avoid beverages that contain alcohol, caffeine or a lot of sugar.<br> Eat more frequently but make sure meals are balanced and light."
        }
     }
const api_key = "fb0402c83ee571085cfd86059430a698"
// function weather_api(){
//   
//   fetch("https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+api_key).then(
//     x =>{
//       console.log(x)
    
//     }
//   )
//   .catch(e =>{
//     console.log(e)})
//   console.log(city);
// }

async function getapi(){
  const city = document.getElementById("city").value;
  const response = await fetch("https://api.openweathermap.org/data/2.5/weather?q="+city+"&appid="+api_key);
  var data = await response.json();

  console.log(data);
  image_code = data.weather[0].icon;
  console.log(image_code);
  image_code = "http://openweathermap.org/img/wn/"+image_code+"@2x.png";

  tep = data.main.temp;
  tep = 1.8*(tep-273)+32;
  tep = parseFloat(tep).toFixed(2);

  hum = data.main.feels_like;
  hum = 1.8*(hum-273)+32;
  hum = parseFloat(hum).toFixed(2);

  humid = data.main.humidity;
  pressure = data.main.pressure;
  
  max= data.main.temp_max;
  max = 1.8*(max-273)+32;
  max = parseFloat(max).toFixed(2);

  min= data.main.temp_min;
  min = 1.8*(min-273)+32;
  min = parseFloat(min).toFixed(2);
  
  icon=data.weather;
  document.getElementById("weather_icon").src=image_code;
  document.getElementById("diplay").innerHTML = tep + " \u00B0F" ;
  document.getElementById("stats").innerHTML = hum;
  document.getElementById("humidity").innerHTML = humid;
  document.getElementById("pressure").innerHTML = pressure;
  document.getElementById("max").innerHTML = max;
  document.getElementById("min").innerHTML = min;
  document.getElementById("icon").innerHTML = icon;



  }
  
  