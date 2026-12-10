import type { Locale } from "./i18n";

const id = {
  ogLocale: "id_ID",
  meta: {
    title: "Vannesa Tania | Portfolio Web, Data & Desain",
    description:
      "Vannesa Tania, mahasiswa Sistem Informasi Universitas Andalas di Padang. Lihat proyek web, data dan AI, desain UI/UX, serta video yang pernah dikerjakan.",
    projectsTitle: "Proyek Web, Data & Desain | Vannesa Tania",
    projectsDescription:
      "Proyek Vannesa Tania: WebGIS Laravel, klasifikasi teks dengan NLP, aplikasi Android, dashboard data, serta desain dan video untuk organisasi kampus.",
    jobTitle: "Mahasiswa Sistem Informasi",
  },
  nav: {
    label: "Navigasi utama",
    menu: "Menu navigasi",
    language: "Pilih bahasa",
    skip: "Lewati ke konten",
    top: "Kembali ke atas",
    cta: "Ayo ngobrol",
    links: [
      { href: "#top", label: "Beranda" },
      { href: "#about", label: "Tentang" },
      { href: "#projects", label: "Proyek" },
      { href: "#skills", label: "Keahlian" },
      { href: "#experience", label: "Pengalaman" },
      { href: "#contact", label: "Kontak" },
    ],
  },
  hero: {
    intro:
      "Mahasiswa Sistem Informasi Universitas Andalas yang bikin web, olah data, dan bercerita lewat visual.",
    projects: "Lihat proyek",
    contact: "Hubungi saya",
    social: "Tautan sosial",
    email: "Kirim email",
    tags: "Bidang yang ditekuni",
    photo: "Foto Vannesa Tania",
    creativeDetail: "Editing, konten",
  },
  about: {
    eyebrow: "TENTANG SAYA",
    title: "Sedikit tentang saya",
    copy: "Mahasiswa Fakultas Teknologi Informasi di Universitas Andalas yang tertarik pada pengembangan teknologi, desain, data, dan konten kreatif. Saya percaya teknologi dan kreativitas dapat berjalan beriringan untuk memberikan dampak positif.",
    education: {
      title: "Pendidikan",
      text: "Sistem Informasi, Universitas Andalas",
    },
    likes: {
      title: "Yang saya suka",
      text: "Ngoding, desain, editing, dan belajar hal baru",
    },
    focus: {
      title: "Fokus saya",
      text: "Mewujudkan ide jadi sesuatu yang berguna",
    },
    learning: {
      title: "Sedang dipelajari",
      text: "AI, web development, dan UI/UX",
    },
  },
  projects: {
    eyebrow: "PROYEK PILIHAN",
    pageEyebrow: "SEMUA PROYEK",
    title: "Yang pernah saya buat",
    all: "Lihat semua proyek",
    skip: "Lewati ke daftar proyek",
    navLabel: "Navigasi proyek",
    home: "Kembali ke beranda",
    pageTitle: "Proyek, eksperimen, dan karya kreatif.",
    pageIntro:
      "Kumpulan hal yang pernah saya kerjakan, dari web dan data sampai desain dan video. Klik kartunya untuk lihat ceritanya.",
    listLabel: "Daftar seluruh proyek",
  },
  gallery: {
    filterLabel: "Filter kategori proyek",
    status: "Menampilkan {count} proyek untuk kategori {category}.",
    filters: {
      all: "Semua",
      development: "Development",
      data: "AI / Data",
      creative: "Kreatif",
      design: "Desain",
    },
    modalLabel: "DETAIL PROYEK",
    about: "Proyek ini",
    tags: "Teknologi dan keahlian",
    detail: "Detail proyek",
    close: "Tutup detail {title}",
    code: "Lihat kode",
    discuss: "Diskusikan proyek",
    subject: "Diskusi proyek {title}",
    preview: "Preview proyek {title}",
  },
  skills: {
    eyebrow: "KEAHLIAN SAYA",
    title: "Yang saya kuasai",
    listLabel: "Keahlian {title}",
    development:
      "Menerjemahkan ide menjadi aplikasi yang terstruktur, responsif, dan mudah digunakan.",
    data: "Membangun pengalaman web sekaligus mengolah data menjadi informasi yang bermakna.",
    design:
      "Menciptakan visual dan konten yang konsisten, komunikatif, serta terasa dekat dengan audiens.",
  },
  experience: {
    eyebrow: "PENGALAMAN & ORGANISASI",
    title: "Tempat saya belajar dan bertumbuh",
    hmsi: "Staf Dinas Media Informasi & Kreatif",
    bem: "Bendahara Dinas Media Informasi & Kreatif",
    sre: "Staf Divisi Media Development",
  },
  plush: {
    bear: { label: "Sapa beruang", sounds: ["Rawr~"] },
    bunny: { label: "Sapa kelinci", sounds: [] as string[] },
    calico: { label: "Elus kucing belang tiga", sounds: ["Nyaa~"] },
    persian: { label: "Elus kucing Persia", sounds: ["Miaw~", "Purrr..."] },
  },
  contact: {
    eyebrow: "MARI TERHUBUNG",
    title: "Punya proyek? Ayo ngobrol!",
    cardLabel: "Punya ide atau peluang kolaborasi?",
    cardTitle: "Mari membuat sesuatu yang bermanfaat bersama.",
    email: "Kirim email",
    copy: { idle: "Salin alamat email", copied: "Email tersalin" },
    rights: "Hak cipta dilindungi.",
    built: "Dirancang & dibuat dengan ♡",
  },
};

export type Dictionary = typeof id;

const en: Dictionary = {
  ogLocale: "en_US",
  meta: {
    title: "Vannesa Tania | Web, Data & Design Portfolio",
    description:
      "Vannesa Tania is an Information Systems student at Universitas Andalas in Padang, Indonesia. See projects in web, data and AI, UI/UX design, and video.",
    projectsTitle: "Web, Data & Design Projects | Vannesa Tania",
    projectsDescription:
      "Projects by Vannesa Tania: a Laravel WebGIS, NLP text classification, an Android app, data dashboards, and design and video for student organizations.",
    jobTitle: "Information Systems Student",
  },
  nav: {
    label: "Main navigation",
    menu: "Navigation menu",
    language: "Choose language",
    skip: "Skip to content",
    top: "Back to top",
    cta: "Let's talk",
    links: [
      { href: "#top", label: "Home" },
      { href: "#about", label: "About" },
      { href: "#projects", label: "Projects" },
      { href: "#skills", label: "Skills" },
      { href: "#experience", label: "Experience" },
      { href: "#contact", label: "Contact" },
    ],
  },
  hero: {
    intro:
      "Information Systems student at Universitas Andalas who builds for the web, works with data, and tells stories visually.",
    projects: "View projects",
    contact: "Contact me",
    social: "Social links",
    email: "Send an email",
    tags: "Areas of work",
    photo: "Photo of Vannesa Tania",
    creativeDetail: "Editing, content",
  },
  about: {
    eyebrow: "ABOUT ME",
    title: "A little about me",
    copy: "I study at the Faculty of Information Technology, Universitas Andalas, and I'm interested in technology, design, data, and creative content. I believe technology and creativity can go hand in hand to make a positive impact.",
    education: {
      title: "Education",
      text: "Information Systems, Universitas Andalas",
    },
    likes: {
      title: "What I enjoy",
      text: "Coding, design, editing, and learning new things",
    },
    focus: {
      title: "My focus",
      text: "Turning ideas into something useful",
    },
    learning: {
      title: "Currently learning",
      text: "AI, web development, and UI/UX",
    },
  },
  projects: {
    eyebrow: "SELECTED PROJECTS",
    pageEyebrow: "ALL PROJECTS",
    title: "Things I've built and created",
    all: "View all projects",
    skip: "Skip to the project list",
    navLabel: "Project navigation",
    home: "Back to home",
    pageTitle: "Projects, experiments, and creative work.",
    pageIntro:
      "A collection of things I've worked on, from web and data to design and video. Click a card to read its story.",
    listLabel: "List of all projects",
  },
  gallery: {
    filterLabel: "Filter projects by category",
    status: "Showing {count} projects in {category}.",
    filters: {
      all: "All",
      development: "Development",
      data: "AI / Data",
      creative: "Creative",
      design: "Design",
    },
    modalLabel: "PROJECT DETAILS",
    about: "This project",
    tags: "Technologies and skills",
    detail: "Project details",
    close: "Close details for {title}",
    code: "View code",
    discuss: "Discuss this project",
    subject: "About the project {title}",
    preview: "Preview of {title}",
  },
  skills: {
    eyebrow: "MY SKILLS",
    title: "Things I'm good at",
    listLabel: "{title} skills",
    development:
      "Turning ideas into structured, responsive, and easy-to-use applications.",
    data: "Building web experiences and turning data into meaningful information.",
    design:
      "Creating visuals and content that are consistent, clear, and relatable to the audience.",
  },
  experience: {
    eyebrow: "EXPERIENCE & ORGANIZATIONS",
    title: "Places I've learned and grown",
    hmsi: "Staff, Media, Information & Creative Department",
    bem: "Treasurer, Media, Information & Creative Department",
    sre: "Staff, Media Development Division",
  },
  plush: {
    bear: { label: "Say hi to the bear", sounds: ["Rawr~"] },
    bunny: { label: "Say hi to the bunny", sounds: [] as string[] },
    calico: { label: "Pet the calico cat", sounds: ["Nyaa~"] },
    persian: { label: "Pet the Persian cat", sounds: ["Meow~", "Purrr..."] },
  },
  contact: {
    eyebrow: "LET'S CONNECT",
    title: "Have a project in mind? Let's talk!",
    cardLabel: "Have an idea or a chance to collaborate?",
    cardTitle: "Let's make something useful together.",
    email: "Send an email",
    copy: { idle: "Copy email address", copied: "Email copied" },
    rights: "All rights reserved.",
    built: "Designed & built with ♡",
  },
};

const dictionaries: Record<Locale, Dictionary> = { id, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
