// Data array (district, temperature, condition, image filename)
const weatherData = [
  { district: "Dhaka", temp: 32, condition: "Sunny", img: "sunny.svg" },
  { district: "Sylhet", temp: 27, condition: "Rainy", img: "rainy.svg" },
  { district: "Khulna", temp: 30, condition: "Cloudy", img: "cloudy.svg" }
];

const citySelect = document.getElementById('citySelect');
const showBtn = document.getElementById('showBtn');
const errorP = document.getElementById('error');
const info = document.getElementById('info');
const cityName = document.getElementById('cityName');
const tempVal = document.getElementById('tempVal');
const condText = document.getElementById('condText');
const imgWrap = document.getElementById('imgWrap');

function showWeather(){
  const city = citySelect.value;
  // validation
  if(!city){
    errorP.textContent = "একটি জেলা সিলেক্ট করুন।";
    info.hidden = true;
    return;
  }
  errorP.textContent = "";

  const found = weatherData.find(w => w.district === city);
  if(!found){
    errorP.textContent = "Selected district data not found.";
    info.hidden = true;
    return;
  }

  // place data
  cityName.textContent = found.district;
  tempVal.textContent = found.temp;
  condText.textContent = found.condition;

  // load svg (as <object> or inline fetch). For simplicity we use <img src=> pointing to local svg file.
  // We'll create an <img> tag but better to inline svg for styling — here we simply set innerHTML by fetching file.
  fetch(found.img)
    .then(r => {
      if(!r.ok) throw new Error('Image not found');
      return r.text();
    })
    .then(svgText => {
      imgWrap.innerHTML = svgText;
      info.hidden = false;
    })
    .catch(err => {
      imgWrap.innerHTML = '<div style="width:120px;height:120px;display:flex;align-items:center;justify-content:center;background:#f1f5f9;border-radius:8px">No image</div>';
      info.hidden = false;
    });
}

// button click
showBtn.addEventListener('click', showWeather);

// allow Enter when selection changed and user presses Enter on select (optional)
citySelect.addEventListener('keydown', function(e){
  if(e.key === 'Enter') showWeather();
});
