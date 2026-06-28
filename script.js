document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // 🌐 Multi-language Support
    // ==========================================
    const translations = {
        ar: {
            pageTitle: "شركة كليبس لإستيراد القرطاسية والأدوات المكتبية والهندسية والرسم",
            companyName: "شركة كليبس",
            companyDesc: "لإستيراد القرطاسية والأدوات المكتبية والهندسية والرسم",
            branchesTitle: "فروعنا ومواقعنا",
            branch1Title: "1. فرع راس حسن (قطاعي):",
            viewMap: "📍 عرض الموقع على الخريطة",
            branch2Title: "2. فرع طريق البينيا - البيفي (جملة):",
            branch3Title: "3. فرع الهضبة - جزيرة دوران القاسي (مقابل مسجد الصحابة):",
            whoWeAreTitle: "من نحن",
            whoWeAreText: "شركة كليبس هي إحدى الشركات الرائدة في ليبيا المتخصصة في استيراد وتوزيع القرطاسية، الأدوات المكتبية، مستلزمات الرسم، والمعدات الهندسية. نتميز بتقديم منتجات عالية الجودة تلبي احتياجات الطلاب، المهندسين، والمكاتب والشركات.",
            visionText: "رؤيتنا هي أن نكون الخيار الأول لكل من يبحث عن التميز والجودة في عالم القرطاسية. نسعى دائماً لتوفير أحدث المنتجات العالمية في السوق الليبي.",
            valuesTitle: "قيمنا ومبادئنا",
            value1: "<strong>الجودة:</strong> نلتزم بتوفير أفضل الماركات العالمية الأصلية.",
            value2: "<strong>المصداقية:</strong> علاقتنا بزبائننا مبنية على الثقة والشفافية.",
            value3: "<strong>خدمة العملاء:</strong> رضا الزبون هو غايتنا الأساسية، ونسعى لخدمتكم بأفضل شكل ممكن.",
            servicesTitle: "خدماتنا",
            service1: "بيع التجزئة والجملة للأفراد والشركات.",
            service2: "تجهيز المكاتب الهندسية والشركات بكافة المستلزمات.",
            service3: "توفير أدوات فنية ورسم متخصصة للمحترفين والهواة.",
            brandsTitle: "🏆 ماركاتنا",
            contactUs: "تواصل معنا",
            copyright: "&copy; 2026 شركة كليبس. جميع الحقوق محفوظة."
        },
        en: {
            pageTitle: "Clips Company - Stationery, Office & Engineering Supplies",
            companyName: "Clips Company",
            companyDesc: "Importing Stationery, Office, Engineering & Art Supplies",
            branchesTitle: "Our Branches & Locations",
            branch1Title: "1. Ras Hassan Branch (Retail):",
            viewMap: "📍 View Location on Map",
            branch2Title: "2. Al-Baniya Road Branch (Wholesale):",
            branch3Title: "3. Al-Hadhba Branch - Al-Qasi Roundabout (Opposite Al-Sahaba Mosque):",
            whoWeAreTitle: "Who We Are",
            whoWeAreText: "Clips Company is a leading Libyan company specializing in the import and distribution of stationery, office supplies, art materials, and engineering equipment. We are known for providing high-quality products that meet the needs of students, engineers, offices, and companies.",
            visionText: "Our vision is to be the first choice for anyone seeking excellence and quality in the world of stationery. We always strive to provide the latest global products in the Libyan market.",
            valuesTitle: "Our Values",
            value1: "<strong>Quality:</strong> We are committed to providing the best original global brands.",
            value2: "<strong>Integrity:</strong> Our relationship with our customers is built on trust and transparency.",
            value3: "<strong>Customer Service:</strong> Customer satisfaction is our primary goal, and we strive to serve you in the best possible way.",
            servicesTitle: "Our Services",
            service1: "Retail and wholesale sales for individuals and companies.",
            service2: "Equipping engineering offices and companies with all supplies.",
            service3: "Providing specialized art and drawing tools for professionals and hobbyists.",
            brandsTitle: "🏆 Our Brands",
            contactUs: "Contact Us",
            copyright: "&copy; 2026 Clips Company. All rights reserved."
        }
    };

    function setLanguage(lang) {
        const docHtml = document.querySelector('html');
        docHtml.setAttribute('lang', lang);
        docHtml.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');

        // Update Text Content
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang][key]) {
                element.innerHTML = translations[lang][key];
            }
        });

        // Update styles specific to direction if needed
        const notebookPage = document.querySelector('.notebook-page');
        if (lang === 'ar') {
            notebookPage.style.marginLeft = '20px';
            notebookPage.style.marginRight = '0';
            notebookPage.style.padding = '3rem 4rem 3rem 5rem';
        } else {
            notebookPage.style.marginLeft = '0';
            notebookPage.style.marginRight = '20px';
            notebookPage.style.padding = '3rem 5rem 3rem 4rem'; // Flip padding for spiral
        }
    }

    // ==========================================
    // 🖱️ Interactions & Animations
    // ==========================================

    // Tab Interaction
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function () {
            // Visual toggle effect
            tabs.forEach(t => {
                t.style.transform = 'translateX(0)';
                t.style.filter = 'brightness(1)';
            });
            this.style.transform = 'translateX(10px)';
            this.style.filter = 'brightness(1.2)';

            // Switch Language
            if (this.classList.contains('en')) {
                setLanguage('en');
            } else {
                setLanguage('ar');
            }
        });
    });

    // Sticky note interaction
    const stickyNote = document.querySelector('.sticky-note');
    if (stickyNote) {
        stickyNote.addEventListener('click', function () {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'stickyBounce 2s ease-in-out infinite';
            }, 100);

            // Create ripple effect
            createRipple(this, event);
        });
    }

    // Polaroid photos interaction
    const polaroids = document.querySelectorAll('.polaroid');
    polaroids.forEach((polaroid, index) => {
        // Stagger animation
        polaroid.style.animation = `fadeInRotate 0.8s ease-out ${index * 0.2}s both`;

        polaroid.addEventListener('click', function () {
            const currentRotation = this.style.transform;
            this.style.transform = 'rotate(0deg) scale(1.5)';
            this.style.zIndex = '1000';

            // Reset after 2 seconds
            setTimeout(() => {
                this.style.transform = currentRotation;
                this.style.zIndex = '';
            }, 2000);
        });
    });

    // Add fade-in animation for content sections
    const contentSections = document.querySelectorAll('.content-section');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInRight 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    contentSections.forEach(section => {
        section.style.opacity = '0';
        observer.observe(section);
    });

    // Highlight box wiggle on hover
    const highlightBox = document.querySelector('.highlight-box');
    if (highlightBox) {
        highlightBox.addEventListener('mouseenter', function () {
            this.style.animation = 'wiggle 0.5s ease';
        });

        highlightBox.addEventListener('animationend', function () {
            this.style.animation = '';
        });
    }

    // Utility function to create ripple effect
    function createRipple(element, e) {
        const ripple = document.createElement('span');
        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        element.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    }

    // Notification function (kept for future use if needed)
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.innerHTML = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add dynamic CSS for animations
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeInRotate {
            from {
                opacity: 0;
                transform: rotate(0deg) scale(0.5);
            }
            to {
                opacity: 1;
            }
        }
        
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(-30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes wiggle {
            0%, 100% { transform: rotate(-1deg); }
            25% { transform: rotate(1deg); }
            75% { transform: rotate(-2deg); }
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: rippleEffect 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes rippleEffect {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .notification {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(-100px);
            background: rgba(26, 86, 219, 0.95);
            color: white;
            padding: 15px 30px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            z-index: 10000;
            font-weight: bold;
            transition: transform 0.3s ease;
            text-align: center;
            backdrop-filter: blur(10px);
        }
        
        .notification.show {
            transform: translateX(-50%) translateY(0);
        }
    `;
    document.head.appendChild(style);

    console.log('✨ Notebook theme loaded with animations & i18n!');
});
