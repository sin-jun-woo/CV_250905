// node app.js 로 결과 확인
// 정답 :
// 김코딩 님께 강남구 지점 쿠폰을 드립니다.
// 이던애 님께 부천시 지점 쿠폰을 드립니다.
// 최자바 님께 미추홀구 지점 쿠폰을 드립니다.

// 고객 정보를 담고 있는 객체 배열입니다. 각 고객은 이름, 나이, 주소(중첩 객체) 정보를 가집니다.
const customerData = [
  {
    name: "김코딩",
    age: 30,
    address: {
      province: "서울시",
      city: "강남구",
    },
  },
  {
    name: "박밸리",
    age: 25,
    address: {
      province: "경기도",
      city: "부천시",
    },
  },
  {
    name: "이던애",
    age: 36,
    address: {
      province: "경기도",
      city: "고양시",
    },
  },
  {
    name: "정분석",
    age: 43,
    address: {
      province: "충청도",
      city: "충주시",
    },
  },
  {
    name: "최자바",
    age: 40,
    address: {
      province: "인천시",
      city: "부평구",
    },
  },
];

// 이벤트가 진행되는 지역 정보를 담은 객체입니다.
// 키(key)는 '도/시' 단위이고, 값(value)은 이벤트가 열리는 '시/구' 단위의 배열입니다.
const eventData = {
  서울시: ["강남구", "구로구", "서대문구"],
  경기도: ["부천시", "수원시"],
  인천시: ["미추홀구", "서구"],
};

// 원본 데이터(customerData)를 수정하지 않기 위해 '깊은 복사(Deep Copy)'를 수행합니다.
// JSON.stringify로 객체를 문자열로 변환한 뒤, JSON.parse로 다시 객체로 만들어 완전히 새로운 복사본을 생성합니다.
const copiedData = JSON.parse(JSON.stringify(customerData));

// 복사된 고객 데이터 배열을 순회하며 쿠폰 발급 조건을 확인합니다.
for (const customer of copiedData) {
  // 구조 분해 할당을 사용해 현재 순회 중인 customer 객체에서 age와 address 속성을 추출합니다.
  const { age, address } = customer;
  // address 객체에서 province와 city를 추출합니다.
  // 만약 address 객체가 없거나(null, undefined), province 속성이 없다면 기본값으로 '서울시'를 사용합니다.
  // `address || {}`는 address가 null이나 undefined일 경우 에러가 발생하는 것을 방지하는 안전장치입니다.
  const { province = "서울시", city } = address || {};

  // 1. 나이가 30세 이상인 고객만 대상으로 합니다.
  if (age >= 30) {
    // 2. 고객의 거주 '도/시'(province)가 이벤트 대상 지역(eventData의 키)에 포함되는지 확인합니다.
    // `province in eventData`는 `eventData.hasOwnProperty(province)`와 유사하게 동작합니다.
    if (province in eventData) {
      // 3. 고객의 거주 '시/구'(city)가 해당 '도/시'의 이벤트 지역 목록에 포함되는지 확인합니다.
      const isEventCity = eventData[province].includes(city);

      // 만약 고객의 '시/구'가 이벤트 지역이 아니라면,
      if (!isEventCity) {
        // 해당 '도/시'의 첫 번째 이벤트 지역 쿠폰을 발급합니다.
        // 예: 경기도 고양시 거주 -> 경기도 이벤트 지역 중 첫 번째인 '부천시' 쿠폰 발급
        customer.coupon = eventData[province][0] + " 지점";
      } else {
        // 고객의 '시/구'가 이벤트 지역이라면, 해당 지역의 쿠폰을 발급합니다.
        customer.coupon = city + " 지점";
      }
    }
  }
}

// 쿠폰 발급 로직이 모두 끝난 후, 결과를 출력하기 위해 다시 데이터를 순회합니다.
for (const customer of copiedData) {
  // 구조 분해 할당으로 이름(name)과 쿠폰(coupon) 정보를 추출합니다.
  const { name, coupon } = customer;
  // customer 객체에 coupon 속성이 존재하는 경우에만 (즉, 쿠폰을 발급받은 고객만)
  if (coupon) {
    // 최종 메시지를 형식에 맞게 콘솔에 출력합니다.
    console.log(`${name} 님께 ${coupon} 쿠폰을 드립니다.\n`);
  }
}
