let get_prefectureName = '';
let get_prefectureCode = '';
let formattedDate = '';
let weatherText = '';
let wind = '';
let num = 0;
(function ($) {
  const timerElement = document.getElementById('output');
  $(document).ready(function () {
    // 県ごとの位置情報 (県庁所在地の緯度・経度)
    var prefectures = [
      ['北海道', 43.064310, 141.346879],
      ['青森県', 40.824589, 140.740548],
      ['岩手県', 39.703526, 141.152696],
      ['宮城県', 38.268579, 140.872072],
      ['秋田県', 39.718626, 140.102381],
      ['山形県', 38.240434, 140.363690],
      ['福島県', 37.750029, 140.467771],
      ['茨城県', 36.341737, 140.446824],
      ['栃木県', 36.565912, 139.883592],
      ['群馬県', 36.390688, 139.060453],
      ['埼玉県', 35.857033, 139.649012],
      ['千葉県', 35.604560, 140.123154],
      ['東京都', 35.689501, 139.691722],
      ['神奈川県', 35.447734, 139.642537],
      ['新潟県', 37.902451, 139.023245],
      ['富山県', 36.695265, 137.211305],
      ['石川県', 36.594606, 136.625669],
      ['福井県', 36.065209, 136.221720],
      ['山梨県', 35.664108, 138.568455],
      ['長野県', 36.651306, 138.180904],
      ['岐阜県', 35.391174, 136.723657],
      ['静岡県', 34.976944, 138.383056],
      ['愛知県', 35.180209, 136.906582],
      ['三重県', 34.730278, 136.508611],
      ['滋賀県', 35.004513, 135.868568],
      ['京都府', 35.021242, 135.755613],
      ['大阪府', 34.686344, 135.520037],
      ['兵庫県', 34.691257, 135.183078],
      ['奈良県', 34.685274, 135.832861],
      ['和歌山県', 34.226111, 135.167500],
      ['鳥取県', 35.503449, 134.238261],
      ['島根県', 35.472293, 133.050520],
      ['岡山県', 34.661739, 133.935032],
      ['広島県', 34.396558, 132.459646],
      ['山口県', 34.186041, 131.470654],
      ['徳島県', 34.065761, 134.559286],
      ['香川県', 34.340112, 134.043291],
      ['愛媛県', 33.841642, 132.765682],
      ['高知県', 33.559722, 133.531111],
      ['福岡県', 33.606389, 130.417968],
      ['佐賀県', 33.249351, 130.298792],
      ['長崎県', 32.750040, 129.867251],
      ['熊本県', 32.789800, 130.741584],
      ['大分県', 33.238130, 131.612645],
      ['宮崎県', 31.911034, 131.423887],
      ['鹿児島県', 31.560171, 130.558025],
      ['沖縄県', 26.212445, 127.680922]
    ];

    // 位置情報の取得
    if (navigator.geolocation) {
      // ユーザーの現在位置を取得
      navigator.geolocation.watchPosition(success, error);
    } else {
      // 位置情報がサポートされていない場合の処理
      timerElement.textContent = "お使いのブラウザでは位置情報がサポートされていません。";
    }

    // 位置情報の取得に成功した場合の処理
    function success(position) {
      var lat = position.coords.latitude;  // 現在の緯度を代入
      var lng = position.coords.longitude; // 現在の経度を代入
      // 最も近い県を特定
      var closestPrefecture = getClosestPrefecture(lat, lng);
      // ここに県ごとの処理を追加
      get_prefectureName = closestPrefecture[0];
      timerElement.textContent = closestPrefecture[0] + "の天気予報";
      // console.log(`get_prefectureName: ${get_prefectureName}`);
      getPrefecture();
    }

    // 最も近い県を特定する関数
    function getClosestPrefecture(lat, lng) {
      var minDistance = Infinity;  // 最小距離を初期化
      var closestPrefecture = null; // 最も近い県を初期化
      // 各県との距離を計算して最も近い県を特定
      prefectures.forEach(function (prefecture) {
        var distance = getDistance(lat, lng, prefecture[1], prefecture[2]);
        if (distance < minDistance) {
          minDistance = distance;
          closestPrefecture = prefecture;
        }
      });
      return closestPrefecture;
    }

    // 2地点間の距離を計算する関数（ハバースインの公式を使用）
    function getDistance(lat1, lng1, lat2, lng2) {
      var radLat1 = lat1 * Math.PI / 180; // 緯度1をラジアンに変換
      var radLng1 = lng1 * Math.PI / 180; // 経度1をラジアンに変換
      var radLat2 = lat2 * Math.PI / 180; // 緯度2をラジアンに変換
      var radLng2 = lng2 * Math.PI / 180; // 経度2をラジアンに変換
      var a = radLat1 - radLat2; // 緯度の差
      var b = radLng1 - radLng2; // 経度の差
      // ハバースインの公式による距離の計算
      var s = 2 * Math.asin(Math.sqrt(Math.pow(Math.sin(a / 2), 2) +
        Math.cos(radLat1) * Math.cos(radLat2) * Math.pow(Math.sin(b / 2), 2)));
      s = s * 6378137.0; // 地球の半径（メートル）
      s = Math.round(s * 10000) / 10000; // 距離を四捨五入してメートル単位に
      return s;
    }


    // 位置情報の取得に失敗した場合の処理
    function error() {
      timerElement.textContent = "位置情報の許可が必要です。";
    }


  });
})(jQuery);

function getPrefecture() {
  // 県ごとの位置情報 (県庁所在地とコード)
  let code_prefectures = [
    ['群馬県', '100000'],
    ['埼玉県', '110000'],
    ['千葉県', '120000'],
    ['東京都', '130000'],
    ['神奈川県', '140000'],
    ['新潟県', '150000'],
    ['富山県', '160000'],
    ['石川県', '170000'],
    ['福井県', '180000'],
    ['山梨県', '190000'],
    ['長野県', '200000'],
    ['岐阜県', '210000'],
    ['静岡県', '220000'],
    ['愛知県', '230000'],
    ['三重県', '240000'],
    ['滋賀県', '250000'],
    ['京都府', '260000'],
    ['大阪府', '270000'],
    ['兵庫県', '280000'],
    ['奈良県', '290000'],
    ['和歌山県', '300000'],
    ['鳥取県', '310000'],
    ['島根県', '320000'],
    ['岡山県', '330000'],
    ['広島県', '340000'],
    ['山口県', '350000'],
    ['徳島県', '360000'],
    ['香川県', '370000'],
    ['愛媛県', '380000'],
    ['高知県', '390000'],
    ['福岡県', '400000'],
    ['佐賀県', '410000'],
    ['長崎県', '420000'],
    ['熊本県', '430000'],
    ['大分県', '440000'],
    ['宮崎県', '450000'],
    ['鹿児島県', '460100'],
    ['沖縄県', '471000'],
    ['北海道', '016000'],
    ['青森県', '020000'],
    ['岩手県', '030000'],
    ['宮城県', '040000'],
    ['秋田県', '050000'],
    ['山形県', '060000'],
    ['福島県', '070000'],
    ['茨城県', '080000'],
    ['栃木県', '090000']
  ];

  code_prefectures.forEach(element => {
    // console.log(`element[0]: ${element[0]}`);
    if (element[0] === get_prefectureName) {
      get_prefectureCode = element[1];
      // console.log(`get_prefectureName: ${get_prefectureName}`);
      // console.log(`get_prefectureCode: ${get_prefectureCode}`);
      searchWeather();
      // return;
    }
  });
}

// 天気予報データの取得と表示
async function searchWeather() {
  const officeCode = get_prefectureCode;
  const officeName = get_prefectureName;

  // const officeCode = '016000';
  // const officeName = '北海道';

  // if (!officeCode) {
  //   document.getElementById('weatherInfo').innerHTML = '<p>都道府県を選択してください。</p>';
  //   return;
  // }

  const url = `https://www.jma.go.jp/bosai/forecast/data/forecast/${officeCode}.json`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    const forecastHTML = displayForecast(data, officeName);
    document.getElementById('weatherInfo').innerHTML = forecastHTML;
  } catch (error) {
    console.error(`${officeName} の天気予報取得エラー:`, error);
    document.getElementById('weatherInfo').innerHTML = `<p>${officeName} の天気予報を取得できませんでした。</p>`;
  }
}

// 予報データの日時をフォーマット
function formatForecastDate(dateStr) {
  const date = new Date(dateStr);
  const options = { month: 'numeric', day: 'numeric', weekday: 'short' };
  return date.toLocaleDateString('ja-JP', options);
}

// 取得した天気予報データをテーブル形式に組み立てて表示
function displayForecast(data, officeName) {
  if (!Array.isArray(data) || data.length === 0) {
    return `<p>${officeName} の天気予報データがありません。</p>`;
  }

  const forecastObj = data[0];
  const timeSeries = forecastObj.timeSeries;
  // 天気情報のタイムシリーズ
  const weatherSeries = timeSeries[0];
  const timeDefines = weatherSeries.timeDefines; // 予報日時の配列

  let forecastHTML = ``;
  // let forecastHTML = `<b>${officeName} の天気予報<br></b>`;

  // 複数エリアの場合に対応
  for (const area of weatherSeries.areas) {
    const areaName = area.area.name;
    const weathers = area.weathers || [];
    const winds = area.winds || [];

    // forecastHTML += `<b>${areaName}</b>`;
    // forecastHTML += `<table>
    //   <tr>
    //     <th width="100px;">日付</th>
    //     <th width="40%;">天気</th>
    //     <th width="40%;">風向・風速</th>
    //   </tr>`;

    const numDays = Math.min(weathers.length, timeDefines.length);  // 配列長の不一致に対応

    // for (let i = 0; i < numDays; i++) {
    for (let i = 0; i < 1; i++) {
      formattedDate = formatForecastDate(timeDefines[i]);
      weatherText = weathers[i] || "-";
      wind = winds[i] || "-";
      num++;

      // console.log(`weatherText: ${weatherText}`);

      let weatherArray = weatherText.split("　");
      // console.log(`weatherArray: ${weatherArray}`);
      let newWeatherArray = weatherArray.filter((e)=>{
        if(e.includes('晴') || e.includes('雨') || e.includes('くもり') || e.includes('雪')) {
          return e;
        }
      });
      // console.log(`newWeatherArray: ${newWeatherArray}`);
      // let weatherResult = "";
      // newWeatherArray.forEach((e, index)=>{
      //   if(index === 0) {
      //     weatherResult += e;
      //   } else if(index === (newWeatherArray.length -1)) {
      //     weatherResult += " / " + e;
      //   }
      // });
      // console.log(`weatherResult: ${weatherResult}`);

      // 晴れ画像を初期値に設定
      let weatherImg = 'weather_sunny';
      // 午前中と午後で天気が異なる時
      if(newWeatherArray.length === 2) {
        if(newWeatherArray[0].includes('雨')) {
          if(newWeatherArray[1].includes('くもり')) {
            weatherImg = 'weather_rainAfterCloudy';
          } else {
            weatherImg = 'weather_rainAfterSunny';
          }
        } else if(newWeatherArray[0].includes('くもり')) {
          if(newWeatherArray[1].includes('雨')) {
            weatherImg = 'weather_cloudyAfterRain';
          } else {
            weatherImg = 'weather_cloudyAfterSunny';
          }
        } else {
          if(newWeatherArray[1].includes('雨')) {
            weatherImg = 'weather_sunnyAfterRain';
          } else {
            weatherImg = 'weather_sunnyAfterCloudy';
          }
        }
      } else { // 午前中と午後の天気が同じ時
        if(newWeatherArray[0].includes('雨')) {
          weatherImg = 'weather_rain';
        } else if(newWeatherArray[0].includes('くもり')) {
          weatherImg = 'weather_cloudy';
        }
      }

      // forecastHTML += `<table><tr><th>${formattedDate}</th><th>天気:${weatherText}</th><th>風向・風速:${wind}</th><th>更新回数:${num}</th></tr></table>`;
      // forecastHTML += `<table><tr><th>${formattedDate}</th><th>天気:${weatherText}</th><th>風向・風速:${wind}</th></tr></table>`;
      // forecastHTML += `<img src="images/sun.png"></img><table><tr><th>${formattedDate}</th><th>天気:${weatherText}</th></tr></table>`;
      // forecastHTML += `<table><tr><th>${formattedDate}</th><th>天気:${weatherText}</th></tr></table>`;

      // forecastHTML += `<table><tr><th>${formattedDate}</th><th>${weatherResult}</th></tr></table>`;

      forecastHTML += `<table><tr><th>${formattedDate}</th><td><img src="images/${weatherImg}.png"></img></td></tr></table>`;

      // forecastHTML += `
      // <tr>
      //   <td>${formattedDate}</td>
      //   <td>${weatherText}</td>
      //   <td>${wind}</td>
      // </tr>`;
    }

    // forecastHTML += `</table>`;
    break;
  }
  return forecastHTML;
}