
async function loadJsonData() {
    const container = document.querySelectorAll('.work-grid');
    

    try {
    const response = await fetch('./data.json');
    const users = await response.json();

    container[0].innerHTML = users.VIDEO.map(item => `
       <article class="work-card" data-category="VIDEO">
              <div class="work-thumb-wrap">
                <img src="${item.img}" alt="캠핏 인포그래픽 썸네일" class="work-thumb" />
              </div>
              <div class="work-caption">
                <span class="work-tag">${item.title}</span>
                <span class="play-badge" aria-hidden="true"></span>
              </div>
            </article>
    `).join('');

    container[1].innerHTML = users.Graphic.map(item => `
      <article class="work-card graphic-card" data-category="Graphic" >
              <div class="work-thumb-full">
                <img src="${item.img}" alt="${item.title}" class="work-thumb" />
              </div>
            </article>
    `).join('');

    } catch (error) {
    console.error('데이터를 불러오는 중 오류 발생:', error);
    container[1].innerHTML = `<p style="color: red;">데이터를 불러오지 못했습니다.</p>`;
    }
}

loadJsonData();




