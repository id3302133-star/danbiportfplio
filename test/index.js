// index.js
const projectContainer = document.getElementById("project-list");

async function renderProjectsFromJson() {
  try {
    // 1. JSON 파일 비동기 요청
    const response = await fetch("./projects.json");

    // 2. 파일 로드 실패 시 에러 발생
    if (!response.ok) {
      throw new Error(`데이터 로드 실패 (상태 코드: ${response.status})`);
    }

    // 3. JSON 응답을 자바스크립트 배열로 파싱
    const projectList = await response.json();

    // 4. 컨테이너 초기화 후 데이터 개수만큼 HTML 생성
    projectContainer.innerHTML = "";

    projectList.forEach((project) => {
      const card = document.createElement("div");

      card.innerHTML = `
        <img src="${project.thumbnail}" alt="${project.alt}">
        <p>${project.title}</p>
        <p>기여도 : ${project.contribution}</p>
        <p>날짜 : ${project.date}</p>
        <p>내용 : ${project.description}</p>
      `;

      projectContainer.appendChild(card);
    });

  } catch (error) {
    console.error("JSON 출력 오류:", error);
    projectContainer.innerHTML = "<p>작품 데이터를 불러오지 못했습니다.</p>";
  }
}

// 스크립트 실행
renderProjectsFromJson();