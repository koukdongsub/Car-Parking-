// --- Babylon.js 엔진 전환 버전 (game.js) ---
// 스플래시 이벤트는 index.html에서 처리

// 차량 데이터 (사용자 요청에 따라 차량 사이즈 약 30% 축소 -> 여기서 다시 1/2 축소)
const vehicleData = {
    sedan:   { type: 'sedan', w: 0.7, h: 0.5, l: 1.6, accel: 0.004, maxSpeed: 0.35, color: {r: 0, g: 0.5, b: 1} },
    sports:  { type: 'sports', w: 0.7, h: 0.45, l: 1.6, accel: 0.007, maxSpeed: 0.45, color: {r: 1, g: 0, b: 0} },
    truck:   { type: 'truck', w: 0.9, h: 0.9, l: 2.25, accel: 0.003, maxSpeed: 0.25, color: {r: 1, g: 0.2, b: 0.2} }
};

let currentVehicle = null;
let currentDifficulty = 'EASY';

// --- 커스텀 맵 데이터 ---
let customMapDataEasy = {
  "difficulty": "EASY",
  "startPos": {
    "x": -1.4277184245467764,
    "z": 33.0922874344515,
    "rotation": 0
  },
  "parkingSpot": {
    "x": 0,
    "z": -80,
    "w": 2.25,
    "l": 4.5
  },
  "objects": [
    { "type": "road-end-barrier", "x": 0, "y": 0.01, "z": 40, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": 8, "rotation": 1.5707963267948966 },
    { "type": "road-slant-high", "x": 0, "y": 0.01, "z": 0, "rotation": 1.5707963267948966 },
    { "type": "road-bridge", "x": 0, "y": 0.01, "z": -8, "rotation": 3.141592653589793 },
    { "type": "road-slant-flat-high", "x": 0, "y": 0.01, "z": -16, "rotation": 4.71238898038469 },
    { "type": "road-crossroad", "x": 0, "y": 0.01, "z": 24, "rotation": 0 },
    { "type": "road-bend-sidewalk", "x": -48, "y": 0.01, "z": 24, "rotation": 3.141592653589793 },
    { "type": "road-bend-sidewalk", "x": -48, "y": 0.01, "z": 0, "rotation": 7.853981633974483 },
    { "type": "road-bend", "x": -24, "y": 0.01, "z": 0, "rotation": 10.995574287564276 },
    { "type": "road-straight", "x": 2.7755575615628914e-17, "y": 0.009999999999999981, "z": 16.1, "rotation": 1.5707963267948966 },
    { "type": "road-slant-curve", "x": 40, "y": 0.01, "z": 11.899999999999986, "rotation": 20.420352248333657 },
    { "type": "road-bend-sidewalk", "x": 40, "y": 0.01, "z": 24, "rotation": 17.27875959474386 },
    { "type": "road-bend", "x": -24, "y": 0.01, "z": -40, "rotation": 14.137166941154069 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": 32, "rotation": 1.5707963267948966 },
    { "type": "road-straight", "x": -8, "y": 0.01, "z": 24, "rotation": 0 },
    { "type": "road-straight", "x": -16, "y": 0.01, "z": 24, "rotation": 0 },
    { "type": "road-straight", "x": -24, "y": 0.01, "z": 24, "rotation": 0 },
    { "type": "road-straight", "x": -40, "y": 0.01, "z": 24, "rotation": 0 },
    { "type": "road-straight", "x": -32, "y": 0.01, "z": 24, "rotation": 0 },
    { "type": "road-straight", "x": -48, "y": 0.01, "z": 16, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": -48, "y": 0.01, "z": 8, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": -40, "y": 0.01, "z": 0, "rotation": 9.42477796076938 },
    { "type": "road-straight", "x": -32, "y": 0.01, "z": 0, "rotation": 9.42477796076938 },
    { "type": "road-straight", "x": -24, "y": 0.01, "z": -16, "rotation": 10.995574287564276 },
    { "type": "road-straight", "x": -24, "y": 0.01, "z": -24, "rotation": 10.995574287564276 },
    { "type": "road-straight", "x": -24, "y": 0.01, "z": -32, "rotation": 10.995574287564276 },
    // 맵 확장 부분
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -24, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -32, "rotation": 4.71238898038469 },
    { "type": "road-end-barrier", "x": 0, "y": 0.01, "z": -32, "rotation": 4.71238898038469 },
    { "type": "road-crossroad", "x": 0, "y": 0.01, "z": -40, "rotation": 0 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -48, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -56, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -64, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -72, "rotation": 4.71238898038469 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -80, "rotation": 4.71238898038469 },
    { "type": "road-end-barrier", "x": 0, "y": 0.01, "z": -88, "rotation": 1.5707963267948966 },
    { "type": "road-straight", "x": -16, "y": 0.01, "z": -40, "rotation": 15.707963267948966 },
    { "type": "road-straight", "x": -8, "y": 0.01, "z": -40, "rotation": 15.707963267948966 },
    { "type": "road-straight", "x": 8, "y": 0.01, "z": 24, "rotation": 15.707963267948966 },
    { "type": "road-straight", "x": 16, "y": 0.01, "z": 24, "rotation": 15.707963267948966 },
    { "type": "road-straight", "x": 24, "y": 0.01, "z": 24, "rotation": 15.707963267948966 },
    { "type": "road-straight", "x": 32, "y": 0.01, "z": 24, "rotation": 15.707963267948966 },
    { "type": "road-straight", "x": 40, "y": 4.0100000000000025, "z": 0, "rotation": 20.420352248333657 },
    { "type": "road-straight", "x": 40, "y": 4.0100000000000025, "z": -8, "rotation": 20.420352248333657 },
    { "type": "road-straight", "x": 40, "y": 4.0100000000000025, "z": -16, "rotation": 20.420352248333657 },
    { "type": "road-intersection", "x": -24, "y": 0.01, "z": -8, "rotation": 1.5707963267948966 },
    { "type": "road-straight", "x": -16, "y": 0.01, "z": -8, "rotation": 3.141592653589793 },
    { "type": "road-straight", "x": 0, "y": 0.01, "z": -8, "rotation": 3.141592653589793 },
    { "type": "road-straight", "x": -8, "y": 0.01, "z": -8, "rotation": 3.141592653589793 },
    { "type": "road-straight", "x": 8, "y": 0.01, "z": -8, "rotation": 3.141592653589793 },
    { "type": "road-straight", "x": 16, "y": 0.01, "z": -8, "rotation": 3.141592653589793 },
    { "type": "road-slant-flat-high", "x": 40, "y": 0.01, "z": -24, "rotation": 10.995574287564276 },
    { "type": "road-bend-sidewalk", "x": 24, "y": 0.01, "z": -8, "rotation": 10.995574287564276 },
    { "type": "road-straight", "x": 24, "y": 0.01, "z": -16, "rotation": 10.995574287564276 },
    { "type": "road-straight", "x": 40, "y": 0.01, "z": -32, "rotation": 10.995574287564276 },
    { "type": "road-bend-sidewalk", "x": 40, "y": 0.01, "z": -40, "rotation": 31.415926535897945 },
    { "type": "road-straight", "x": 32, "y": 0.01, "z": -40, "rotation": 31.415926535897945 },
    { "type": "road-straight", "x": 8, "y": 0.01, "z": -40, "rotation": 31.415926535897945 },
    { "type": "road-straight", "x": 16, "y": 0.01, "z": -40, "rotation": 31.415926535897945 },
    { "type": "road-straight", "x": 24, "y": 0.01, "z": -40, "rotation": 31.415926535897945 },
    { "type": "road-end", "x": 24, "y": 0.01, "z": -24, "rotation": 36.12831551628264 },
    { "type": "road-end-barrier", "x": 24, "y": 0.01, "z": -24, "rotation": 36.12831551628264 },
    { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": 32, "rotation": 36.12831551628264 },
    { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": 24, "rotation": 37.69911184307754 },
    { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": 24, "rotation": 37.69911184307754 },
    { "type": "road-straight-barrier", "x": -24, "y": 0.01, "z": 24, "rotation": 37.69911184307754 },
    { "type": "road-straight-barrier", "x": -32, "y": 0.01, "z": 24, "rotation": 37.69911184307754 },
    { "type": "road-straight-barrier", "x": -40, "y": 0.01, "z": 24, "rotation": 37.69911184307754 },
    { "type": "road-straight-barrier", "x": -48, "y": 0.01, "z": 16, "rotation": 39.26990816987244 },
    { "type": "road-straight-barrier", "x": -48, "y": 0.01, "z": 8, "rotation": 39.26990816987244 },
    { "type": "road-straight-barrier", "x": -40, "y": 0.01, "z": 0, "rotation": 40.840704496667335 },
    { "type": "road-straight-barrier", "x": -32, "y": 0.01, "z": 0, "rotation": 40.840704496667335 },
    { "type": "road-straight-barrier", "x": -24, "y": 0.01, "z": -16, "rotation": 42.411500823462234 },
    { "type": "road-straight-barrier", "x": -24, "y": 0.01, "z": -24, "rotation": 42.411500823462234 },
    { "type": "road-straight-barrier", "x": -24, "y": 0.01, "z": -32, "rotation": 42.411500823462234 },
    { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -40, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -40, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -8, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -8, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -8, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -8, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": 16, "y": 0.01, "z": -8, "rotation": 43.98229715025713 },
    { "type": "road-straight-barrier", "x": 24, "y": 0.01, "z": -16, "rotation": 45.55309347705203 },
    { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": 16, "rotation": 48.69468613064183 },
    { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": 8, "rotation": 48.69468613064183 },
    { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": 24, "rotation": 50.265482457436725 },
    { "type": "road-straight-barrier", "x": 16, "y": 0.01, "z": 24, "rotation": 50.265482457436725 },
    { "type": "road-straight-barrier", "x": 24, "y": 0.01, "z": 24, "rotation": 50.265482457436725 },
    { "type": "road-straight-barrier", "x": 32, "y": 0.01, "z": 24, "rotation": 50.265482457436725 },
    { "type": "road-straight-barrier", "x": 40, "y": 0.01, "z": -32, "rotation": 51.836278784231624 },
    { "type": "road-straight-barrier", "x": 32, "y": 0.01, "z": -40, "rotation": 53.40707511102652 },
    { "type": "road-straight-barrier", "x": 24, "y": 0.01, "z": -40, "rotation": 53.40707511102652 },
    { "type": "road-straight-barrier", "x": 16, "y": 0.01, "z": -40, "rotation": 53.40707511102652 },
    { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -40, "rotation": 53.40707511102652 },
    { "type": "road-straight-barrier", "x": 40, "y": 4.110000000000002, "z": -16, "rotation": 54.97787143782142 },
    { "type": "road-straight-barrier", "x": 40, "y": 4.110000000000002, "z": -8, "rotation": 54.97787143782142 },
    { "type": "road-straight-barrier", "x": 40, "y": 4.110000000000002, "z": 0, "rotation": 54.97787143782142 },
    { "type": "road-slant-curve-barrier", "x": 40, "y": 0.009999999999999995, "z": 12.000000000000014, "rotation": 58.11946409141122 },
    { "type": "road-bend-square-barrier", "x": 40, "y": 0.01, "z": 24, "rotation": 61.261056745001014 },
    { "type": "road-bend-square-barrier", "x": 40, "y": 0.01, "z": -40, "rotation": 62.83185307179591 },
    { "type": "road-bend-square-barrier", "x": 24, "y": 0.01, "z": -8, "rotation": 67.54424205218059 },
    { "type": "road-bend-square-barrier", "x": -48, "y": 0.01, "z": 24, "rotation": 72.25663103256527 },
    { "type": "road-bend-square-barrier", "x": -48, "y": 0.01, "z": 0, "rotation": 76.96902001294994 },
    { "type": "road-bend-barrier", "x": -24, "y": 0.01, "z": -40, "rotation": 83.2522053201295 },
    { "type": "road-bend-barrier", "x": -24, "y": 0.01, "z": 0, "rotation": 86.39379797371929 },
    { "type": "road-straight-barrier", "x": 0, "y": 4.210000000000002, "z": -8, "rotation": 86.39379797371929 },
    { "type": "road-intersection-barrier", "x": -24, "y": 0.01, "z": -8, "rotation": 89.53539062730907 },
    { "type": "road-slant-high-barrier", "x": 0, "y": 0.01, "z": -16, "rotation": 92.67698328089885 },
    { "type": "road-slant-high-barrier", "x": 0, "y": 0.01, "z": 0, "rotation": 95.81857593448863 },
    { "type": "road-slant-high-barrier", "x": 40, "y": 0.01, "z": -24, "rotation": 98.96016858807842 },
    { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -24, "rotation": 1.5707963267948966 }
  ]
};

let customMapDataMedium = {
  "difficulty": "MEDIUM",
  "startPos": { "x": -1.4277184245467764, "z": 33.0922874344515, "rotation": 0 },
  "parkingSpot": { "x": 0, "z": -128, "w": 2.25, "l": 4.5 },
  "objects": []
};

// EASY 맵을 기반으로 완벽한 연결을 보장하며 확장
customMapDataMedium.objects = customMapDataEasy.objects.filter(obj => !(obj.type === "road-end-barrier" && obj.z === -88));
customMapDataMedium.objects.push(
  // === 기본 바닥 도로 ===
  { "type": "road-straight", "x": 0, "y": 0.01, "z": -88, "rotation": 1.5707963267948966 },
  { "type": "road-straight", "x": 0, "y": 0.01, "z": -96, "rotation": 1.5707963267948966 },
  { "type": "road-crossroad", "x": 0, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-end-barrier", "x": 0, "y": 0.01, "z": -112, "rotation": 4.71238898038469 },
  
  { "type": "road-straight", "x": -8, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-bend", "x": -16, "y": 0.01, "z": -104, "rotation": 3.141592653589793 },
  { "type": "road-straight", "x": -16, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-bend", "x": -16, "y": 0.01, "z": -120, "rotation": 1.5707963267948966 },
  { "type": "road-straight", "x": -8, "y": 0.01, "z": -120, "rotation": 0 },
  
  { "type": "road-straight", "x": 8, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-bend", "x": 16, "y": 0.01, "z": -104, "rotation": 4.71238898038469 },
  { "type": "road-straight", "x": 16, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-bend", "x": 16, "y": 0.01, "z": -120, "rotation": 0 },
  { "type": "road-straight", "x": 8, "y": 0.01, "z": -120, "rotation": 0 },
  
  { "type": "road-intersection", "x": 0, "y": 0.01, "z": -120, "rotation": 3.141592653589793 },
  { "type": "road-straight", "x": 0, "y": 0.01, "z": -128, "rotation": 1.5707963267948966 },
  { "type": "road-end-barrier", "x": 0, "y": 0.01, "z": -136, "rotation": 4.71238898038469 },

  // === 사이드 차단벽 (하얀 벽 - 양방향 모두 세우기) ===
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -88, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -88, "rotation": 4.71238898038469 },
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -96, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -96, "rotation": 4.71238898038469 },
  
  { "type": "road-crossroad-barrier", "x": 0, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-crossroad-barrier", "x": 0, "y": 0.01, "z": -104, "rotation": 3.141592653589793 },

  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -104, "rotation": 3.141592653589793 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -104, "rotation": 3.141592653589793 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -112, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -120, "rotation": 1.5707963267948966 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -120, "rotation": 4.71238898038469 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -120, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -120, "rotation": 3.141592653589793 },

  { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -104, "rotation": 0 },
  { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -104, "rotation": 3.141592653589793 },
  { "type": "road-bend-barrier", "x": 16, "y": 0.01, "z": -104, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": 16, "y": 0.01, "z": -104, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 16, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 16, "y": 0.01, "z": -112, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": 16, "y": 0.01, "z": -120, "rotation": 0 },
  { "type": "road-bend-barrier", "x": 16, "y": 0.01, "z": -120, "rotation": 3.141592653589793 },
  { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -120, "rotation": 0 },
  { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -120, "rotation": 3.141592653589793 },

  { "type": "road-intersection-barrier", "x": 0, "y": 0.01, "z": -120, "rotation": 3.141592653589793 },
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -128, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -128, "rotation": 4.71238898038469 }
);

let customMapDataDifficult = {
  "difficulty": "DIFFICULT",
  "startPos": { "x": -1.4277184245467764, "z": 33.0922874344515, "rotation": 0 },
  "parkingSpot": { "x": -16, "z": -144, "w": 2.25, "l": 4.5 },
  "objects": []
};

// DIFFICULT: 좁고 구불구불한 S자 미로 추가 (빈틈 없음)
customMapDataDifficult.objects = customMapDataEasy.objects.filter(obj => !(obj.type === "road-end-barrier" && obj.z === -88));
customMapDataDifficult.objects.push(
  // === 기본 바닥 도로 ===
  { "type": "road-straight", "x": 0, "y": 0.01, "z": -88, "rotation": 1.5707963267948966 },
  { "type": "road-bend", "x": 0, "y": 0.01, "z": -96, "rotation": 0 },
  { "type": "road-straight", "x": -8, "y": 0.01, "z": -96, "rotation": 0 },
  { "type": "road-bend", "x": -16, "y": 0.01, "z": -96, "rotation": 3.141592653589793 },
  { "type": "road-straight", "x": -16, "y": 0.01, "z": -104, "rotation": 1.5707963267948966 },
  { "type": "road-bend", "x": -16, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-straight", "x": -8, "y": 0.01, "z": -112, "rotation": 0 },
  
  { "type": "road-intersection", "x": 0, "y": 0.01, "z": -112, "rotation": 0 },
  { "type": "road-end-barrier", "x": 0, "y": 0.01, "z": -104, "rotation": 1.5707963267948966 },
  
  { "type": "road-bend", "x": 8, "y": 0.01, "z": -112, "rotation": 4.71238898038469 },
  { "type": "road-straight", "x": 8, "y": 0.01, "z": -120, "rotation": 1.5707963267948966 },
  { "type": "road-bend", "x": 8, "y": 0.01, "z": -128, "rotation": 0 },
  { "type": "road-straight", "x": 0, "y": 0.01, "z": -128, "rotation": 0 },
  { "type": "road-straight", "x": -8, "y": 0.01, "z": -128, "rotation": 0 },
  { "type": "road-bend", "x": -16, "y": 0.01, "z": -128, "rotation": 3.141592653589793 },
  { "type": "road-straight", "x": -16, "y": 0.01, "z": -136, "rotation": 1.5707963267948966 },
  { "type": "road-straight", "x": -16, "y": 0.01, "z": -144, "rotation": 1.5707963267948966 },
  { "type": "road-end-barrier", "x": -16, "y": 0.01, "z": -152, "rotation": 4.71238898038469 },

  // === 사이드 차단벽 (하얀 벽 - 양방향 모두 세우기) ===
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -88, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 0, "y": 0.01, "z": -88, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": 0, "y": 0.01, "z": -96, "rotation": 0 },
  { "type": "road-bend-barrier", "x": 0, "y": 0.01, "z": -96, "rotation": 3.141592653589793 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -96, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -96, "rotation": 3.141592653589793 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -96, "rotation": 3.141592653589793 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -96, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -104, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -104, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -112, "rotation": 4.71238898038469 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -112, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -8, "y": 0.01, "z": -112, "rotation": 3.141592653589793 },
  
  { "type": "road-intersection-barrier", "x": 0, "y": 0.01, "z": -112, "rotation": 0 },
  
  { "type": "road-bend-barrier", "x": 8, "y": 0.01, "z": -112, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": 8, "y": 0.01, "z": -112, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -120, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": 8, "y": 0.01, "z": -120, "rotation": 4.71238898038469 },
  { "type": "road-bend-barrier", "x": 8, "y": 0.01, "z": -128, "rotation": 0 },
  { "type": "road-bend-barrier", "x": 8, "y": 0.01, "z": -128, "rotation": 3.141592653589793 },

  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -128, "rotation": 3.141592653589793 },
  { "type": "road-bend-barrier", "x": -16, "y": 0.01, "z": -128, "rotation": 0 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -136, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -136, "rotation": 4.71238898038469 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -144, "rotation": 1.5707963267948966 },
  { "type": "road-straight-barrier", "x": -16, "y": 0.01, "z": -144, "rotation": 4.71238898038469 }
);

window.selectVehicle = function(type) {
    currentVehicle = vehicleData[type];
    if (!currentVehicle) currentVehicle = vehicleData.sedan;
    const vSelection = document.getElementById('vehicle-selection');
    const dSelection = document.getElementById('difficulty-selection');
    const selectedText = document.getElementById('selected-vehicle-text');
    
    if (vSelection) {
        vSelection.style.opacity = '0';
        setTimeout(() => {
            vSelection.classList.add('hidden');
            if (dSelection) {
                dSelection.classList.remove('hidden');
                dSelection.style.opacity = '0';
                void dSelection.offsetWidth; 
                dSelection.style.transition = 'opacity 0.3s ease';
                dSelection.style.opacity = '1';
            }
        }, 300);
    }
    
    if (selectedText) selectedText.innerText = "VEHICLE: " + type.toUpperCase();
};

// --- 게임 상태 변수 ---
let isGameOver = false;
let gameStartTime = 0; 
let timerValue = 0;
let timerInterval;

// 물리 상태
let carPhysics = { x: 0, y: 0, z: 0, speed: 0, angle: 0 };
let walls = [];
let barrierMeshes = []; // 배리어 충돌 감지용 메시 목록
let parkingSpot = { x: 0, z: 0, w: 2.25, l: 4.5 };
let roadMeshes = [];

// 컨트롤 및 기어 상태
const controls = { gas: false, brake: false, left: false, right: false };
let currentGear = 'D'; 

function setGear(gear) {
    currentGear = gear;
    const btns = document.querySelectorAll('.gear-btn');
    btns.forEach(btn => {
        if (btn.innerText === gear) btn.classList.add('active');
        else btn.classList.remove('active');
    });
    const gearSelector = document.getElementById('gear-selector');
    if (gearSelector) gearSelector.dataset.gear = gear;
}

// --- Babylon.js 핵심 변수 ---
let engine, scene, camera;
let ambientLight, dirLight;
let carGroup;
let envObjects = [];

/**
 * Babylon 엔진 초기화
 */
function initBabylon() {
    const container = document.getElementById('canvas-container');
    if (!container) return;
    
    container.innerHTML = '<canvas id="renderCanvas" style="width:100%; height:100%; touch-action: none;"></canvas>';
    const canvas = document.getElementById('renderCanvas');

    if (!window.BABYLON) {
        alert("Babylon.js 라이브러리가 로드되지 않았습니다.");
        return;
    }

    engine = new BABYLON.Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true });
    scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.53, 0.81, 0.92, 1);
}

/**
 * 맵 생성
 */
function buildMap(difficulty) {
    let activeMap = null;
    if (difficulty === 'EASY') activeMap = customMapDataEasy;
    else if (difficulty === 'MEDIUM') activeMap = customMapDataMedium;
    else if (difficulty === 'DIFFICULT') activeMap = customMapDataDifficult;
    else activeMap = customMapDataEasy;
    roadMeshes = [];
    barrierMeshes = []; // 초기화
    if (envObjects) envObjects.forEach(obj => obj.dispose());
    envObjects = [];
    
    let floorColor = new BABYLON.Color3(0.2, 0.2, 0.2);
    let wallColor = new BABYLON.Color3(0.5, 0.5, 0.5);
    let bgColor = new BABYLON.Color3(0.53, 0.81, 0.92);
    let fogDensity = 0.01;

    if (difficulty === 'FREE') {
        floorColor = new BABYLON.Color3(0.25, 0.25, 0.25);
        wallColor = new BABYLON.Color3(0.4, 0.4, 0.4);
    } else if (difficulty === 'EASY') {
        floorColor = new BABYLON.Color3(0.18, 0.29, 0.07);
        wallColor = new BABYLON.Color3(0.36, 0.23, 0.13);
    } else if (difficulty === 'MEDIUM') {
        floorColor = new BABYLON.Color3(0.4, 0.4, 0.4);
        wallColor = new BABYLON.Color3(0.1, 0.15, 0.2);
        bgColor = new BABYLON.Color3(0.02, 0.02, 0.06);
        fogDensity = 0.02;
    } else if (difficulty === 'DIFFICULT') {
        floorColor = new BABYLON.Color3(0.13, 0.02, 0);
        wallColor = new BABYLON.Color3(0.1, 0.04, 0.02);
        bgColor = new BABYLON.Color3(0.2, 0, 0);
        fogDensity = 0.03;
    }

    scene.clearColor = BABYLON.Color4.FromColor3(bgColor);
    scene.fogMode = BABYLON.Scene.FOGMODE_NONE;
    scene.fogDensity = 0;
    scene.fogColor = bgColor;

    ambientLight = new BABYLON.HemisphericLight("HemiLight", new BABYLON.Vector3(0, 1, 0), scene);
    ambientLight.intensity = (difficulty === 'EASY') ? 1.0 : 0.6;

    dirLight = new BABYLON.DirectionalLight("DirLight", new BABYLON.Vector3(-1, -2, -1), scene);
    dirLight.position = new BABYLON.Vector3(20, 40, 20);
    dirLight.intensity = (difficulty === 'EASY') ? 1.2 : 0.8;

    scene.imageProcessingConfiguration.exposure = 1.4;
    scene.imageProcessingConfiguration.contrast = 1.3;

    const floorSize = (difficulty === 'FREE') ? 1000 : 200;
    const floor = BABYLON.MeshBuilder.CreateGround("floor", { width: floorSize, height: floorSize }, scene);
    const floorMat = new BABYLON.StandardMaterial("floorMat", scene);
    floorMat.diffuseColor = floorColor;
    floorMat.specularColor = new BABYLON.Color3(0, 0, 0);
    floor.material = floorMat;
    floor.receiveShadows = true;
    roadMeshes.push(floor);

    walls = [];
    const addWall = (x, z, w, l) => {
        const wall = BABYLON.MeshBuilder.CreateBox("wall", { width: w, height: 2, depth: l }, scene);
        wall.position = new BABYLON.Vector3(x, 1, z);
        const wallMat = new BABYLON.StandardMaterial("wallMat", scene);
        wallMat.diffuseColor = wallColor;
        wall.material = wallMat;
        walls.push({ x: x - w/2, z: z - l/2, w: w, l: l });
    };

    // 커스텀 도로 오브젝트 로드 (스케일 8.1 적용)
    if (activeMap && activeMap.objects) {
        activeMap.objects.forEach(obj => {
            BABYLON.SceneLoader.ImportMesh("", "roads/models/", obj.type + ".glb", scene, (meshes) => {
                const roadGroup = new BABYLON.Mesh("roadGroup", scene);
                meshes.forEach(m => {
                    m.parent = roadGroup;
                    if (m.material) m.material.backFaceCulling = false;
                    roadMeshes.push(m);
                    
                    // 'barrier'가 포함된 블록에서 실제 수직 구조물만 추출
                    if (obj.type.toLowerCase().includes("barrier")) {
                        const mName = m.name.toLowerCase();
                        // 바닥재(road, tile, floor, ground)를 제외한 것만 배리어로 인정
                        if (mName.includes("barrier") || mName.includes("wall") || mName.includes("railing") || mName.includes("rim") || mName.includes("post")) {
                            barrierMeshes.push(m);
                        }
                    }
                });
                roadGroup.position.set(obj.x, obj.y || 0.05, obj.z);
                roadGroup.rotation.y = obj.rotation;
                roadGroup.scaling = new BABYLON.Vector3(8.1, 8.1, 8.1); 
            });
        });
    }

    if (difficulty !== 'FREE') {
        if (activeMap) {
            parkingSpot = activeMap.parkingSpot;
            carPhysics.x = activeMap.startPos.x;
            carPhysics.z = activeMap.startPos.z;
            carPhysics.angle = activeMap.startPos.rotation;
        } else {
            addWall(0, -50, 100, 2);
            addWall(0, 50, 100, 2);
            addWall(-50, 0, 2, 100);
            addWall(50, 0, 2, 100);

            if (difficulty === 'EASY') {
                parkingSpot = { x: 0, z: -30, w: 2.25, l: 4.5 };
                addWall(-10, -10, 5, 20);
            } else if (difficulty === 'MEDIUM') {
                parkingSpot = { x: 20, z: -30, w: 2.0, l: 4.0 };
                addWall(0, -15, 40, 2);
            } else {
                parkingSpot = { x: 40, z: -40, w: 1.8, l: 4.0 };
                addWall(0, 0, 80, 2);
            }
            carPhysics.x = 0; carPhysics.z = 10; carPhysics.angle = Math.PI;
        }

        // VIP 주차장 시각 효과 개편
        const spotGroup = new BABYLON.TransformNode("spotGroup", scene);
        spotGroup.position = new BABYLON.Vector3(parkingSpot.x, 0.01, parkingSpot.z);

        // 1. 발광 럭셔리 패드 (바닥)
        const pad = BABYLON.MeshBuilder.CreateGround("vipPad", { width: parkingSpot.w * 1.5, height: parkingSpot.l * 1.5 }, scene);
        pad.parent = spotGroup;
        pad.position.y = 0.01;
        const padMat = new BABYLON.StandardMaterial("padMat", scene);
        padMat.diffuseColor = new BABYLON.Color3(0.05, 0.05, 0.05);
        padMat.emissiveColor = new BABYLON.Color3(0.1, 0.1, 0.2);
        padMat.alpha = 0.8;
        pad.material = padMat;

        // 2. 네온 테두리
        let neonColor = new BABYLON.Color3(0, 1, 0.8);
        if (difficulty === 'MEDIUM') neonColor = new BABYLON.Color3(1, 0.6, 0);
        else if (difficulty === 'DIFFICULT') neonColor = new BABYLON.Color3(1, 0, 0.5);

        const borderLines = [
            [new BABYLON.Vector3(-parkingSpot.w*0.75, 0, -parkingSpot.l*0.75), new BABYLON.Vector3(-parkingSpot.w*0.75, 0, parkingSpot.l*0.75)],
            [new BABYLON.Vector3(-parkingSpot.w*0.75, 0, parkingSpot.l*0.75), new BABYLON.Vector3(parkingSpot.w*0.75, 0, parkingSpot.l*0.75)],
            [new BABYLON.Vector3(parkingSpot.w*0.75, 0, parkingSpot.l*0.75), new BABYLON.Vector3(parkingSpot.w*0.75, 0, -parkingSpot.l*0.75)]
        ];
        borderLines.forEach((points, i) => {
            const tube = BABYLON.MeshBuilder.CreateTube("neonTube" + i, {path: points, radius: 0.1, cap: BABYLON.Mesh.CAP_ALL}, scene);
            tube.parent = spotGroup;
            tube.position.y = 0.02;
            const tubeMat = new BABYLON.StandardMaterial("tubeMat" + i, scene);
            tubeMat.emissiveColor = neonColor;
            tubeMat.disableLighting = true;
            tube.material = tubeMat;
        });

        // 3. 입자(Particle) 효과 - 파란색 발광 파티클이 위로 솟아오름
        if (BABYLON.ParticleSystem) {
            const particleSystem = new BABYLON.ParticleSystem("particles", 50, scene);
            particleSystem.particleTexture = new BABYLON.Texture("https://playground.babylonjs.com/textures/flare.png", scene);
            particleSystem.emitter = spotGroup; 
            particleSystem.minEmitBox = new BABYLON.Vector3(-parkingSpot.w/2, 0, -parkingSpot.l/2);
            particleSystem.maxEmitBox = new BABYLON.Vector3(parkingSpot.w/2, 0.1, parkingSpot.l/2);
            
            if (difficulty === 'MEDIUM') {
                particleSystem.color1 = new BABYLON.Color4(1, 0.5, 0, 1.0);
                particleSystem.color2 = new BABYLON.Color4(1, 0.8, 0, 0.5);
                particleSystem.colorDead = new BABYLON.Color4(0.2, 0.1, 0, 0.0);
            } else if (difficulty === 'DIFFICULT') {
                particleSystem.color1 = new BABYLON.Color4(1, 0, 0, 1.0);
                particleSystem.color2 = new BABYLON.Color4(1, 0, 1, 0.5);
                particleSystem.colorDead = new BABYLON.Color4(0.2, 0, 0, 0.0);
            } else {
                particleSystem.color1 = new BABYLON.Color4(0, 1, 1, 1.0);
                particleSystem.color2 = new BABYLON.Color4(0, 0.5, 1, 0.5);
                particleSystem.colorDead = new BABYLON.Color4(0, 0, 0.2, 0.0);
            }
            particleSystem.minSize = 0.1;
            particleSystem.maxSize = 0.5;
            particleSystem.minLifeTime = 1.0;
            particleSystem.maxLifeTime = 2.0;
            particleSystem.emitRate = 15;
            particleSystem.blendMode = BABYLON.ParticleSystem.BLENDMODE_ADD;
            particleSystem.gravity = new BABYLON.Vector3(0, 1, 0);
            particleSystem.direction1 = new BABYLON.Vector3(0, 1, 0);
            particleSystem.direction2 = new BABYLON.Vector3(0, 1.5, 0);
            particleSystem.minEmitPower = 1;
            particleSystem.maxEmitPower = 2;
            particleSystem.updateSpeed = 0.01;
            particleSystem.start();
            envObjects.push({ dispose: () => particleSystem.stop() }); // 정리 용도
        }

        // 4. 거대한 "CAR PARKING" LED 전광판 (주차장 뒤쪽)
        const signBoard = BABYLON.MeshBuilder.CreatePlane("signBoard", {width: 15, height: 5}, scene);
        signBoard.position = new BABYLON.Vector3(parkingSpot.x, 3.5, parkingSpot.z - parkingSpot.l/2 - 3);
        signBoard.rotation.y = Math.PI; // 표지판이 차량을 바라보도록 180도 회전
        
        // DynamicTexture로 텍스트 렌더링
        const signTexture = new BABYLON.DynamicTexture("signTex", {width: 1024, height: 256}, scene, false);
        signTexture.hasAlpha = true;
        const signMat = new BABYLON.StandardMaterial("signMat", scene);
        signMat.diffuseTexture = signTexture;
        signMat.emissiveTexture = signTexture;
        signMat.disableLighting = true; // 스스로 빛나게
        signMat.backFaceCulling = false;
        signBoard.material = signMat;

        // 배경색, 텍스트 그리기
        const ctx = signTexture.getContext();
        ctx.fillStyle = "#050510"; // 어두운 보라/남색 배경
        ctx.fillRect(0, 0, 1024, 256);
        // 네온 테두리 그리기
        ctx.strokeStyle = "#00FFFF";
        ctx.lineWidth = 15;
        ctx.strokeRect(10, 10, 1004, 236);
        
        // 텍스트 그리기 (VIP 제거하고 폰트 크기 키움)
        signTexture.drawText("CAR PARKING", null, 160, "bold 110px Arial", "#FFFFFF", null, true);
        
        // 네온 깜빡임 애니메이션 (Material 알파값 조정)
        let alphaPhase = 0;
        const signObserver = scene.onBeforeRenderObservable.add(() => {
            alphaPhase += 0.05;
            signBoard.visibility = 0.8 + 0.2 * Math.sin(alphaPhase);
        });
        
        envObjects.push({ dispose: () => scene.onBeforeRenderObservable.remove(signObserver) });

        // 5. 무빙 스포트라이트 (위에서 바닥을 쏘는 조명 2개)
        const spotLight1 = new BABYLON.SpotLight("spotLight1", new BABYLON.Vector3(parkingSpot.x - 4, 8, parkingSpot.z - 2), new BABYLON.Vector3(1, -1, 0), Math.PI / 3, 2, scene);
        const spotLight2 = new BABYLON.SpotLight("spotLight2", new BABYLON.Vector3(parkingSpot.x + 4, 8, parkingSpot.z - 2), new BABYLON.Vector3(-1, -1, 0), Math.PI / 3, 2, scene);
        
        if (difficulty === 'MEDIUM') {
            spotLight1.diffuse = new BABYLON.Color3(1, 0.8, 0);
            spotLight2.diffuse = new BABYLON.Color3(1, 0.4, 0);
        } else if (difficulty === 'DIFFICULT') {
            spotLight1.diffuse = new BABYLON.Color3(1, 0, 0);
            spotLight2.diffuse = new BABYLON.Color3(0.5, 0, 1);
        } else {
            spotLight1.diffuse = new BABYLON.Color3(0, 1, 1);
            spotLight2.diffuse = new BABYLON.Color3(1, 0, 1);
        }
        spotLight1.intensity = 2.0;
        spotLight2.intensity = 2.0;

        let lightAngle = 0;
        const lightObserver = scene.onBeforeRenderObservable.add(() => {
            lightAngle += 0.02;
            spotLight1.direction = new BABYLON.Vector3(Math.sin(lightAngle)*0.5, -1, Math.cos(lightAngle)*0.5);
            spotLight2.direction = new BABYLON.Vector3(Math.cos(lightAngle)*0.5, -1, Math.sin(lightAngle)*0.5);
        });
        envObjects.push({ dispose: () => { spotLight1.dispose(); spotLight2.dispose(); scene.onBeforeRenderObservable.remove(lightObserver); } });
        
        // 테마별 환경 생성 로직
        if (difficulty === 'EASY') {
            const treeTrunk = BABYLON.MeshBuilder.CreateCylinder("trunk", {height: 2, diameter: 0.5}, scene);
            const trunkMat = new BABYLON.StandardMaterial("trunkMat", scene);
            trunkMat.diffuseColor = new BABYLON.Color3(0.4, 0.25, 0.1);
            treeTrunk.material = trunkMat;

            const treeLeaves = BABYLON.MeshBuilder.CreateCylinder("leaves", {height: 4, diameterTop: 0, diameterBottom: 2.5, tessellation: 5}, scene);
            treeLeaves.position.y = 2.5;
            const leavesMat = new BABYLON.StandardMaterial("leavesMat", scene);
            leavesMat.diffuseColor = new BABYLON.Color3(0.15, 0.6, 0.2);
            treeLeaves.material = leavesMat;

            const treeMesh = BABYLON.Mesh.MergeMeshes([treeTrunk, treeLeaves], true, true, undefined, false, true);
            treeMesh.isVisible = false; 

            // 맵 전역에 랜덤 배치 (도로 근처 제외)
            for (let i = 0; i < 150; i++) {
                const t = treeMesh.createInstance("tree" + i);
                let tx, tz;
                let onRoad = true;
                let attempts = 0;
                while (onRoad && attempts < 50) {
                    tx = (Math.random() - 0.5) * 160;
                    tz = (Math.random() - 0.5) * 200;
                    // 타일 반경 6 안은 도로로 간주하여 피함
                    if (activeMap) {
                        onRoad = activeMap.objects.some(obj => Math.abs(obj.x - tx) < 6 && Math.abs(obj.z - tz) < 6);
                    } else {
                        onRoad = false;
                    }
                    attempts++;
                }
                if (!onRoad) {
                    t.position.set(tx, 0, tz);
                    const scale = 0.7 + Math.random() * 0.8;
                    t.scaling.set(scale, scale, scale);
                    t.rotation.x = (Math.random() - 0.5) * 0.2;
                    t.rotation.z = (Math.random() - 0.5) * 0.2;
                    t.rotation.y = Math.random() * Math.PI * 2;
                    envObjects.push(t);
                } else {
                    t.dispose();
                }
            }
        } else if (difficulty === 'MEDIUM') {
            // 도심 공사장 테마
            BABYLON.SceneLoader.ImportMeshAsync("", "roads/models/", "construction-cone.glb", scene).then((result) => {
                const cone = result.meshes[0];
                cone.scaling = new BABYLON.Vector3(8.1, 8.1, 8.1);
                cone.isVisible = false;
                for (let i = 0; i < 100; i++) {
                    let tx = (Math.random() - 0.5) * 160;
                    let tz = (Math.random() - 0.5) * 200;
                    if (activeMap && activeMap.objects.some(obj => Math.abs(obj.x - tx) < 6 && Math.abs(obj.z - tz) < 6)) continue;
                    const c = cone.clone("cone" + i);
                    c.position.set(tx, 0.05, tz);
                    c.isVisible = true;
                    envObjects.push(c);
                }
            });
            BABYLON.SceneLoader.ImportMeshAsync("", "roads/models/", "construction-barrier.glb", scene).then((result) => {
                const barrier = result.meshes[0];
                barrier.scaling = new BABYLON.Vector3(8.1, 8.1, 8.1);
                barrier.isVisible = false;
                for (let i = 0; i < 50; i++) {
                    let tx = (Math.random() - 0.5) * 160;
                    let tz = (Math.random() - 0.5) * 200;
                    if (activeMap && activeMap.objects.some(obj => Math.abs(obj.x - tx) < 6 && Math.abs(obj.z - tz) < 6)) continue;
                    const b = barrier.clone("cbarrier" + i);
                    b.position.set(tx, 0.05, tz);
                    b.rotation.y = Math.random() * Math.PI;
                    b.isVisible = true;
                    envObjects.push(b);
                }
            });
        } else if (difficulty === 'DIFFICULT') {
            // 네온 스카이웨이 테마
            BABYLON.SceneLoader.ImportMeshAsync("", "roads/models/", "light-curved.glb", scene).then((result) => {
                const lightPole = result.meshes[0];
                lightPole.scaling = new BABYLON.Vector3(8.1, 8.1, 8.1);
                lightPole.isVisible = false;
                
                for (let i = 0; i < 60; i++) {
                    let tx = (Math.random() - 0.5) * 120;
                    let tz = (Math.random() - 0.5) * 120;
                    if (activeMap && activeMap.objects.some(obj => Math.abs(obj.x - tx) < 6 && Math.abs(obj.z - tz) < 6)) continue;
                    const lp = lightPole.clone("lightpole" + i);
                    lp.position.set(tx, 0.05, tz);
                    lp.rotation.y = Math.random() * Math.PI * 2;
                    lp.isVisible = true;
                    envObjects.push(lp);
                }
            });
            // 떠다니는 네온 입자 배경 효과
            if (BABYLON.ParticleSystem) {
                const ps = new BABYLON.ParticleSystem("bgParticles", 200, scene);
                ps.particleTexture = new BABYLON.Texture("https://playground.babylonjs.com/textures/flare.png", scene);
                ps.emitter = new BABYLON.Vector3(0, 0, 0); 
                ps.minEmitBox = new BABYLON.Vector3(-100, -20, -100);
                ps.maxEmitBox = new BABYLON.Vector3(100, 20, 100);
                ps.color1 = new BABYLON.Color4(1, 0, 1, 0.8);
                ps.color2 = new BABYLON.Color4(0, 1, 1, 0.5);
                ps.colorDead = new BABYLON.Color4(0, 0, 0, 0);
                ps.minSize = 0.5;
                ps.maxSize = 1.5;
                ps.minLifeTime = 2.0;
                ps.maxLifeTime = 5.0;
                ps.emitRate = 50;
                ps.direction1 = new BABYLON.Vector3(0, 1, 0);
                ps.direction2 = new BABYLON.Vector3(0, 2, 0);
                ps.start();
                envObjects.push({ dispose: () => ps.stop() });
            }
        }
    } else {
        parkingSpot = { x: 9999, z: 9999, w: 0, l: 0 };
        carPhysics.x = 0; carPhysics.z = 10; carPhysics.angle = Math.PI;
    }
}

let wheelMeshes = [];
let frontWheelGroups = [];

/**
 * 차량 모델 생성
 */
function createCar() {
    const v = currentVehicle;
    carGroup = new BABYLON.TransformNode("carGroup", scene);

    // 충돌 전용 투명 HitBox 생성 (바닥 재질과의 오작동 방지를 위해 살짝 띄움)
    const hitBox = BABYLON.MeshBuilder.CreateBox("hitBox", {width: v.w * 0.8, height: 0.5, depth: v.l * 0.8}, scene);
    hitBox.parent = carGroup;
    hitBox.position = new BABYLON.Vector3(0, 0.4, 0); 
    hitBox.isVisible = false;

    let modelFile = "";
    switch (v.type) {
        case "sedan": modelFile = "kenney_car-kit/Models/GLB%20format/sedan.glb"; break;
        case "sports": modelFile = "kenney_car-kit/Models/GLB%20format/race.glb"; break;
        case "truck": modelFile = "kenney_car-kit/Models/GLB%20format/truck.glb"; break;
        default: modelFile = "kenney_car-kit/Models/GLB%20format/sedan.glb";
    }

    const lastSlash = modelFile.lastIndexOf('/');
    const rootUrl = modelFile.substring(0, lastSlash + 1);
    const fileName = modelFile.substring(lastSlash + 1);

    BABYLON.SceneLoader.ImportMeshAsync("", rootUrl, fileName, scene).then(result => {
        const root = result.meshes[0];
        root.parent = carGroup;
        root.scaling = new BABYLON.Vector3(0.8, 0.8, 0.8);
        root.position = new BABYLON.Vector3(0, 0, 0);
        
        wheelMeshes = [];
        frontWheelGroups = [];
        result.meshes.forEach(m => {
            if (m.material) {
                m.material.backFaceCulling = false;
                m.material.usePhysicalLightFalloff = false;
            }
            if (m.name.toLowerCase().includes("wheel")) {
                wheelMeshes.push(m);
                if (m.name.toLowerCase().includes("front")) frontWheelGroups.push(m);
            }
        });
    });

    camera = new BABYLON.ArcRotateCamera("ArcCam", -Math.PI / 2, Math.PI / 3, 12, BABYLON.Vector3.Zero(), scene);
    camera.lockedTarget = carGroup; // 차량을 부드럽게 따라다님
    camera.lowerRadiusLimit = 3;    // 최대 줌인
    camera.upperRadiusLimit = 30;   // 최대 줌아웃
    camera.upperBetaLimit = Math.PI / 2 - 0.05; // 시점이 땅 밑으로 내려가지 않게 제한
    camera.wheelPrecision = 50;     // PC 마우스 휠 줌 감도
    camera.panningSensibility = 0;  // 우클릭/두손가락 이동(패닝) 방지 -> 항상 차 중심 유지
    camera.inertia = 0.9;           // 부드러운 관성 회전 효과
    
    // 모바일 터치(드래그, 핀치) 및 PC 마우스 조작을 엔진이 네이티브로 완벽하게 처리하도록 위임
    camera.attachControl(document.getElementById('renderCanvas'), true);
    
    scene.activeCamera = camera;
}

let steeringAngle = 0;
const maxSteering = 0.45;
let isSteeringActive = false;

/**
 * 물리 연산
 */
function updatePhysics() {
    if(isGameOver) return;
    const v = currentVehicle;

    if (!isSteeringActive) {
        if (!controls.left && !controls.right) {
            steeringAngle *= 0.85;
            if (Math.abs(steeringAngle) < 0.01) steeringAngle = 0;
        } else {
            if (controls.left) steeringAngle = Math.min(steeringAngle + 0.04, maxSteering);
            if (controls.right) steeringAngle = Math.max(steeringAngle - 0.04, -maxSteering);
        }
        
        const wheelUI = document.getElementById('steering-wheel');
        if (wheelUI) {
            const visualAngle = -(steeringAngle / maxSteering) * 120;
            wheelUI.style.transform = `rotate(${visualAngle}deg)`;
        }
    }

    wheelMeshes.forEach(m => {
        m.rotationQuaternion = null;
        m.rotation.x -= carPhysics.speed / 0.2; 
        if (m.name.toLowerCase().includes("front")) m.rotation.y = -steeringAngle;
    });

    if (controls.gas) {
        const dir = (currentGear === 'D') ? 1 : -1;
        carPhysics.speed += v.accel * dir;
    } else {
        carPhysics.speed *= 0.97; 
        if (Math.abs(carPhysics.speed) < 0.005) carPhysics.speed = 0;
    }
    
    if (controls.brake) {
        carPhysics.speed *= 0.82; 
        if (Math.abs(carPhysics.speed) < 0.01) carPhysics.speed = 0;
    }

    const speedLimit = currentGear === 'D' ? v.maxSpeed : v.maxSpeed * 0.5;
    if(carPhysics.speed > speedLimit) carPhysics.speed = speedLimit;
    if(carPhysics.speed < -speedLimit) carPhysics.speed = -speedLimit;

    const wheelbase = v.l * 0.75;
    if(Math.abs(carPhysics.speed) > 0.005) {
        carPhysics.angle -= (carPhysics.speed / wheelbase) * Math.tan(steeringAngle);
    }

    carPhysics.x -= Math.sin(carPhysics.angle) * carPhysics.speed;
    carPhysics.z -= Math.cos(carPhysics.angle) * carPhysics.speed;

    if (scene && roadMeshes.length > 0) {
        const halfL = v.l * 0.4;
        const cos = Math.cos(carPhysics.angle);
        const sin = Math.sin(carPhysics.angle);

        const frontPos = { x: carPhysics.x - sin * halfL, z: carPhysics.z - cos * halfL };
        const rearPos = { x: carPhysics.x + sin * halfL, z: carPhysics.z + cos * halfL };

        const rayF = new BABYLON.Ray(new BABYLON.Vector3(frontPos.x, carPhysics.y + 1.5, frontPos.z), new BABYLON.Vector3(0, -1, 0), 3.0);
        const rayR = new BABYLON.Ray(new BABYLON.Vector3(rearPos.x, carPhysics.y + 1.5, rearPos.z), new BABYLON.Vector3(0, -1, 0), 3.0);
        
        const pickF = scene.pickWithRay(rayF, (m) => roadMeshes.includes(m));
        const pickR = scene.pickWithRay(rayR, (m) => roadMeshes.includes(m));

        let targetHF = carPhysics.y, targetHR = carPhysics.y;
        if (pickF && pickF.hit) targetHF = pickF.pickedPoint.y;
        if (pickR && pickR.hit) targetHR = pickR.pickedPoint.y;

        const targetY = (targetHF + targetHR) / 2;
        carPhysics.y += (targetY - carPhysics.y) * 0.45;
        
        const pitch = Math.atan2(targetHF - targetHR, v.l * 0.8);

        if (carGroup) {
            carGroup.position.set(carPhysics.x, carPhysics.y, carPhysics.z);
            carGroup.rotation.y = carPhysics.angle;
            carGroup.rotation.x = pitch;
        }
    } else {
        if (carGroup) {
            carGroup.position.set(carPhysics.x, carPhysics.y, carPhysics.z);
            carGroup.rotation.y = carPhysics.angle;
            carGroup.rotation.x = 0;
        }
    }

    if (currentDifficulty !== 'FREE') {
        checkCollisions();
        checkWinCondition();
    }
}

/**
 * 카메라 조작 설정 (모바일 회전 및 줌)
 */
function setupMobileCamera() {
    // ArcRotateCamera의 네이티브 attachControl을 사용하므로, 
    // 기존의 부자연스러운 수동 터치 이벤트 계산 로직(FollowCamera 전용)은 완전히 삭제했습니다.
}

function checkCollisions() {
    // 시작 후 2.5초간 충돌 유예
    if (Date.now() - gameStartTime < 2500) return;

    // 레이캐스트 기반 초정밀 벽면 충돌 감지 (법선 벡터 확인으로 바닥 무시)
    if (scene && roadMeshes.length > 0 && carGroup) {
        const matrix = carGroup.getWorldMatrix();
        const w = currentVehicle.w * 0.48; // 아주 살짝만 닿아도 감지하도록 차폭/길이 인식을 넓힘
        const l = currentVehicle.l * 0.48;
        
        // 차체 주변 8방향 센서 로컬 좌표 (Y=0.4 높이)
        const localPoints = [
            new BABYLON.Vector3(w, 0.4, l), new BABYLON.Vector3(-w, 0.4, l),
            new BABYLON.Vector3(w, 0.4, -l), new BABYLON.Vector3(-w, 0.4, -l),
            new BABYLON.Vector3(0, 0.4, l), new BABYLON.Vector3(0, 0.4, -l),
            new BABYLON.Vector3(w, 0.4, 0), new BABYLON.Vector3(-w, 0.4, 0)
        ];
        const currentPoints = localPoints.map(p => BABYLON.Vector3.TransformCoordinates(p, matrix));
        
        for (let i = 0; i < currentPoints.length; i++) {
            const currentP = currentPoints[i];
            
            // 1. 바깥쪽으로 쏘는 센서 (가만히 서서 비비거나 닿는 것 완벽 감지)
            const localDir = new BABYLON.Vector3(localPoints[i].x, 0, localPoints[i].z).normalize();
            const outDir = BABYLON.Vector3.TransformNormal(localDir, matrix).normalize();
            const outStart = currentP.subtract(outDir.scale(0.1));
            const outRay = new BABYLON.Ray(outStart, outDir, 0.25);
            
            let pick = scene.pickWithRay(outRay, (m) => roadMeshes.includes(m));
            
            // 2. 이전 프레임에서 현재 프레임으로 이동한 궤적을 훑는 스윕(Sweep) 센서 (급커브/초고속 뚫림 100% 차단)
            if ((!pick || !pick.hit) && window.lastSensorPoints) {
                const startP = window.lastSensorPoints[i];
                const dist = BABYLON.Vector3.Distance(startP, currentP);
                if (dist > 0.01) {
                    const sweepDir = currentP.subtract(startP).normalize();
                    const sweepStart = startP.subtract(sweepDir.scale(0.1));
                    const sweepRay = new BABYLON.Ray(sweepStart, sweepDir, dist + 0.2);
                    pick = scene.pickWithRay(sweepRay, (m) => roadMeshes.includes(m));
                }
            }
            
            if (pick && pick.hit) {
                const normal = pick.getNormal(true, true);
                if (normal && Math.abs(normal.y) < 0.6) {
                    gameOver(false, "CRASHED!");
                    return;
                }
            }
        }
        window.lastSensorPoints = currentPoints;
    }

    // 외부 경계(Walls) 충돌 체크 (필요한 경우만)
    const corners = getCarCorners();
    for(let wall of walls) {
        if(corners.some(c => c.x > wall.x && c.x < wall.x + wall.w && c.z > wall.z && c.z < wall.z + wall.l)) {
            gameOver(false, "CRASHED!"); return;
        }
    }
}

function getCarCorners() {
    const cos = Math.cos(carPhysics.angle);
    const sin = Math.sin(carPhysics.angle);
    const w = currentVehicle.w / 2;
    const l = currentVehicle.l / 2;
    const offsets = [{dx:-w, dz:-l}, {dx:w, dz:-l}, {dx:w, dz:l}, {dx:-w, dz:l}];
    return offsets.map(p => ({
        x: carPhysics.x + (p.dx * cos + p.dz * sin),
        z: carPhysics.z + (-p.dx * sin + p.dz * cos)
    }));
}

function checkWinCondition() {
    const dist = Math.hypot(carPhysics.x - parkingSpot.x, carPhysics.z - parkingSpot.z);
    const angleMod = Math.abs(carPhysics.angle % Math.PI);
    const isAligned = angleMod < 0.2 || angleMod > (Math.PI - 0.2);
    if(dist < 1.0 && isAligned && Math.abs(carPhysics.speed) < 0.05) {
        gameOver(true, "PARKING SUCCESS!");
    }
}

function startGame(difficulty) {
    currentDifficulty = difficulty;
    isGameOver = false;
    gameStartTime = Date.now(); 
    carPhysics.speed = 0;
    carPhysics.angle = 0;
    controls.gas = false;
    controls.brake = false;
    controls.left = false;
    controls.right = false;
    window.lastSensorPoints = null;
    const mainMenu = document.getElementById('main-menu');
    const gameScreen = document.getElementById('game-screen');
    const overlay = document.getElementById('game-overlay');
    if (mainMenu) mainMenu.classList.add('hidden');
    if (gameScreen) gameScreen.classList.remove('hidden');
    if (overlay) overlay.classList.add('hidden');
    initBabylon();
    buildMap(difficulty);
    createCar();
    bindControls();
    setTimeout(() => { setupMobileCamera(); }, 500);
    
    // 난이도별 타이머 설정
    if (difficulty === 'FREE') {
        timerValue = 0;
    } else if (difficulty === 'EASY') {
        timerValue = 90;
    } else if (difficulty === 'MEDIUM') {
        timerValue = 150;
    } else if (difficulty === 'DIFFICULT') {
        timerValue = 240;
    } else {
        timerValue = 90;
    }
    
    const timerElem = document.getElementById('timer');
    const timerBox = document.getElementById('timer-box');
    if (timerBox) timerBox.style.display = (difficulty === 'FREE') ? 'none' : 'block';
    clearInterval(timerInterval);
    if (difficulty !== 'FREE') {
        timerInterval = setInterval(() => {
            timerValue--;
            if (timerElem) timerElem.innerText = timerValue;
            if(timerValue <= 0) gameOver(false, "TIME OVER!");
        }, 1000);
    }
    engine.runRenderLoop(() => {
        if(!isGameOver) {
            updatePhysics();
            drawMinimap();
            scene.render();
        }
    });
}

function gameOver(win, msgText) {
    isGameOver = true;
    clearInterval(timerInterval);
    const overlay = document.getElementById('game-overlay');
    const msg = document.getElementById('result-message');
    if (overlay) overlay.classList.remove('hidden');
    if (msg) {
        msg.textContent = msgText;
        msg.style.color = win ? "#0f0" : "#f00";
    }
}

function backToMenu() {
    if (engine) engine.stopRenderLoop();
    document.getElementById('game-screen').classList.add('hidden');
    const menu = document.getElementById('main-menu');
    if (menu) menu.classList.remove('hidden');
    const vSel = document.getElementById('vehicle-selection');
    const dSel = document.getElementById('difficulty-selection');
    if (dSel) { dSel.style.opacity = '0'; dSel.classList.add('hidden'); }
    if (vSel) { vSel.classList.remove('hidden'); void vSel.offsetWidth; vSel.style.opacity = '1'; }
}

window.backToMenu = backToMenu;
window.backToVehicle = () => {
    const vSel = document.getElementById('vehicle-selection');
    const dSel = document.getElementById('difficulty-selection');
    if (dSel) {
        dSel.style.opacity = '0';
        setTimeout(() => {
            dSel.classList.add('hidden');
            if (vSel) { vSel.classList.remove('hidden'); void vSel.offsetWidth; vSel.style.opacity = '1'; }
        }, 300);
    }
};

window.startGame = startGame;
window.setGear = setGear;

function openEditor() {
    const editorWin = window.open('editor.html', '_blank');
    if (editorWin) {
        setTimeout(() => {
            let mapToSend = customMapDataEasy;
            if (currentDifficulty === 'MEDIUM') mapToSend = customMapDataMedium;
            if (currentDifficulty === 'DIFFICULT') mapToSend = customMapDataDifficult;
            editorWin.postMessage({ type: "LOAD_MAP", map: mapToSend }, "*");
        }, 1500);
    }
}
window.openEditor = openEditor;

function bindControls() {
    const gasBtn = document.getElementById('btn-gas');
    const brakeBtn = document.getElementById('btn-brake');
    const wheel = document.getElementById('steering-wheel');
    const wheelContainer = document.querySelector('.steering-wheel-container');
    const setControl = (key, val) => controls[key] = val;
    if (gasBtn) {
        gasBtn.onmousedown = gasBtn.ontouchstart = (e) => { e.preventDefault(); setControl('gas', true); };
        gasBtn.onmouseup = gasBtn.ontouchend = gasBtn.onmouseleave = () => setControl('gas', false);
    }
    if (brakeBtn) {
        brakeBtn.onmousedown = brakeBtn.ontouchstart = (e) => { e.preventDefault(); setControl('brake', true); };
        brakeBtn.onmouseup = brakeBtn.ontouchend = brakeBtn.onmouseleave = () => setControl('brake', false);
    }
    let startX = 0, startWheelAngle = 0, currentWheelAngle = 0;
    const startSteer = (e) => { e.preventDefault(); isSteeringActive = true; startX = e.touches ? e.touches[0].clientX : e.clientX; startWheelAngle = currentWheelAngle; if (wheel) wheel.style.transition = 'none'; };
    const moveSteer = (e) => { if (!isSteeringActive) return; const currentX = e.touches ? e.touches[0].clientX : e.clientX; const deltaX = currentX - startX; let angle = startWheelAngle + deltaX * 0.8; if (angle > 120) angle = 120; if (angle < -120) angle = -120; currentWheelAngle = angle; if (wheel) wheel.style.transform = `rotate(${angle}deg)`; steeringAngle = -(angle / 120) * maxSteering; };
    const endSteer = () => { isSteeringActive = false; if (wheel) { wheel.style.transition = 'transform 0.3s ease-out'; wheel.style.transform = 'rotate(0deg)'; } currentWheelAngle = 0; };
    if (wheelContainer) { wheelContainer.onmousedown = wheelContainer.ontouchstart = startSteer; window.onmousemove = window.ontouchmove = moveSteer; window.onmouseup = window.ontouchend = endSteer; }
    window.onkeydown = (e) => { const key = e.key.toLowerCase(); if(key === 'w' || key === 'arrowup') setControl('gas', true); if(key === 's' || key === 'arrowdown') setControl('brake', true); if(key === 'a' || key === 'arrowleft') setControl('left', true); if(key === 'd' || key === 'arrowright') setControl('right', true); };
    window.onkeyup = (e) => { const key = e.key.toLowerCase(); if(key === 'w' || key === 'arrowup') setControl('gas', false); if(key === 's' || key === 'arrowdown') setControl('brake', false); if(key === 'a' || key === 'arrowleft') setControl('left', false); if(key === 'd' || key === 'arrowright') setControl('right', false); };
}

function drawMinimap() {
    const canvas = document.getElementById('minimap');
    if (!canvas) return;
    const ctx = canvas.getContext('2d'), w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.save(); ctx.translate(w/2, h/2);
    const zoom = 1.0; 
    ctx.fillStyle = 'rgba(150,150,150,0.6)';
    walls.forEach(wall => {
        ctx.fillRect((wall.x - carPhysics.x) * zoom, (wall.z - carPhysics.z) * zoom, wall.w * zoom, wall.l * zoom);
    });
    if (parkingSpot) {
        ctx.fillStyle = 'rgba(0, 255, 0, 0.5)';
        ctx.fillRect((parkingSpot.x - parkingSpot.w/2 - carPhysics.x) * zoom, (parkingSpot.z - parkingSpot.l/2 - carPhysics.z) * zoom, parkingSpot.w * zoom, parkingSpot.l * zoom);
    }
    ctx.restore();
    ctx.save(); ctx.translate(w/2, h/2); ctx.rotate(-carPhysics.angle); ctx.fillStyle = '#ff0000'; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(3, 3); ctx.lineTo(-3, 3); ctx.fill(); ctx.restore();
}
