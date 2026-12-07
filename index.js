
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


/* ================= WORK 슬라이드 기능 ================= */

function initWorkSliders() {
  document.querySelectorAll('.work-grid').forEach((grid, index) => {

    if (!grid.children.length) return;
    if (grid.parentElement.classList.contains('work-slider')) return;

    const slider = document.createElement('div');
    slider.className = 'work-slider';

    grid.parentNode.insertBefore(slider, grid);
    slider.appendChild(grid);

    grid.id = `work-slider-${index}`;

    const prev = document.createElement('button');
    prev.type = 'button';
    prev.className = 'work-slider-btn work-prev';
    prev.innerHTML = '&#10094;';
    prev.setAttribute('aria-label', '이전 작품');
    prev.setAttribute('aria-controls', grid.id);

    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'work-slider-btn work-next';
    next.innerHTML = '&#10095;';
    next.setAttribute('aria-label', '다음 작품');
    next.setAttribute('aria-controls', grid.id);

    slider.appendChild(prev);
    slider.appendChild(next);

    function moveSlide(direction) {
      const card = grid.querySelector('.work-card');

      if (!card) return;

      const gap = parseFloat(
        getComputedStyle(grid).columnGap
      ) || 0;

      const distance = card.offsetWidth + gap;

      const visibleCount = Math.max(
        1,
        Math.round((grid.clientWidth + gap) / distance)
      );

      grid.scrollBy({
        left: direction * distance * visibleCount
      });
    }

    function updateButtons() {
      prev.disabled = grid.scrollLeft <= 2;

      next.disabled =
        grid.scrollLeft + grid.clientWidth >=
        grid.scrollWidth - 2;
    }

    prev.addEventListener('click', () => moveSlide(-1));
    next.addEventListener('click', () => moveSlide(1));

    grid.addEventListener('scroll', updateButtons, {
      passive: true
    });

    window.addEventListener('resize', updateButtons);

    updateButtons();
  });
}

/* 작품 데이터 불러온 후 슬라이드 실행 */
loadJsonData().then(initWorkSliders);





