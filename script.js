// DOM 요소 선택
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

// 메뉴 토글 버튼에 클릭 이벤트 리스너 추가
menuToggle.addEventListener('click', () => {
    // 'active' 클래스를 토글하여 메뉴를 보여주거나 숨김
    nav.classList.toggle('active');
});