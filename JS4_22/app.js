// node app.js 로 결과 확인
// 정답 :
// <부서에서 긴급 배포에 투입 가능한 직원 수>
// 개발팀: 월요일: 2명, 화요일: 2명, 수요일: 2명
// 디자인팀: 월요일: 1명, 화요일: 2명, 수요일: 3명
// 기획팀: 월요일: 1명, 화요일: 1명, 수요일: 3명

// 각 팀별 직원들의 요일별 업무를 정의한 중첩 객체입니다.
// 일부 직원은 특정 요일 또는 모든 요일에 업무가 없을 수 있습니다 (예: 개발팀 직원3).
const tasks = {
  개발팀: {
    직원1: { tue: "긴급 배포", wed: "버그 수정" },
    직원2: { mon: "버그 수정", tue: "문서 작업" },
    직원3: {},
  },
  디자인팀: {
    직원1: { mon: "컨셉 회의", tue: "브랜딩", wed: "긴급 배포" },
    직원2: { mon: "컨셉 회의" },
    직원3: {},
  },
  기획팀: {
    직원1: { mon: "기획안 작성", tue: "프로토타입 검토" },
    직원2: { mon: "경쟁사 분석", tue: "시장 조사" },
    직원3: {},
  },
};

// 긴급 배포에 투입 가능한 직원 수를 팀별, 요일별로 집계하기 위한 객체입니다.
// 모든 값을 0으로 초기화합니다.
const urgentDeploymentCount = {
  개발팀: { mon: 0, tue: 0, wed: 0 },
  디자인팀: { mon: 0, tue: 0, wed: 0 },
  기획팀: { mon: 0, tue: 0, wed: 0 },
};

// for...in 반복문을 사용해 tasks 객체의 각 팀(team)을 순회합니다. (예: "개발팀", "디자인팀", ...)
for (const team in tasks) {
  // 중첩된 for...in 반복문으로 각 팀(tasks[team])에 속한 직원(employee)을 순회합니다. (예: "직원1", "직원2", ...)
  for (const employee in tasks[team]) {
    // '구조 분해 할당'과 '기본값' 문법을 사용합니다.
    // tasks[team][employee] 객체에서 mon, tue, wed 속성을 찾습니다.
    // 만약 해당 속성이 존재하지 않으면(즉, 그날 업무가 없으면),
    // 기본값으로 설정된 "긴급 배포" 문자열이 변수에 할당됩니다.
    const {
      mon = "긴급 배포",
      tue = "긴급 배포",
      wed = "긴급 배포",
    } = tasks[team][employee];

    // 위에서 할당된 mon 변수의 값이 "긴급 배포"와 일치하는지 확인합니다.
    // (원래 업무가 "긴급 배포"였거나, 업무가 없어서 기본값으로 할당된 경우 모두 해당됩니다.)
    // 조건이 참이면 해당 팀의 월요일 카운트를 1 증가시킵니다.
    if (mon === "긴급 배포") urgentDeploymentCount[team].mon++;
    // 화요일에 대해 동일한 작업을 수행합니다.
    if (tue === "긴급 배포") urgentDeploymentCount[team].tue++;
    // 수요일에 대해 동일한 작업을 수행합니다.
    if (wed === "긴급 배포") urgentDeploymentCount[team].wed++;
  }
}

// 결과 출력을 위한 헤더 메시지를 콘솔에 표시합니다.
console.log("<부서에서 긴급 배포에 투입 가능한 직원 수>");

// Object.entries()를 사용해 집계된 urgentDeploymentCount 객체를 [키, 값] 쌍의 배열로 변환하고,
// forEach 메서드로 각 요소를 순회합니다.
// department에는 팀 이름(예: "개발팀"), counts에는 {mon: 2, tue: 2, wed: 2} 같은 객체가 할당됩니다.
Object.entries(urgentDeploymentCount).forEach(([department, counts]) => {
  // counts 객체에서 mon, tue, wed 값을 다시 구조 분해 할당으로 추출합니다.
  const { mon, tue, wed } = counts;
  // 최종 결과를 포맷에 맞게 콘솔에 출력합니다.
  console.log(
    `${department}: 월요일: ${mon}명, 화요일: ${tue}명, 수요일: ${wed}명`
  );
});
