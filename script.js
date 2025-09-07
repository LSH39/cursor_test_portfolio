// 모바일 내비 토글
const navToggleButton = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
if (navToggleButton && siteNav) {
	navToggleButton.addEventListener('click', () => {
		const isOpen = siteNav.classList.toggle('open');
		navToggleButton.setAttribute('aria-expanded', String(isOpen));
	});
}

// 스무스 스크롤
const internalLinks = document.querySelectorAll('a[href^="#"]');
internalLinks.forEach(link => {
	link.addEventListener('click', e => {
		const targetId = (link.getAttribute('href') || '').slice(1);
		const target = document.getElementById(targetId);
		if (target) {
			e.preventDefault();
			target.scrollIntoView({ behavior: 'smooth', block: 'start' });
		}
	});
});

// 푸터 연도
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Contact 폼 유효성 검증 (프론트만)
const form = document.getElementById('contactForm');
const feedback = document.querySelector('.form-feedback');
if (form) {
	form.addEventListener('submit', e => {
		e.preventDefault();
		const formData = new FormData(form);
		const name = (formData.get('name') || '').toString().trim();
		const email = (formData.get('email') || '').toString().trim();
		const message = (formData.get('message') || '').toString().trim();

		if (!name || !email || !message) {
			setFeedback('모든 필드를 입력해 주세요.', false);
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			setFeedback('올바른 이메일 형식을 입력해 주세요.', false);
			return;
		}

		// 데모용: 실제 전송 대신 성공 메시지
		setTimeout(() => {
			setFeedback('메시지가 전송되었어요! 빠르게 답장 드릴게요.', true);
			form.reset();
		}, 400);
	});
}

function setFeedback(text, success) {
	if (!feedback) return;
	feedback.textContent = text;
	feedback.style.color = success ? '#059669' : '#ef4444';
}
