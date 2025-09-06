// node app.js 로 결과 확인
// 정답 :
// 전 학년 공통 시험 일정
// 1일차: 수학, 영어
// 2일차: 과학, 사회

// 1학년 시험 일정
// 1일차: 수학, 영어, 미술
// 2일차: 과학, 사회, 음악

// 2학년 시험 일정
// 1일차: 수학, 영어, 코딩
// 2일차: 과학, 사회, 체육

// 객체를 '깊은 복사(Deep Copy)'하는 재귀 함수입니다.
// JSON.stringify/parse 방식과 달리 함수(메서드)도 복사할 수 있습니다.
function deepCLone(o) {
  // 복사할 대상(o)이 원시 타입(string, number 등)이거나 null이면, 그대로 반환합니다.
  // 재귀 호출의 종료 조건 역할을 합니다.
  if (o === null || typeof o !== "object") {
    return o;
  }

  // 복사할 대상이 배열인 경우
  if (Array.isArray(o)) {
    // 새로운 빈 배열을 생성합니다.
    const clonedArr = [];
    // 원본 배열의 각 요소를 순회하면서,
    for (const value of o) {
      // 각 요소에 대해 deepCLone 함수를 재귀적으로 호출하여 깊은 복사를 수행하고,
      // 그 결과를 새 배열에 추가합니다.
      clonedArr.push(deepCLone(value));
    }
    // 모든 요소가 복사된 새 배열을 반환합니다.
    return clonedArr;
  }

  // 복사할 대상이 객체인 경우 (배열은 위에서 처리됨)
  // 새로운 빈 객체를 생성합니다.
  const clonedObject = {};
  // Object.entries를 사용해 원본 객체의 [키, 값] 쌍을 순회합니다.
  for (const [key, value] of Object.entries(o)) {
    // 각 값에 대해 deepCLone 함수를 재귀적으로 호출하여 깊은 복사를 수행하고,
    // 그 결과를 새 객체의 동일한 키에 할당합니다.
    clonedObject[key] = deepCLone(value);
  }
  // 모든 속성이 복사된 새 객체를 반환합니다.
  return clonedObject;
}

// 공통 시험 일정의 기본 틀이 되는 객체입니다.
const commonExams = {
  year: "전 학년 공통",
  exams: {
    "1일차": ["수학", "영어"],
    "2일차": ["과학", "사회"],
  },
  // 시험 일정을 콘솔에 출력하는 메서드(함수)입니다.
  // 여기서 'this'는 이 메서드를 호출한 객체를 가리킵니다.
  // (예: commonExams.schedule()에서는 commonExams, year1Exams.schedule()에서는 year1Exams)
  schedule() {
    console.log(`${this.year} 시험 일정`);
    for (const [day, subjects] of Object.entries(this.exams)) {
      console.log(`${day}: ${subjects.join(", ")}`);
    }
    console.log("");
  },
};

// deepCLone 함수를 사용해 commonExams 객체를 깊은 복사하여 1학년 시험 일정 객체를 만듭니다.
const year1Exams = deepCLone(commonExams);
// 복사된 객체의 속성을 수정합니다. 이 변경은 원본(commonExams)에 영향을 주지 않습니다.
year1Exams.year = "1학년";
year1Exams.exams["1일차"].push("미술");
year1Exams.exams["2일차"].push("음악");

// 2학년 시험 일정도 마찬가지로 깊은 복사를 통해 생성하고 수정합니다.
const year2Exams = deepCLone(commonExams);
year2Exams.year = "2학년";
year2Exams.exams["1일차"].push("코딩");
year2Exams.exams["2일차"].push("체육");

// 각 객체의 schedule 메서드를 호출하여それぞれの시험 일정을 출력합니다.
commonExams.schedule();
year1Exams.schedule();
year2Exams.schedule();
