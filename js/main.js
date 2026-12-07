setTimeout(()=>{

  
    const header = document.querySelector('.site-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
  
    // 1. 스크롤 시 상단 내비게이션 그림자 및 현재 섹션 활성화
    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
  
      let currentId = '';
      const scrollPos = window.scrollY + 180;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        if (scrollPos >= top && scrollPos < top + height) {
          currentId = sec.getAttribute('id');
        }
      });
  
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentId}`) {
          link.classList.add('active');
        }
      });
    };
  
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  
    // 2. SKILL 게이지 애니메이션 (화면에 보일 때 부드럽게 채워짐)
    const skillRows = document.querySelectorAll('.skill-row');
    if ('IntersectionObserver' in window) {
      skillRows.forEach((row) => {
        const fill = row.querySelector('.skill-bar-fill');
        if (fill) fill.style.width = '0%';
      });
  
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const targetPercent = entry.target.getAttribute('data-percent') || '90';
              const fill = entry.target.querySelector('.skill-bar-fill');
              if (fill) {
                requestAnimationFrame(() => {
                  fill.style.width = `${targetPercent}%`;
                });
              }
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
  
      skillRows.forEach((row) => observer.observe(row));
    }
  
    // 3. WORK 카드 클릭 시 상세 모달 열기
    const modal = document.getElementById('workModal');
    const modalClose = document.getElementById('modalClose');
    const modalCategory = document.getElementById('modalCategory');
    const modalTitle = document.getElementById('modalTitle');
    const modalImg = document.getElementById('modalImg');
    const modalDesc = document.getElementById('modalDesc');
    const modalImgWrap = document.querySelector('.modal-img-wrap');
  
    const openModal = async (card,idx) => {
      let num = idx;

      const response = await fetch('./data.json');
      const items = await response.json();
      const category = card.dataset.category;
      
      let videoCount = items.VIDEO.length;
      if(category !== 'VIDEO') {
        num = num - videoCount;
        modalDesc.textContent = '';
        modalImgWrap.innerHTML = `<img src="${items[category][num].img}" alt="" id="modalImg" />`;
        
      }else{
        modalDesc.textContent = items[category][num].detailDesc;
        modalImgWrap.innerHTML = `<iframe id="modalImg" width="660" height="353" src="${items[category][num].videoUrl}" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
      }
      

      modalCategory.textContent = card.dataset.category || '';
      modalTitle.textContent = items[category][num].title || '';
      
      
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };
  
    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };
  
    document.addEventListener('click', (e) => {
  const card = e.target.closest('.work-card');

  if (!card) return;

  const cards = Array.from(
    document.querySelectorAll('.work-card')
  );

  const idx = cards.indexOf(card);

  if (idx !== -1) {
    openModal(card, idx);
  }
});
  
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  
    // 4. CONTACT US 이메일 클릭 시 클립보드 복사
    const copyBtn = document.querySelector('.copy-email-btn');
    const toast = document.getElementById('toast');
    let toastTimer = null;
  
    if (copyBtn && toast) {
      copyBtn.addEventListener('click', async () => {
        const email = copyBtn.dataset.email || 'dan878@naver.com';
        try {
          await navigator.clipboard.writeText(email);
        } catch (err) {
          const tempInput = document.createElement('input');
          tempInput.value = email;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          document.body.removeChild(tempInput);
        }
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => {
          toast.classList.remove('show');
        }, 2200);
      });
    }


},500);

