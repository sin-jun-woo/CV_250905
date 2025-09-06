// node app.js 로 결과 확인
// 정답 :
// 2023년 부원 정보 :  {
//   seniorMembers: [
//     { name: '미윤', age: 26 },
//     { name: '영희', age: 27 },
//     { name: '연준', age: 25 }
//   ],
//   juniorMembers: [
//     { name: '민준', age: 22 },
//     { name: '서연', age: 21 },
//     { name: '희수', age: 21 }
//   ]
// }
// 2024년 부원 정보 :  {
//   seniorMembers: [
//     { name: '미윤', age: 27 },
//     { name: '영희', age: 28 },
//     { name: '연준', age: 26 }
//   ],
//   juniorMembers: [
//     { name: '민준', age: 23 },
//     { name: '서연', age: 22 },
//     { name: '희수', age: 22 }
//   ]
// }

// 2023년 동아리 부원 정보를 담고 있는 객체입니다.
// seniorMembers와 juniorMembers라는 두 개의 키를 가지며,
// 각 키의 값은 부원들의 정보(이름, 나이)가 담긴 객체 배열입니다.
const clubMembers2023 = {
  seniorMembers: [
    { name: "미윤", age: 26 },
    { name: "영희", age: 27 },
    { name: "연준", age: 25 },
  ],
  juniorMembers: [
    { name: "민준", age: 22 },
    { name: "서연", age: 21 },
    { name: "희수", age: 21 },
  ],
};

// '깊은 복사(Deep Copy)'를 사용하여 2024년 부원 정보를 생성합니다.
// 1. JSON.stringify(clubMembers2023): clubMembers2023 객체를 JSON 형식의 문자열로 변환합니다.
//    이 과정에서 객체 내부의 모든 중첩된 구조까지 문자열로 바뀝니다.
// 2. JSON.parse(...): 위에서 생성된 JSON 문자열을 다시 JavaScript 객체로 변환합니다.
// 이 과정을 통해 원본(clubMembers2023)과는 완전히 독립된 새로운 객체(clubMembers2024)가 만들어집니다.
// 따라서 나중에 clubMembers2024를 수정해도 clubMembers2023에는 영향을 주지 않습니다.
const clubMembers2024 = JSON.parse(JSON.stringify(clubMembers2023));

// Object.values(clubMembers2024)는 clubMembers2024 객체의 값들만 모아 배열로 반환합니다.
// 반환되는 배열: [ [...seniorMembers], [...juniorMembers] ]
// for...of 반복문을 사용하여 이 배열을 순회합니다. 'memberList'에는 각 순회마다 부원 배열이 할당됩니다.
// (첫 번째 순회: seniorMembers 배열, 두 번째 순회: juniorMembers 배열)
for (const memberList of Object.values(clubMembers2024)) {
  // 중첩된 for...of 반복문으로, 각 부원 배열(memberList)의 요소(부원 객체)를 순회합니다.
  // 'member'에는 각 순회마다 { name: '...', age: ... } 형태의 객체가 할당됩니다.
  for (const member of memberList) {
    // 각 부원의 나이(age)를 1씩 증가시킵니다.
    // 이 변경은 깊은 복사된 clubMembers2024 객체에만 적용됩니다.
    member.age += 1;
  }
}

// 원본 객체인 2023년 부원 정보를 출력합니다. 값의 변화가 없습니다.
console.log("2023년 부원 정보 : ", clubMembers2023);
// 깊은 복사 후 나이가 1씩 증가된 2024년 부원 정보를 출력합니다.
console.log("2024년 부원 정보 : ", clubMembers2024);
