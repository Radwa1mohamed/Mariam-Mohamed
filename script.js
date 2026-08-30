/* ==========================================
   1. القائمة الجانبية للموبايل (Navigation Menu)
   ========================================== */
/* ==========================================
   1. التحكم بالقائمة الجانبية للموبايل
   ========================================== */
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelector('.nav-links');
    const menuToggle = document.querySelector('.menu-toggle');
    const navItems = document.querySelectorAll('.nav-links a');

    // فتح وإغلاق القائمة عند الضغط على زر الهامبرجر
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
        });
    }

    // إغلاق القائمة عند الضغط على أي رابط داخلها (للموبايل)
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (window.innerWidth <= 768 && navLinks) {
                navLinks.classList.remove('active');
            }
        });
    });

    // إغلاق القائمة عند الضغط في أي مكان خارجها
    document.addEventListener('click', (e) => {
        if (navLinks && navLinks.classList.contains('active')) {
            if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                navLinks.classList.remove('active');
            }
        }
    });
});

/* ==========================================
   2. تشغيل السلايدرات عند تحميل الصفحة
   ========================================== */
document.addEventListener('DOMContentLoaded', function() {

    // ------------------------------------------
    // أ) السلايدر الرئيسي الأول (Main Hero Slider)
    // ------------------------------------------
    const track = document.getElementById('sliderTrack');
    const container = document.getElementById('sliderContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dotsContainer = document.getElementById('dotsContainer');
    const slides = document.querySelectorAll('.slide-item');

    if (track && slides.length > 0) {
        let currentSlide = 0;
        const totalSlides = slides.length;
        let autoPlayTimer = null;
        const intervalTime = 5000;

        // إنشاء نقاط التنقل تلقائياً
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            slides.forEach((_, index) => {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (index === 0) dot.classList.add('active');
                dot.addEventListener('click', () => goToSlide(index));
                dotsContainer.appendChild(dot);
            });
        }

        const dots = dotsContainer ? dotsContainer.querySelectorAll('.dot') : [];

        function updateSlider() {
            track.style.transform = `translateX(${currentSlide * 100}%)`;
            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }

        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateSlider();
        }

        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateSlider();
        }

        function goToSlide(index) {
            currentSlide = index;
            updateSlider();
        }

        function startAutoPlay() {
            if (!autoPlayTimer) {
                autoPlayTimer = setInterval(nextSlide, intervalTime);
            }
        }

        function stopAutoPlay() {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }

        function resetAutoPlay() {
            stopAutoPlay();
            startAutoPlay();
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetAutoPlay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetAutoPlay();
            });
        }

        if (container) {
            container.addEventListener('mouseenter', stopAutoPlay);
            container.addEventListener('mouseleave', startAutoPlay);
            container.addEventListener('touchstart', stopAutoPlay, { passive: true });
            container.addEventListener('touchend', startAutoPlay, { passive: true });
        }

        startAutoPlay();
    }


    // ------------------------------------------
    // ب) سلايدر آراء العملاء (Chat Wall Section)
    // ------------------------------------------
    const chatTrack = document.getElementById('trackWrapper');
    const chatViewport = document.getElementById('viewportBox');
    const chatLeftBtn = document.getElementById('leftArrowBtn');
    const chatRightBtn = document.getElementById('rightArrowBtn');
    const chatDotsGroup = document.getElementById('dotsBoxGroup');
    const chatCards = document.querySelectorAll('.phone-chat-mockup');

    if (chatTrack && chatViewport && chatCards.length > 0) {
        let currentChatIndex = 0;
        let chatAutoPlayTimer = null;
        const chatIntervalTime = 4000;

        // معرفة عدد العناصر المعروضة بناءً على مقاس الشاشة
        function getItemsPerPage() {
            if (window.innerWidth > 992) return 3; // ديسكتاوب
            if (window.innerWidth > 768) return 2; // تابلت
            return 1;                              // موبايل
        }

        // حساب أقصى مؤشر يمكن الوصول إليه
        function getMaxIndex() {
            return Math.max(0, chatCards.length - getItemsPerPage());
        }

        // إنشاء النقاط بناءً على عدد الشاشات المتاحة
        function createChatDots() {
            if (!chatDotsGroup) return;
            chatDotsGroup.innerHTML = '';
            const maxIndex = getMaxIndex();

            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('div');
                dot.classList.add('chat-dot-item');
                if (i === currentChatIndex) dot.classList.add('active');
                dot.addEventListener('click', () => {
                    currentChatIndex = i;
                    updateChatSlider();
                    resetChatAutoPlay();
                });
                chatDotsGroup.appendChild(dot);
            }
        }

        // تحديث موقع السلايدر
        function updateChatSlider() {
            const gap = 20; // نفس قيمة الـ gap في CSS
            const cardWidth = chatCards[0].offsetWidth;
            const moveAmount = (cardWidth + gap) * currentChatIndex;

            // في اتجاه RTL، الإزاحة الموجبة تحرك التراك لليسار لإظهار الكروت التالية
            chatTrack.style.transform = `translateX(${moveAmount}px)`;

            // تحديث حالة النقاط
            if (chatDotsGroup) {
                const dots = chatDotsGroup.querySelectorAll('.chat-dot-item');
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentChatIndex);
                });
            }
        }

        function nextChatSlide() {
            const maxIndex = getMaxIndex();
            if (currentChatIndex < maxIndex) {
                currentChatIndex++;
            } else {
                currentChatIndex = 0; // العودة للبداية
            }
            updateChatSlider();
        }

        function prevChatSlide() {
            const maxIndex = getMaxIndex();
            if (currentChatIndex > 0) {
                currentChatIndex--;
            } else {
                currentChatIndex = maxIndex; // الانتقال للنهاية
            }
            updateChatSlider();
        }

        // أزرار الأسهم (في RTL: السهم الأيسر ينقل للتالي والسهم الأيمن ينقل للسابق)
        if (chatLeftBtn) {
            chatLeftBtn.addEventListener('click', () => {
                nextChatSlide();
                resetChatAutoPlay();
            });
        }

        if (chatRightBtn) {
            chatRightBtn.addEventListener('click', () => {
                prevChatSlide();
                resetChatAutoPlay();
            });
        }

        // التشغيل والإيقاف التلقائي
        function startChatAutoPlay() {
            if (!chatAutoPlayTimer) {
                chatAutoPlayTimer = setInterval(nextChatSlide, chatIntervalTime);
            }
        }

        function stopChatAutoPlay() {
            clearInterval(chatAutoPlayTimer);
            chatAutoPlayTimer = null;
        }

        function resetChatAutoPlay() {
            stopChatAutoPlay();
            startChatAutoPlay();
        }

        chatViewport.addEventListener('mouseenter', stopChatAutoPlay);
        chatViewport.addEventListener('mouseleave', startChatAutoPlay);
        chatViewport.addEventListener('touchstart', stopChatAutoPlay, { passive: true });
        chatViewport.addEventListener('touchend', startChatAutoPlay, { passive: true });

        // إعادة الحساب عند تغيير حجم الشاشة (Resize)
        window.addEventListener('resize', () => {
            if (currentChatIndex > getMaxIndex()) {
                currentChatIndex = getMaxIndex();
            }
            createChatDots();
            updateChatSlider();
        });

        // تهيئة التشفيل
        createChatDots();
        updateChatSlider();
        startChatAutoPlay();
    }
});

// الشهادات
  document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('certificatesTrack');
    const cards = Array.from(track.children);
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const dotsContainer = document.getElementById('sliderDots');

    if (!track || cards.length === 0) return;

    let currentIndex = 0;
    let touchStartX = 0;
    let touchEndX = 0;

    // 1. حساب عدد الكروت الظاهرة بالتوافق مع Media Queries الـ CSS
    function getCardsPerView() {
        const width = window.innerWidth;
        if (width < 768) return 1;
        if (width < 992) return 2;
        return 3;
    }

    // 2. جلب قيمة الـ Gap المحسوبة فعلياً من الـ CSS لضمان الدقة على كل الشاشات
    function getComputedGap() {
        const style = window.getComputedStyle(track);
        return parseFloat(style.gap) || 0;
    }

    // 3. إنشاء وتحديث الـ Dots ديناميكياً
    function updateDots() {
        dotsContainer.innerHTML = '';
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, cards.length - cardsPerView);

        for (let i = 0; i <= maxIndex; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === currentIndex) dot.classList.add('active');

            dot.addEventListener('click', () => {
                currentIndex = i;
                updateSlider();
            });
            dotsContainer.appendChild(dot);
        }
    }

    // 4. تحريك السلايدر ومراعاة اتجاه الـ RTL
    function updateSlider() {
        const cardsPerView = getCardsPerView();
        const maxIndex = Math.max(0, cards.length - cardsPerView);

        // حماية الـ Index من الخروج عن الحدود
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;

        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = getComputedGap();
        const moveAmount = currentIndex * (cardWidth + gap);

        // التحرّك مع اتجاه الصفحة (RTL / LTR)
        const isRTL = document.dir === 'rtl' || getComputedStyle(document.body).direction === 'rtl';
        const directionMultiplier = isRTL ? 1 : -1;

        track.style.transform = `translateX(${directionMultiplier * moveAmount}px)`;

        // تحديث حالة الـ Active Dot
        const dots = Array.from(dotsContainer.children);
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentIndex);
        });
    }

    // 5. التحكم عبر الأزرار
    nextBtn.addEventListener('click', () => {
        const cardsPerView = getCardsPerView();
        const maxIndex = cards.length - cardsPerView;

        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // العودة للبداية عند الوصول للنهاية
        }
        updateSlider();
    });

    prevBtn.addEventListener('click', () => {
        const cardsPerView = getCardsPerView();
        const maxIndex = cards.length - cardsPerView;

        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // الانتقال للنهاية عند الضغط على السابق من البداية
        }
        updateSlider();
    });

    // 6. دعم التصفح بالسحب باللمس (Touch Events) للشاشات اللمسية
    track.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].clientX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 40; // مسافة السحب الأدنى للتفعيل (بـ px)
        const diffX = touchEndX - touchStartX;
        const isRTL = document.dir === 'rtl' || getComputedStyle(document.body).direction === 'rtl';

        if (Math.abs(diffX) > swipeThreshold) {
            if ((diffX < 0 && !isRTL) || (diffX > 0 && isRTL)) {
                // سحب لليسار في RTL يعادل الزر التالي
                nextBtn.click();
            } else {
                // سحب لليمين يعادل الزر السابق
                prevBtn.click();
            }
        }
    }

    // 7. تحديث التخطيط فور تغيير حجم الشاشة (Resize)
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateDots();
            updateSlider();
        }, 100);
    });

    // التشغيل الأولي
    updateDots();
    updateSlider();
});

const backToTopBtn = document.getElementById('backToTop');

    // إظهار الزر عند النزول لأسفل بمقدار 300 بكسل
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    // الصعود للأعلى بسلاسة عند الضغط على الزر
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // حركة صعود ناعمة
        });
    });


    document.getElementById('footer-contact-form').addEventListener('submit', function(e) {
        e.preventDefault(); 
        
        const form = this;
        const submitBtn = document.getElementById('footer-submit-btn');
        const successMsg = document.getElementById('footer-success-msg');
        
        submitBtn.textContent = 'جاري التسجيل...';
        submitBtn.disabled = true;
        
        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                form.reset(); // تفريغ حقول الإدخال
                submitBtn.style.display = 'none'; // إخفاء زر الإرسال
                successMsg.style.display = 'block'; // إظهار رسالة "تم التسجيل"
            } else {
                alert('عذراً، حدث خطأ ما. يرجى المحاولة مرة أخرى.');
                submitBtn.textContent = 'إرسال الطلب';
                submitBtn.disabled = false;
            }
        })
        .catch(error => {
            alert('عذراً، يرجى التحقق من اتصالك بالإنترنت.');
            submitBtn.textContent = 'إرسال الطلب';
            submitBtn.disabled = false;
        });
    });

    
