// DOM要素の取得
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const scrollTopBtn = document.getElementById('scroll-top');
const navLinks = document.querySelectorAll('.nav-link');

// ハンバーガーメニューの切り替え
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// ナビゲーションリンククリック時の処理
navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      const offsetTop = targetSection.offsetTop - 80; // ヘッダーの高さを考慮
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }

    // モバイルメニューを閉じる
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

// スクロール時の処理
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // ヘッダーの背景を変更
  const header = document.querySelector('.header');
  if (scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.98)';
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = 'none';
  }

  // スクロールトップボタンの表示/非表示
  if (scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  // スクロールアニメーション
  animateOnScroll();
});

// スクロールトップボタンのクリック処理
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// スクロールアニメーション関数
function animateOnScroll() {
  const elements = document.querySelectorAll('.feature-card, .coffee-card, .pricing-card, .extraction-card');

  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('animate');
    }
  });
}

// フォーム送信処理
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // フォームデータの取得
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    // 簡単なバリデーション
    if (!name || !email || !subject || !message) {
      showNotification('すべての項目を入力してください。', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showNotification('有効なメールアドレスを入力してください。', 'error');
      return;
    }

    // 送信処理（実際の実装ではサーバーに送信）
    showNotification('お問い合わせありがとうございます。後日ご連絡いたします。', 'success');

    contactForm.reset();
  });
}

// メールアドレスのバリデーション
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// 通知表示関数
function showNotification(message, type) {
  // 既存の通知を削除
  const existingNotification = document.querySelector('.notification');
  if (existingNotification) {
    existingNotification.remove();
  }

  // 通知要素の作成
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;

  // スタイルの設定
  notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        border-radius: 10px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;

  if (type === 'success') {
    notification.style.background = '#2d5a27';
  } else {
    notification.style.background = '#ff6b35';
  }

  // DOMに追加
  document.body.appendChild(notification);

  // アニメーション
  setTimeout(() => {
    notification.style.transform = 'translateX(0)';
  }, 100);

  // 3秒後に削除
  setTimeout(() => {
    notification.style.transform = 'translateX(400px)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// 料金プランボタンのクリック処理
const pricingButtons = document.querySelectorAll('.pricing-button');
pricingButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    const planName = button.closest('.pricing-card').querySelector('.pricing-title').textContent;
    showNotification(`${planName}を選択しました！詳細はお問い合わせください。`, 'success');
  });
});

// CTAボタンのクリック処理
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
  ctaButton.addEventListener('click', () => {
    const pricingSection = document.querySelector('#pricing');
    if (pricingSection) {
      const offsetTop = pricingSection.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
}

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', () => {
  // 初期アニメーション
  setTimeout(() => {
    animateOnScroll();
  }, 500);

  // スムーズスクロールの設定
  document.documentElement.style.scrollBehavior = 'smooth';
});

// リサイズ時の処理
window.addEventListener('resize', () => {
  // モバイルメニューを閉じる
  if (window.innerWidth > 768) {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
});



// パフォーマンス最適化のためのthrottle関数
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  }
}

// スクロールイベントをthrottleで最適化
window.addEventListener('scroll', throttle(() => {
  const scrollY = window.scrollY;

  // ヘッダーの背景を変更
  const header = document.querySelector('.header');
  if (scrollY > 100) {
    header.style.background = 'rgba(255, 255, 255, 0.98)';
    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.background = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = 'none';
  }

  // スクロールトップボタンの表示/非表示
  if (scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }

  // スクロールアニメーション
  animateOnScroll();
}, 16)); // 60fps
