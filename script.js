// ====== DATA TRANH ======
const artworks = [
  {
    id: "autumn-girl",
    title: "Cỏ",
    year: 2024,
    medium: "Digital Painting",
    client: "Personal",
    description:
      "none",
    thumbnail: "assets/img1.jpeg",
    image: "assets/img1.jpeg",
    tags: ["portrait", "personal"]
  },
  {
    id: "cat",
    title: "Cat",
    year: 2024,
    medium: "Digital Illustration",
    client: "Poster cá nhân",
    description:
      "Con mèo",
    thumbnail: "assets/meo.jpeg",
    image: "assets/meo.jpeg",
    tags: ["environment", "personal"]
  },
  {
    id: "forest-spirit",
    title: "Forest Spirit",
    year: 2022,
    medium: "Digital Painting",
    client: "Book cover (concept)",
    description:
      "Một linh hồn rừng bao quanh bởi lá cây và ánh sáng, concept cho bìa tiểu thuyết fantasy.",
    thumbnail: "assets/forest-spirit-thumb.jpg",
    image: "assets/forest-spirit.jpg",
    tags: ["portrait", "environment"]
  },
  {
    id: "dream-poster",
    title: "Dream Poster",
    year: 2024,
    medium: "Poster Design",
    client: "Client freelance",
    description:
      "Poster cho một sự kiện âm nhạc với phong cách mơ màng, kết hợp blend mode và texture giấy.",
    thumbnail: "assets/dream-poster-thumb.jpg",
    image: "assets/dream-poster.jpg",
    tags: ["personal"]
  }
];

// ====== TRANSLATIONS (VI / EN) ======
const translations = {
  vi: {
    page_title_home: "Greentosan - Portfolio",
    page_title_all: "Tất cả tranh - Greentosan",

    nav_home: "Trang chủ",
    nav_gallery: "Gallery",
    nav_about: "Giới thiệu",
    nav_contact: "Liên hệ",
    nav_all_pictures: "Tất cả tranh",

    hero_tagline: "Illustrator / Concept Artist",
    hero_title: 'Xin chào, mình là <span class="accent">Greentosan</span> đây .',
    hero_desc:
      "Mình chuyên vẽ minh hoạ nhân vật, bìa sách và poster với tông màu giàu cảm xúc.",
    hero_btn_gallery: "Xem gallery",
    hero_btn_contact: "Liên hệ commission",
    hero_meta_1: "Freelance artist",
    hero_meta_2: "Nhận commission quốc tế",
    hero_avatar_info:
      "Hiện đang sống và làm việc tại Thành Phố Hồ Chí Minh.",
    hero_featured_note:
      "Một vài tranh gần đây của mình, kéo xuống để xem thêm.",

    gallery_title: "Gallery",
    gallery_desc:
      "Những bức tranh mình thích nhất. Click vào để xem chi tiết.",

    filter_all: "Tất cả",
    filter_portrait: "Portrait",
    filter_environment: "Environment",
    filter_personal: "Personal",

    about_title: "Giới thiệu",
    about_desc: "Một chút về mình và phong cách vẽ.",
    about_heading: "Xin chào, mình là Greentosan.",
    about_text:
      "Mình là artist làm việc chủ yếu trong mảng minh hoạ nhân vật và poster. Yêu thích màu sắc, ánh sáng và những câu chuyện nhỏ trong mỗi bức tranh.",
    about_item_style:
      "<strong>Phong cách:</strong> Digital painting, semi-realistic, fantasy",
    about_item_tools:
      "<strong>Công cụ:</strong> Photoshop, Procreate, Clip Studio Paint",
    about_item_based:
      "<strong>Làm việc tại:</strong> Hà Nội (VN) · Nhận job online",

    contact_title: "Liên hệ",
    contact_desc:
      "Nếu bạn muốn commission hoặc hợp tác, gửi cho mình vài dòng nhé.",
    contact_direct_title: "Hoặc liên hệ trực tiếp",
    contact_direct_reply_time: "Thường trả lời trong 1–2 ngày làm việc.",

    contact_label_name: "Tên *",
    contact_placeholder_name: "Tên hoặc nickname của bạn",
    contact_label_email: "Email *",
    contact_placeholder_email: "email@example.com",
    contact_label_subject: "Tiêu đề",
    contact_placeholder_subject: "VD: Commission bìa sách / poster",
    contact_label_message: "Nội dung *",
    contact_placeholder_message:
      "Mô tả ngắn về project, deadline, budget (nếu có)...",
    contact_submit: "Gửi",

    footer_rights: "Tất cả các quyền được bảo lưu.",

    all_title: "Tất cả tranh",
    all_desc: "Tất cả tranh của Greentosan (click để xem chi tiết).",
    all_nav_home: "Trang chính",
    all_nav_all: "Tất cả tranh",

    modal_contact_button: "Liên hệ về bức tranh này",

    form_error_required: "Vui lòng điền đầy đủ các trường bắt buộc.",
    form_email_opened:
      "Đã mở ứng dụng email của bạn. Nếu không thấy, hãy kiểm tra lại hoặc gửi email trực tiếp.",
    form_default_subject: "Commission từ {name}",
    email_label_name: "Tên",
    email_label_email: "Email",
    email_label_message: "Nội dung:",
    email_footer: "Được gửi từ portfolio website."
  },
  en: {
    page_title_home: "Greentosan - Art Portfolio",
    page_title_all: "All artworks - Greentosan",

    nav_home: "Home",
    nav_gallery: "Gallery",
    nav_about: "About",
    nav_contact: "Contact",
    nav_all_pictures: "All pictures",

    hero_tagline: "Illustrator / Concept Artist",
    hero_title: 'Hi, I\'m <span class="accent">Greentosan</span>.',
    hero_desc:
      "I create character illustrations, book covers and posters with rich, emotional colors.",
    hero_btn_gallery: "View gallery",
    hero_btn_contact: "Contact for commission",
    hero_meta_1: "Freelance artist",
    hero_meta_2: "Open for international commissions",
    hero_avatar_info:
      "Currently living and working in Ho Chi Minh city.",
    hero_featured_note:
      "A few of my recent works – scroll down to see more.",

    gallery_title: "Gallery",
    gallery_desc: "Some of my favorite pieces. Click to see details.",

    filter_all: "All",
    filter_portrait: "Portrait",
    filter_environment: "Environment",
    filter_personal: "Personal",

    about_title: "About",
    about_desc: "A bit about me and my illustration style.",
    about_heading: "Hi, I'm Greentosan.",
    about_text:
      "I'm an artist focusing on character illustration and posters. I love colors, lighting and the small stories inside each artwork.",
    about_item_style:
      "<strong>Style:</strong> Digital painting, semi-realistic, fantasy",
    about_item_tools:
      "<strong>Tools:</strong> Photoshop, Procreate, Clip Studio Paint",
    about_item_based:
      "<strong>Based in:</strong> Ha Noi (VN) · Available for remote work",

    contact_title: "Contact",
    contact_desc:
      "If you'd like to commission or collaborate, send me a message.",
    contact_direct_title: "Or contact directly",
    contact_direct_reply_time:
      "I usually reply within 1–2 business days.",

    contact_label_name: "Name *",
    contact_placeholder_name: "Your name or nickname",
    contact_label_email: "Email *",
    contact_placeholder_email: "email@example.com",
    contact_label_subject: "Subject",
    contact_placeholder_subject:
      "e.g. Book cover / poster commission",
    contact_label_message: "Message *",
    contact_placeholder_message:
      "Short description of your project, deadlines, budget (if any)...",
    contact_submit: "Send",

    footer_rights: "All rights reserved.",

    all_title: "All pictures",
    all_desc: "All of Greentosan's artworks (click to see details).",
    all_nav_home: "Main page",
    all_nav_all: "All pictures",

    modal_contact_button: "Contact about this artwork",

    form_error_required: "Please fill in all required fields.",
    form_email_opened:
      "Your email app has been opened. If nothing happens, please send an email manually.",
    form_default_subject: "Commission from {name}",
    email_label_name: "Name",
    email_label_email: "Email",
    email_label_message: "Message:",
    email_footer: "Sent from portfolio website."
  }
};

let currentLang = "vi";

// helper: dịch key với biến (vd {name})
function t(key, vars = {}) {
  const dict = translations[currentLang] || translations.vi;
  let text = dict[key] || "";
  Object.keys(vars).forEach((k) => {
    text = text.replace(`{${k}}`, vars[k]);
  });
  return text;
}

document.addEventListener("DOMContentLoaded", () => {
  const bodyClassList = document.body.classList;
  const isAllPicturesPage = bodyClassList.contains("all-pictures-page");
  const isHomePage = bodyClassList.contains("home-page");

  const galleryGrid = document.getElementById("galleryGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const navToggle = document.querySelector(".nav-toggle");
  const navList = document.querySelector(".nav-list");
  const yearSpan = document.getElementById("year");
  const langButtons = document.querySelectorAll(".lang-btn");

  // Modal
  const modal = document.getElementById("artworkModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalYear = document.getElementById("modalYear");
  const modalMedium = document.getElementById("modalMedium");
  const modalClient = document.getElementById("modalClient");
  const modalCloseBtn = document.querySelector(".modal-close");
  const modalBackdrop = document.querySelector(".modal-backdrop");

  // Contact form
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  // Năm footer
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Set ngôn ngữ cho toàn trang
  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem("lang", lang);

    const dict = translations[lang];
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "vi");

    if (isHomePage && dict.page_title_home) {
      document.title = dict.page_title_home;
    } else if (isAllPicturesPage && dict.page_title_all) {
      document.title = dict.page_title_all;
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = dict[key];
      if (typeof value === "string") {
        el.innerHTML = value;
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      const value = dict[key];
      if (typeof value === "string") {
        el.placeholder = value;
      }
    });
  }

  // Lấy language đã lưu
  const storedLang = localStorage.getItem("lang");
  if (storedLang === "en" || storedLang === "vi") {
    currentLang = storedLang;
  } else {
    currentLang = "vi";
  }

  setLanguage(currentLang);

  // Active state cho nút VI / EN
  if (langButtons && langButtons.length) {
    langButtons.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (!lang || lang === currentLang) return;
        setLanguage(lang);
        langButtons.forEach((b) => {
          b.classList.toggle("active", b.dataset.lang === lang);
        });
      });
    });
  }

  // Nav toggle (mobile)
  if (navToggle && navList) {
    navToggle.addEventListener("click", () => {
      navList.classList.toggle("is-open");
    });

    document.querySelectorAll(".nav-list a").forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("is-open");
      });
    });
  }

  // Mở / đóng modal
  function openModal(artId) {
    if (!modal) return;
    const art = artworks.find((a) => a.id === artId);
    if (!art) return;

    if (modalImage) {
      modalImage.src = art.image;
      modalImage.alt = art.title;
    }
    if (modalTitle) modalTitle.textContent = art.title;
    if (modalDescription) modalDescription.textContent = art.description;
    if (modalYear) modalYear.textContent = art.year;
    if (modalMedium) modalMedium.textContent = art.medium;
    if (modalClient) modalClient.textContent = art.client;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeModal);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Render gallery
  function renderGallery(items) {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = "";

    items.forEach((art) => {
      const card = document.createElement("article");
      card.className = "gallery-item";
      card.dataset.id = art.id;
      card.dataset.tags = art.tags.join(",");

      const imageSrc = isAllPicturesPage ? art.image : art.thumbnail;

      card.innerHTML = `
        <div class="gallery-thumb">
          <img src="${imageSrc}" alt="${art.title}" loading="lazy" />
        </div>
        <div class="gallery-meta">
          <h3>${art.title}</h3>
          <p>${art.year} · ${art.medium}</p>
        </div>
      `;

      card.addEventListener("click", () => openModal(art.id));
      galleryGrid.appendChild(card);
    });
  }

  // Filter gallery
  if (filterButtons && filterButtons.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;
        if (filter === "all") {
          renderGallery(artworks);
        } else {
          const filtered = artworks.filter((art) =>
            art.tags.includes(filter)
          );
          renderGallery(filtered);
        }
      });
    });
  }

  // Contact form
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const subjectInputEl = document.getElementById("subject");
      const messageInput = document.getElementById("message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const subjectTyped = subjectInputEl ? subjectInputEl.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        formStatus.textContent = t("form_error_required");
        formStatus.classList.remove("success");
        formStatus.classList.add("error");
        return;
      }

      const subject = subjectTyped || t("form_default_subject", { name });

      const body =
        `${t("email_label_name")}: ${name}\n` +
        `${t("email_label_email")}: ${email}\n\n` +
        `${t("email_label_message")}\n${message}\n\n` +
        `---\n${t("email_footer")}`;

      // ĐỔI email này thành email thật của bạn
      const toEmail = "youremail@example.com";

      const mailtoUrl = `mailto:${encodeURIComponent(
        toEmail
      )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        body
      )}`;

      window.location.href = mailtoUrl;

      formStatus.textContent = t("form_email_opened");
      formStatus.classList.remove("error");
      formStatus.classList.add("success");

      contactForm.reset();
    });
  }

  // Render lần đầu
  renderGallery(artworks);
});
