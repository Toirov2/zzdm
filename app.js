          // Language switcher data
      const translations = {
        uz: {
          navHome: "Bosh sahifa",
          navXizmat: "Xizmatlar",
          navProjects: "Loyihalar",
          introTitle: "Kelajakni Biz Bilan Qur!",
          introDesc: "Zamonaviy IT xizmatlar va ilg‘or texnologiyalar bilan orzularingizni ro‘yobga chiqaramiz.",
          contactButton: "Bog‘lanish",
          aboutTitle: "Biz haqimizda",
          aboutDesc: "ZDM — Zamonaviy Dasturlash Markazi sifatida biz innovatsion IT yechimlarni taqdim etamiz. Bizning jamoamiz tajribali dasturchilar, dizaynerlar va loyiha menejerlaridan iborat bo‘lib, ular mijozlarning ehtiyojlariga moslashtirilgan yuqori sifatli dasturiy ta’minotlar va xizmatlar yaratishga ixtisoslashgan.",
          navAbout: "Biz haqimizda",
          navServices: "Xizmatlar",
          submitButton: "Yuborish",
          navTariffs: "Ma'lumot",
          navSite: "Web-saytlar yaratish",
          navContact: "Bog'lanish",
          service1: "Sizning talabingizni, maqsadingizni va yo'nalishingizni aniqlaymiz.",
          service2: "Ranglarning yorqinligi, dastur dizayni, dastur xaritasi va uslubi.",
          service3: "Biz sizning g'oyalaringizni haqiqatga aylantiramiz.",
          service4: "Dasturiy ta'minotingizga bizning professional xodimlar tomonidan doimiy ravishda texnik va amaliy xizmat ko'rsatiladi.",
          whyUsTitle: "Nima uchun biz?",
          whyUsHighlight: "Eng samarali Intellektual dasturiy ta'minot ishlab chiqaruvchi kompaniyamiz.",
          whyUsDesc: "ZDM — Zamonaviy Dasturchilar Markazi — bu texnologiyalar, innovatsiyalar va ilg‘or dasturlash yechimlari bilan shug‘ullanuvchi zamonaviy IT kompaniya.",
          contactTitle: "Xabar Uchun",
          footer: "© 2025 Zamonaviy Dasturlash Markazi. Barcha huquqlar himoyalangan.",
          navApp: "Mobil ilovalar yaratish",
          navBot: "Telegram botlar yaratish",
          footerAbout: "Biz haqimizda",
          footerAboutDesc: "Yoshlar uchun zamonaviy dasturlash markazi",
          footerAddress: "Manzil",
          footerServices: "Xizmatlar",
          footerService1: "Web-sayt yaratish",
          footerService2: "Telegram bot",
          footerService3: "Mobil ilovalar",
          footerContact: "Qongiroq uchun"
        },
        ru: {
          navHome: "Главная",
          navProjects: "Проекты",
          introTitle: "Создавайте будущее вместе с нами!",
          introDesc: "Мы воплощаем ваши мечты в реальность с помощью современных ИТ-услуг и передовых технологий.",
          contactButton: "Связаться",
          navSite: "Создание веб-сайтов",
          aboutTitle: "О нас",
          submitButton: "Отправить",
          aboutDesc: "ZDM — Современный центр программирования, предоставляющий инновационные ИТ-решения.",
          navAbout: "О нас",
          navApp: "Создать мобильные приложение",
          navServices: "Услуги",
          navXizmat: "Услуги",
          navTariffs: "инфо",
          navContact: "Контакты",
          service1: "Мы определяем ваши требования, цели и направление.",
          service2: "Яркость цветов, дизайн программы, карта приложения и стиль.",
          service3: "Мы превращаем ваши идеи в реальность.",
          service4: "Ваше программное обеспечение обслуживается нашими профессиональными сотрудниками.",
          whyUsTitle: "Почему мы?",
          whyUsHighlight: "Самая эффективная компания по разработке интеллектуального программного обеспечения.",
          whyUsDesc: "ZDM — Современный центр программирования — это современная ИТ-компания, занимающаяся технологиями.",
          contactTitle: "написать сообщение",
          navApp: "Создавайте мобильные приложения",
          navBot: "Создание ботов Telegram",
          footer: "© 2025 Современный центр программирования. Все права защищены.",
          footerAbout: "О нас",
          footerAboutDesc: "Современный центр программирования для молодежи",
          footerAddress: "Адрес",
          footerServices: "Услуги",
          footerService1: "Создание веб-сайтов",
          footerService2: "Telegram боты",
          footerService3: "Мобильные приложения",
          footerContact: "Для связи"
        },
        en: {
          navXizmat: "Services",
          navHome: "Home",
          navProjects: "Projects",
          introTitle: "Build the Future with Us!",
          introDesc: "We bring your dreams to life with modern IT services and cutting-edge technologies.",
          contactButton: "Contact Us",
          aboutTitle: "About Us",
          navApp: "Create mobile applications",
          navSite: "Creating websites",
          aboutDesc: "ZDM — Modern Programming Center — offers innovative IT solutions.",
          navAbout: "About Us",
          navServices: "Services",
          navTariffs: "Info",
          submitButton: "Send",
          navContact: "Contact",
          service1: "We identify your requirements, goals, and direction.",
          service2: "Vibrant colors, program design, application roadmap, and style.",
          service3: "We turn your ideas into reality.",
          service4: "Your software is continuously supported by our professional staff.",
          whyUsTitle: "Why Choose Us?",
          whyUsHighlight: "The most efficient intelligent software development company.",
          whyUsDesc: "ZDM — Modern Programming Center — is a contemporary IT company focused on technology.",
          contactTitle: "to write a message",
          navBot: "Creating Telegram bots",
          footer: "© 2025 Modern Programming Center. All rights reserved.",
          footerAbout: "About Us",
          footerAboutDesc: "Modern programming center for youth",
          footerAddress: "Address",
          footerServices: "Services",
          footerService1: "Website creation",
          footerService2: "Telegram bots",
          footerService3: "Mobile applications",
          footerContact: "For contact"
        }
      };

      // Function to change language
      function changeLanguage() {
        const lang = document.getElementById('language-switcher').value;
        document.querySelectorAll('[data-lang]').forEach(element => {
          const key = element.getAttribute('data-lang');
          element.textContent = translations[lang][key];
        });
        document.documentElement.lang = lang;
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      }

      // Function to toggle burger menu
      function toggleMenu() {
        const nav = document.querySelector('.rowHeader ul');
        const burger = document.querySelector('.burger-menu');
        nav.classList.toggle('active');
        burger.classList.toggle('active');
      }

      // Scroll to section
      function scrollToSection(sectionId) {
        document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
      }

      // Initialize language on page load
      document.addEventListener('DOMContentLoaded', () => {
        changeLanguage();
        // Initialize main Swiper
        new Swiper('.mySwiper', {
          spaceBetween: 30,
          centeredSlides: true,
          autoplay: {
            delay: 2500,
            disableOnInteraction: false,
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
        });

        // Initialize footer Swiper
        new Swiper('.footer-swiper', {
          spaceBetween: 15,
          centeredSlides: true,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          navigation: {
            nextEl: '.footer-swiper-button-next',
            prevEl: '.footer-swiper-button-prev',
          },
          loop: true,
        });
      });

      // Form submission
      document.getElementById("myForm").addEventListener("submit", function (e) {
        e.preventDefault();
        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const describe = document.getElementById("describe").value;
        const token = "8293751032:AAHA60XvTGh969KCfK0mEmNVjMur9sLL7HM";
        const chat_id = "5165340806";
        const message = `
🧾 <b>Yangi buyurtma!</b>
👤 <b>Ism:</b> ${name}
📞 <b>Telefon:</b> ${phone}
💬 <b>Xabar:</b> ${describe}
🕐 <b>Sana:</b> ${new Date().toLocaleString()}
        `;
        fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            chat_id: chat_id,
            text: message,
            parse_mode: "HTML",
          }),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.ok) {
              alert("✅ Ma’lumot yuborildi!");
              document.getElementById("myForm").reset();
            } else {
              alert("❌ Xatolik: " + data.description);
            }
          })
          .catch((err) => {
            console.error(err);
            alert("❌ Tarmoq xatosi: " + err.message);
          });
      });
    