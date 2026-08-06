   // الشهادات
   const track = document.getElementById('certificatesTrack');
        const cards = Array.from(track.children);
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const dotsContainer = document.getElementById('sliderDots');

        let currentIndex = 0;

        // حساب عدد الكروت الظاهرة بناءً على عرض الشاشة
        function getCardsPerView() {
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 992) return 2;
            return 3;
        }

        // إنشاء نقاط التبديل (Dots) تلقائياً حسب عدد الكروت
        function updateDots() {
            dotsContainer.innerHTML = '';
            const maxIndex = Math.max(0, cards.length - getCardsPerView());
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

        function updateSlider() {
            const cardsPerView = getCardsPerView();
            const maxIndex = Math.max(0, cards.length - cardsPerView);
            
            if (currentIndex > maxIndex) currentIndex = maxIndex;
            if (currentIndex < 0) currentIndex = 0;

            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 30; // مسافة الـ gap بين الكروت
            const moveAmount = currentIndex * (cardWidth + gap);
            
            track.style.transform = `translateX(${moveAmount}px)`;
            
            // تحديث الـ Dots النشطة
            const dots = dotsContainer.children;
            Array.from(dots).forEach((dot, index) => {
                dot.classList.toggle('active', index === currentIndex);
            });
        }

        nextBtn.addEventListener('click', () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = cards.length - cardsPerView;
            if (currentIndex < maxIndex) {
                currentIndex++;
                updateSlider();
            } else {
                currentIndex = 0; // العودة للبداية
                updateSlider();
            }
        });

        prevBtn.addEventListener('click', () => {
            const cardsPerView = getCardsPerView();
            const maxIndex = cards.length - cardsPerView;
            if (currentIndex > 0) {
                currentIndex--;
                updateSlider();
            } else {
                currentIndex = maxIndex; // الانتقال للنهاية
                updateSlider();
            }
        });

        window.addEventListener('resize', () => {
            updateDots();
            updateSlider();
        });

        // التشغيل الأولي
        updateDots();
        updateSlider();
