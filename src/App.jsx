import React, { useEffect, useMemo, useState } from "react";

const DATA_KEY = "site_data_v1";
const IMAGE_KEY = "site_book_images_v1";
const CLASS_IMAGE_KEY = "site_class_images_v2";
const ADMIN_PASSWORD = "brand2026"; // 운영 전 반드시 원하는 비밀번호로 변경하세요.

const initialData = {
  adminPassword: "brand2026",
  brand: {
    name: "오정화",
    title: "Digital & AI Educator",
    slogan: "스마트폰부터 AI까지,\n배움이 일상의 자신감이 되도록.",
    philosophy:
      "낯선 기술이 익숙한 일상이 되고, 배움이 스스로 해내는 힘이 되도록 함께합니다.",
    audience:
      "50~70대 시니어와 디지털 초보자, 생성형 AI를 쉽고 실용적으로 배우고 싶은 성인 학습자",
    designDirection:
      "따뜻한 오프화이트, 굵은 한글 타이포그래피, 넓은 여백, 신뢰감 있는 에디토리얼 무드",
    email: "hello@example.com",
    phone: "010-0000-0000",
  },
  intro: {
    eyebrow: "디지털과 AI의 문턱을 낮추는 사람",
    title: "배우기 쉽게, 써먹기 쉽게,\n혼자서도 할 수 있게.",
    body:
      "스마트폰이 낯선 분에게는 첫 시작의 자신감을, AI가 어려운 분에게는 직접 활용해 보는 즐거움을 전합니다. 설명만 듣는 것보다 직접 따라 하고, 만들어 보고, 일상에서 스스로 활용할 수 있는 배움을 중요하게 생각합니다.",
  },
  stats: [
    { value: "20+년", label: "디지털 교육 경험" },
    { value: "3", label: "핵심 교육 트랙" },
    { value: "50~70대", label: "주요 학습자" },
    { value: "1:1", label: "기관 맞춤 설계" },
  ],
  before: [
    "스마트폰 기능은 많지만 사용하는 기능은 몇 가지뿐이에요.",
    "ChatGPT와 AI가 궁금하지만 어디서 시작할지 모르겠어요.",
    "수업할 때는 알겠는데 집에 가면 다시 막막해요.",
    "이미지·영상 같은 콘텐츠는 나에게 너무 어려워 보여요.",
  ],
  after: [
    "필요한 스마트폰 기능을 찾아 일상에서 직접 활용합니다.",
    "생성형 AI에 질문하고 필요한 결과를 스스로 얻어봅니다.",
    "누군가에게 묻기 전에 먼저 한 번 시도해 보는 자신감이 생깁니다.",
    "AI를 활용해 이미지·영상·책 등 나만의 콘텐츠를 만들어봅니다.",
  ],
  courses: [
    {
      tag: "SMART LIFE",
      title: "스마트폰 & 생활 디지털",
      summary: "일상에서 가장 자주 쓰는 기능부터 차근차근 익히는 기초 과정",
      description:
        "스마트폰 설정, 카메라·갤러리, 카카오톡, 길찾기, 키오스크, 보안 등 생활 밀착형 기능을 실제 화면으로 따라 하며 익힙니다.",
      target: "시니어 · 디지털 초보자",
      level: "입문",
    },
    {
      tag: "AI LIFE",
      title: "생활 속 생성형 AI",
      summary: "ChatGPT와 Gemini를 생활 문제 해결에 연결하는 AI 입문 과정",
      description:
        "AI 질문법, 검색, 글쓰기, 여행, 생활 정보 정리 등 바로 써먹을 수 있는 주제로 생성형 AI의 기본 원리와 활용법을 익힙니다.",
      target: "AI 입문자 · 성인 학습자",
      level: "입문~기초",
    },
    {
      tag: "AI CREATIVE",
      title: "AI 콘텐츠 만들기",
      summary: "이미지·그림동화·음악·영상·책으로 확장하는 창작 실습 과정",
      description:
        "생성형 AI를 활용해 나만의 이미지, 그림동화, 음악, 영상, 전자책 등 결과물이 남는 프로젝트형 수업을 진행합니다.",
      target: "성인 학습자 · 강사 · 콘텐츠 입문자",
      level: "기초~실습",
    },
  ],
  teaching: [
    { title: "이해하기", text: "어려운 용어보다 생활 속 사례로 먼저 이해합니다." },
    { title: "따라하기", text: "강사의 화면을 보며 한 단계씩 직접 실행합니다." },
    { title: "직접 해보기", text: "내 스마트폰과 내 주제로 반복해서 연습합니다." },
    { title: "일상에 쓰기", text: "수업 밖에서도 혼자 다시 해볼 수 있도록 연결합니다." },
  ],
  books: [
    {
      title: "스마트폰과 함께하는 일상 디지털 여행",
      subtitle: "시니어를 위한 생활 밀착형 스마트폰 교재",
      image: "",
    },
    {
      title: "사자소학 필사노트",
      subtitle: "마음 수련과 하루 돌아보기 루틴을 돕는 필사 콘텐츠",
      image: "",
    },
  ],
  reviews: [
    {
      quote: "집에 가서 혼자 다시 해봤어요. 이제는 잘못 누를까 봐 겁부터 나지 않아요.",
      name: "60대 수강생",
      meta: "스마트폰 기초 과정",
    },
    {
      quote: "AI가 어렵게만 느껴졌는데 내 생활에 바로 써보니 훨씬 이해가 쉬웠습니다.",
      name: "성인 학습자",
      meta: "생성형 AI 입문",
    },
    {
      quote: "설명보다 직접 해보는 시간이 충분해서 수업이 끝난 뒤에도 기억에 남았습니다.",
      name: "수강생",
      meta: "AI 콘텐츠 제작",
    },
  ],
  faq: [
    {
      q: "스마트폰이나 AI를 전혀 몰라도 참여할 수 있나요?",
      a: "네. 입문 과정은 처음 사용하는 분도 따라올 수 있도록 어려운 용어보다 실제 화면과 생활 속 사례를 중심으로 진행합니다.",
    },
    {
      q: "기관에 맞게 강의 내용을 변경할 수 있나요?",
      a: "네. 대상 연령, 디지털 활용 수준, 교육 시간, 기관의 목적을 확인해 단회 특강부터 연속 과정까지 맞춤 구성할 수 있습니다.",
    },
    {
      q: "별도의 교재나 교육자료도 제공하나요?",
      a: "과정에 따라 직접 제작한 실습자료, 워크시트 또는 교재를 활용합니다. 수업 후에도 다시 확인할 수 있도록 구성합니다.",
    },
  ],
  specialClasses: [
    "스마트폰 사진·영상",
    "디지털 리터러시",
    "AI 그림동화",
    "나만의 책 만들기",
    "강사를 위한 AI 활용",
    "왕초보 바이브코딩",
  ],
  classImages: [
    { label: "강의 중인 모습", image: "" },
    { label: "스마트폰을 설명하는 모습", image: "" },
    { label: "수강생과 소통하는 모습", image: "" },
    { label: "AI 수업 화면", image: "" },
    { label: "교육자료", image: "" },
    { label: "교재", image: "" },
    { label: "콘텐츠 제작 장면", image: "" },
  ],
  experiences: [
    "OO도서관 '시니어 스마트폰 생활 디지털' 강사 (2025)",
    "XX복지관 '생활 속 생성형 AI 활용법' 특강 (2025)",
    "ㅁㅁ평생학습관 'AI 크리에이티브 콘텐츠 제작' 과정 강사 (2024)",
    "생성형 AI 활용 그림동화 제작 및 전자책 출판 다수",
    "디지털 리터러시 교육 콘텐츠 기획 및 교재 집필",
  ],
  managerInfo: {
    target: "50~70대 시니어, 디지털 입문자, 생성형 AI 입문자",
    level: "입문에서 기초 실습 단계까지 맞춤 조정 가능",
    duration: "단회 특강(2시간) 또는 4~8회기 연속 과정 권장",
    capacity: "원활한 실습 지도를 위해 15~20명 내외 권장",
    materials: "개인 스마트폰 (필요 시 노트북 또는 태블릿)",
    environment: "빔 프로젝터, 무선 인터넷(Wi-Fi) 필수",
    singleSession: "가능 (주제별 핵심 특강)",
    multiSession: "가능 (단계별 실습 및 결과물 도출 과정)",
    customization: "가능 (기관 맞춤형 커리큘럼 설계 및 교재 제공)",
  },
  sns: [
    { label: "인스타그램", url: "https://instagram.com/" },
    { label: "블로그", url: "https://blog.naver.com/" },
    { label: "유튜브", url: "https://youtube.com/" },
    { label: "쓰레드", url: "https://threads.net/" },
    { label: "브런치스토리", url: "https://brunch.co.kr/" },
  ],
  contact: {
    title: "함께 배우는 시간을 만들어볼까요?",
    text: "교육 대상과 기관의 목적에 맞는 디지털·AI 교육 프로그램을 함께 만들어갑니다.",
  },
};

const colors = {
  bg: "#F5F1E8",
  soft: "#EAE3D7",
  paper: "#FFFDF8",
  text: "#242321",
  body: "#625F59",
  accent: "#C86742",
  dark: "#26364A",
  line: "rgba(36,35,33,.14)",
};

const safeParse = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

const storageGet = async (key) => {
  if (!window.storage) return null;
  if (typeof window.storage.getItem === "function") {
    return await window.storage.getItem(key);
  }
  if (typeof window.storage.get === "function") {
    const result = await window.storage.get(key);
    return result && typeof result === "object" && "value" in result ? result.value : result;
  }
  return null;
};

const storageSet = async (key, value) => {
  if (!window.storage) return false;
  if (typeof window.storage.setItem === "function") {
    await window.storage.setItem(key, value);
    return true;
  }
  if (typeof window.storage.set === "function") {
    await window.storage.set(key, value);
    return true;
  }
  return false;
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  border: `1px solid ${colors.line}`,
  borderRadius: 10,
  padding: "11px 12px",
  background: colors.paper,
  color: colors.text,
  fontSize: 14,
  outline: "none",
};

const buttonStyle = {
  border: "none",
  borderRadius: 10,
  padding: "11px 16px",
  cursor: "pointer",
  fontWeight: 800,
  fontSize: 14,
};

function App() {
  const [data, setData] = useState(initialData);
  const [scrolled, setScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [openFaq, setOpenFaq] = useState(null);
  const [contactDone, setContactDone] = useState(false);
  const [contact, setContact] = useState({
    org: "",
    name: "",
    phone: "",
    email: "",
    course: "",
    targetAge: "",
    expectedCount: "",
    schedule: "",
    location: "",
    message: "",
  });
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [adminMessage, setAdminMessage] = useState("");
  const [storageReady, setStorageReady] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const raw = await storageGet(DATA_KEY);
        const imagesRaw = await storageGet(IMAGE_KEY);
        const classImagesRaw = await storageGet(CLASS_IMAGE_KEY);
        const saved = safeParse(raw, null);
        const images = safeParse(imagesRaw, {});
        const classImages = safeParse(classImagesRaw, {});
        if (saved) {
          const mergedBooks = (saved.books || initialData.books).map((book, index) => ({
            ...book,
            image: images[index] || book.image || "",
          }));
          const mergedClassImages = (saved.classImages || initialData.classImages).map((item, index) => ({
            ...item,
            image: classImages[index] || item.image || "",
          }));
          setData({ ...initialData, ...saved, books: mergedBooks, classImages: mergedClassImages });
        }
        if (!window.storage) setStorageReady(false);
      } catch {
        setStorageReady(false);
      }
    };
    load();

    const onScroll = () => setScrolled(window.scrollY > 30);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    onScroll();
    handleResize();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const saveData = async () => {
    try {
      const images = {};
      const classImages = {};
      const dataWithoutImages = {
        ...data,
        books: data.books.map((book, index) => {
          if (book.image) images[index] = book.image;
          return { ...book, image: "" };
        }),
        classImages: data.classImages.map((item, index) => {
          if (item.image) classImages[index] = item.image;
          return { ...item, image: "" };
        }),
      };
      const ok1 = await storageSet(DATA_KEY, JSON.stringify(dataWithoutImages));
      const ok2 = await storageSet(IMAGE_KEY, JSON.stringify(images));
      const ok3 = await storageSet(CLASS_IMAGE_KEY, JSON.stringify(classImages));
      if (!ok1 || !ok2 || !ok3) throw new Error("window.storage unavailable");
      setAdminMessage("저장되었습니다.");
      setTimeout(() => setAdminMessage(""), 2200);
    } catch {
      setAdminMessage("저장에 실패했습니다. window.storage 제공 여부를 확인하세요.");
    }
  };

  const resetData = async () => {
    setData(initialData);
    await storageSet(DATA_KEY, JSON.stringify(initialData));
    await storageSet(IMAGE_KEY, JSON.stringify({}));
    await storageSet(CLASS_IMAGE_KEY, JSON.stringify({}));
    setAdminMessage("샘플 데이터로 초기화했습니다.");
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const updatePath = (path, value) => {
    setData((prev) => {
      const next = JSON.parse(JSON.stringify(prev));
      let cursor = next;
      path.slice(0, -1).forEach((key) => {
        cursor = cursor[key];
      });
      cursor[path[path.length - 1]] = value;
      return next;
    });
  };

  const updateArrayItem = (key, index, field, value) => {
    setData((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) =>
        i === index
          ? typeof item === "string"
            ? value
            : { ...item, [field]: value }
          : item
      ),
    }));
  };

  const handleBookImage = (index, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      setData((prev) => ({
        ...prev,
        books: prev.books.map((b, i) => (i === index ? { ...b, image: result } : b)),
      }));
    };
    reader.readAsDataURL(file);
  };

  const submitContact = () => {
    if (!contact.org || !contact.name || !contact.phone || !contact.email) {
      setContactDone(false);
      alert("기관명, 담당자명, 연락처, 이메일은 필수 입력 항목입니다.");
      return;
    }
    setContactDone(true);
  };

  const navItems = [
    ["about", "소개"],
    ["program", "강의"],
    ["class-action", "현장"],
    ["books", "출간"],
    ["experience", "경력"],
    ["reviews", "후기"],
    ["faq", "FAQ"],
    ["contact", "문의"],
  ];

  const sectionBase = {
    maxWidth: 1180,
    margin: "0 auto",
    padding: "112px 24px",
  };

  const labelStyle = {
    display: "inline-block",
    fontSize: 13,
    letterSpacing: ".12em",
    color: colors.accent,
    fontWeight: 800,
    marginBottom: 20,
  };

  const titleStyle = {
    margin: 0,
    fontSize: "clamp(34px, 5vw, 64px)",
    lineHeight: 1.08,
    letterSpacing: "-.045em",
    color: colors.text,
    whiteSpace: "pre-line",
  };

  const bodyStyle = {
    color: colors.body,
    lineHeight: 1.8,
    fontSize: 18,
    margin: 0,
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.bg,
        color: colors.text,
        fontFamily:
          'Pretendard, "Noto Sans KR", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif',
        paddingBottom: 76,
      }}
    >
      <nav
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          top: 0,
          zIndex: 80,
          background: scrolled ? "rgba(245,241,232,.82)" : "rgba(245,241,232,0)",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? `1px solid ${colors.line}` : "1px solid transparent",
          transition: "all .28s ease",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            minHeight: 72,
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
          }}
        >
          <button
            onClick={() => scrollTo("hero")}
            style={{
              background: "transparent",
              border: 0,
              padding: 0,
              cursor: "pointer",
              color: colors.text,
              fontSize: 17,
              fontWeight: 900,
              letterSpacing: "-.03em",
            }}
          >
            {data.brand.name}
          </button>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            {navItems.map(([id, label]) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  border: 0,
                  background: "transparent",
                  cursor: "pointer",
                  color: colors.body,
                  fontSize: 13,
                  fontWeight: 700,
                  padding: "8px 2px",
                }}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => setAdminOpen(true)}
              style={{
                ...buttonStyle,
                padding: "9px 13px",
                background: colors.dark,
                color: "#fff",
              }}
            >
              관리자
            </button>
          </div>
        </div>
      </nav>

      <section
        id="hero"
        style={{
          minHeight: "92vh",
          display: "flex",
          alignItems: "center",
          paddingTop: 72,
          background:
            "radial-gradient(circle at 88% 15%, rgba(200,103,66,.12), transparent 30%)",
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            width: "100%",
            margin: "0 auto",
            padding: isMobile ? "40px 20px" : "80px 24px 64px",
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1.55fr) minmax(260px, .65fr)",
            gap: isMobile ? 32 : 56,
            alignItems: "end",
          }}
        >
          <div>
            <div style={labelStyle}>{`{ digital & ai educator }`}</div>
            <h1
              style={{
                ...titleStyle,
                fontSize: isMobile ? "clamp(32px, 8vw, 40px)" : "clamp(42px, 4.8vw, 68px)",
                lineHeight: 1.16,
                maxWidth: 930,
              }}
            >
              {data.brand.slogan}
            </h1>
            <p
              style={{
                ...bodyStyle,
                maxWidth: 720,
                marginTop: 30,
                fontSize: "clamp(18px, 2vw, 22px)",
              }}
            >
              {data.brand.philosophy}
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 36, flexWrap: "wrap" }}>
              <button
                onClick={() => scrollTo("program")}
                style={{ ...buttonStyle, background: colors.dark, color: "#fff", padding: "14px 20px" }}
              >
                강의 프로그램 보기
              </button>
              <button
                onClick={() => scrollTo("contact")}
                style={{
                  ...buttonStyle,
                  background: "transparent",
                  color: colors.text,
                  border: `1px solid ${colors.text}`,
                  padding: "14px 20px",
                }}
              >
                강의 문의하기 →
              </button>
            </div>
          </div>

          <div
            style={{
              borderTop: `1px solid ${colors.line}`,
              paddingTop: 18,
              color: colors.body,
              lineHeight: 1.8,
              fontSize: 14,
            }}
          >
            <strong style={{ display: "block", color: colors.text, fontSize: 18, marginBottom: 8 }}>
              {data.brand.name}
            </strong>
            {data.brand.title}
            <div style={{ marginTop: 18 }}>{data.brand.audience}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 18 }}>
              {data.sns.map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: colors.text,
                    textDecoration: "none",
                    background: colors.soft,
                    padding: "6px 12px",
                    borderRadius: 20,
                    fontSize: 12,
                    fontWeight: 700,
                    border: `1px solid ${colors.line}`,
                    transition: "all 0.2s ease",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = colors.paper;
                    e.currentTarget.style.borderColor = colors.accent;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = colors.soft;
                    e.currentTarget.style.borderColor = colors.line;
                  }}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="philosophy" style={{ background: colors.bg }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ philosophy }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 880 }}>
            {data.brand.philosophy}
          </h2>
          <div style={{ marginTop: 48, background: colors.paper, borderRadius: 12, padding: 40, border: `1px solid ${colors.line}` }}>
            <h3 style={{ margin: "0 0 24px", fontSize: 20, fontWeight: 800 }}>핵심 교육 흐름</h3>
            <div style={{ display: "flex", gap: 12, alignItems: "center", justifyContent: "space-between", flexDirection: isMobile ? "column" : "row", flexWrap: "wrap" }}>
              {["이해하기", "따라하기", "직접 해보기", "다시 해보기", "일상에서 활용하기"].map((step, idx) => (
                <React.Fragment key={idx}>
                  <div style={{ background: colors.soft, padding: "16px 24px", borderRadius: 10, textAlign: "center", width: isMobile ? "100%" : "auto", flex: isMobile ? "none" : 1, minWidth: 120, boxSizing: "border-box" }}>
                    <div style={{ fontSize: 12, color: colors.accent, fontWeight: 800, marginBottom: 4 }}>0{idx + 1}</div>
                    <div style={{ fontWeight: 800, color: colors.text }}>{step}</div>
                  </div>
                  {idx < 4 && (
                    <span style={{ color: colors.accent, fontWeight: 900, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center", transform: isMobile ? "rotate(90deg)" : "none", margin: isMobile ? "4px 0" : 0 }}>
                      →
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p style={{ ...bodyStyle, fontSize: 15, marginTop: 24, textAlign: "center", color: colors.body }}>
              <strong>배우는 것에서 끝나는 것이 아니라, 일상에서 스스로 해볼 수 있는 힘을 만드는 교육</strong>을 지향합니다.
            </p>
          </div>
        </div>
      </section>

      <section id="about" style={{ background: colors.paper }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ about }`}</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "minmax(260px,.8fr) minmax(0,1.2fr)",
              gap: isMobile ? 32 : 70,
            }}
          >
            <div>
              <p style={{ margin: 0, color: colors.accent, fontWeight: 800 }}>{data.intro.eyebrow}</p>
            </div>
            <div>
              <h2 style={titleStyle}>{data.intro.title}</h2>
              <p style={{ ...bodyStyle, marginTop: 30, maxWidth: 800 }}>{data.intro.body}</p>
              <div style={{ marginTop: 24, fontSize: 14, fontWeight: 800, color: colors.accent, letterSpacing: ".06em" }}>
                Digital Educator • AI Instructor • Author • Publisher • Content Creator
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: isMobile ? 48 : 72,
              display: "grid",
              gridTemplateColumns: isMobile ? "repeat(2, 1fr)" : "repeat(4, minmax(0,1fr))",
              borderTop: `1px solid ${colors.line}`,
              borderBottom: `1px solid ${colors.line}`,
            }}
          >
            {data.stats.map((item, i) => (
              <div
                key={i}
                style={{
                  padding: isMobile ? "20px 12px" : "30px 20px",
                  borderRight: isMobile ? (i % 2 === 0 ? `1px solid ${colors.line}` : "none") : (i < 3 ? `1px solid ${colors.line}` : "none"),
                  borderBottom: isMobile && i < 2 ? `1px solid ${colors.line}` : "none",
                }}
              >
                <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: "-.04em" }}>{item.value}</div>
                <div style={{ marginTop: 8, color: colors.body, fontSize: 14 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="program" style={{ background: colors.paper }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ program }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 800 }}>스마트폰에서 AI까지, 일상에 필요한 디지털을 배웁니다.</h2>

          <div style={{ display: "grid", gap: 16, marginTop: 48 }}>
            {data.courses.map((course, i) => (
              <article
                key={i}
                style={{
                  border: `1px solid ${colors.line}`,
                  borderRadius: 12,
                  padding: isMobile ? "24px 20px" : "30px",
                  display: "grid",
                  gridTemplateColumns: isMobile ? "1fr" : "130px minmax(0,1fr) 180px",
                  gap: isMobile ? 16 : 30,
                  alignItems: "start",
                  background: colors.paper,
                }}
              >
                <div style={{ color: colors.accent, fontWeight: 900, fontSize: 12, letterSpacing: ".08em" }}>
                  {course.tag}
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: 29, letterSpacing: "-.035em" }}>{course.title}</h3>
                  <p style={{ margin: "10px 0 0", fontSize: 17, fontWeight: 700 }}>{course.summary}</p>
                  <p style={{ ...bodyStyle, fontSize: 15, marginTop: 15 }}>{course.description}</p>
                </div>
                <div style={{ fontSize: 13, color: colors.body, lineHeight: 1.7 }}>
                  <strong style={{ color: colors.text }}>추천 대상</strong>
                  <div>{course.target}</div>
                  <div style={{ marginTop: 12 }}>
                    <strong style={{ color: colors.text }}>난이도</strong>
                    <div>{course.level}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* SPECIAL CLASS */}
          <div style={{ marginTop: 64, borderTop: `1px solid ${colors.line}`, paddingTop: 48 }}>
            <div style={{ ...labelStyle, marginBottom: 12 }}>{`{ special class }`}</div>
            <h3 style={{ margin: "0 0 24px", fontSize: 22, letterSpacing: "-.02em" }}>추가 교육 프로그램</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
              {(data.specialClasses || []).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    background: colors.soft,
                    borderRadius: 10,
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ color: colors.accent, fontWeight: 900 }}>•</span>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ background: colors.dark, color: "#fff" }}>
        <div style={sectionBase}>
          <div style={{ ...labelStyle, color: "#ECA486" }}>{`{ how i teach }`}</div>
          <h2 style={{ ...titleStyle, color: "#fff", maxWidth: 820 }}>
            듣기만 하는 수업보다, 직접 해보는 시간을 만듭니다.
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(4,minmax(0,1fr))",
              gap: isMobile ? 16 : 1,
              background: isMobile ? "transparent" : "rgba(255,255,255,.16)",
              marginTop: 50,
            }}
          >
            {data.teaching.map((item, i) => (
              <div key={i} style={{ background: colors.dark, padding: "30px 22px" }}>
                <div style={{ color: "#ECA486", fontWeight: 900, fontSize: 12 }}>0{i + 1}</div>
                <h3 style={{ margin: "12px 0 10px", fontSize: 22 }}>{item.title}</h3>
                <p style={{ margin: 0, color: "rgba(255,255,255,.7)", lineHeight: 1.7, fontSize: 14 }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 BEFORE & AFTER */}
      <section id="change" style={{ background: colors.bg }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ change }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 760 }}>배움이 일상으로 이어지면 달라지는 것들.</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0,1fr))",
              gap: 18,
              marginTop: 50,
            }}
          >
            <div style={{ background: colors.soft, borderRadius: 12, padding: 30 }}>
              <div style={{ color: colors.body, fontSize: 13, fontWeight: 900, letterSpacing: ".1em" }}>
                BEFORE
              </div>
              {data.before.map((text, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "18px 0",
                    borderBottom: i < data.before.length - 1 ? `1px solid ${colors.line}` : "none",
                    lineHeight: 1.65,
                  }}
                >
                  <span style={{ color: colors.accent, fontWeight: 900 }}>0{i + 1}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <div style={{ background: colors.dark, color: "#fff", borderRadius: 12, padding: 30 }}>
              <div style={{ color: "rgba(255,255,255,.62)", fontSize: 13, fontWeight: 900, letterSpacing: ".1em" }}>
                AFTER
              </div>
              {data.after.map((text, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "18px 0",
                    borderBottom: i < data.after.length - 1 ? "1px solid rgba(255, 255, 255, 0.14)" : "none",
                    lineHeight: 1.65,
                  }}
                >
                  <span style={{ color: "#ECA486", fontWeight: 900 }}>0{i + 1}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07 CLASS IN ACTION */}
      <section id="class-action" style={{ background: colors.bg }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ class in action }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 800, marginBottom: 40 }}>배움이 뜨겁게 교차하는 강의 현장</h2>
          <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill, minmax(320px, 1fr))", gap: isMobile ? 16 : 20 }}>
            {(data.classImages || []).map((item, idx) => (
              <div
                key={idx}
                style={{
                  borderRadius: 12,
                  background: colors.paper,
                  overflow: "hidden",
                  border: `1px solid ${colors.line}`,
                  display: "flex",
                  flexDirection: "column"
                }}
              >
                <div
                  style={{
                    height: 240,
                    background: colors.soft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden"
                  }}
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.label}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <div style={{ color: colors.body, fontSize: 13, padding: 20, textAlign: "center" }}>
                      등록된 현장 사진이 없습니다.<br />관리자 패널에서 업로드해 주세요.
                    </div>
                  )}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: "rgba(38, 54, 74, 0.85)",
                      color: "#fff",
                      padding: "8px 16px",
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="books" style={{ background: colors.bg }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ book & contents }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 760 }}>가르치고 끝내지 않고, 배움을 콘텐츠로 연결합니다.</h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(2,minmax(0,1fr))",
              gap: isMobile ? 16 : 22,
              marginTop: 48,
            }}
          >
            {data.books.map((book, i) => (
              <div key={i} style={{ borderRadius: 12, background: colors.paper, overflow: "hidden", border: `1px solid ${colors.line}` }}>
                <div
                  style={{
                    minHeight: 360,
                    background: colors.soft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                  }}
                >
                  {book.image ? (
                    <img
                      src={book.image}
                      alt={book.title}
                      style={{ width: "100%", height: 360, objectFit: "cover", display: "block" }}
                    />
                  ) : (
                    <div style={{ color: colors.body, fontSize: 14 }}>관리자에서 도서 이미지를 업로드하세요.</div>
                  )}
                </div>
                <div style={{ padding: 24 }}>
                  <h3 style={{ margin: 0, fontSize: 23, letterSpacing: "-.03em" }}>{book.title}</h3>
                  <p style={{ margin: "10px 0 0", color: colors.body, lineHeight: 1.7 }}>{book.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 09 EXPERIENCE */}
      <section id="experience" style={{ background: colors.paper }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ experience }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 800, marginBottom: 40 }}>오정화 강사의 주요 출강 및 경력</h2>
          <div style={{ maxWidth: 800 }}>
            {(data.experiences || []).map((exp, idx) => (
              <div
                key={idx}
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "16px 0",
                  borderBottom: idx < data.experiences.length - 1 ? `1px solid ${colors.line}` : "none",
                  alignItems: "flex-start",
                }}
              >
                <span style={{ color: colors.accent, fontWeight: 900, fontSize: 18 }}>✓</span>
                <span style={{ fontSize: 17, color: colors.text, lineHeight: 1.6 }}>{exp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" style={{ background: colors.paper }}>
        <div style={sectionBase}>
          <div style={labelStyle}>{`{ reviews }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 720 }}>배운 뒤, 스스로 해본 경험이 가장 좋은 후기입니다.</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(3,minmax(0,1fr))",
              gap: isMobile ? 12 : 16,
              marginTop: 48,
            }}
          >
            {data.reviews.map((review, i) => (
              <div
                key={i}
                style={{
                  borderRadius: 12,
                  border: `1px solid ${colors.line}`,
                  padding: 26,
                  minHeight: 230,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  background: colors.paper,
                }}
              >
                <p style={{ margin: 0, fontSize: 18, lineHeight: 1.75, letterSpacing: "-.02em" }}>
                  “{review.quote}”
                </p>
                <div style={{ marginTop: 30, color: colors.body, fontSize: 13, lineHeight: 1.6 }}>
                  <strong style={{ color: colors.text }}>{review.name}</strong>
                  <br />
                  {review.meta}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 FOR PROGRAM MANAGERS */}
      <section id="for-managers" style={{ background: colors.paper }}>
        <div style={{ ...sectionBase, borderTop: `1px solid ${colors.line}` }}>
          <div style={labelStyle}>{`{ for program managers }`}</div>
          <h2 style={{ ...titleStyle, maxWidth: 800 }}>교육 담당자를 위한 섭외 정보 가이드</h2>
          <p style={{ ...bodyStyle, marginTop: 12, marginBottom: 40 }}>
            원활한 출강 의뢰 및 커리큘럼 설정을 위해 다음 필수 사항들을 제공합니다.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(320px, 1fr))",
              gap: isMobile ? 12 : 20,
            }}
          >
            {[
              ["교육 대상", data.managerInfo.target],
              ["교육 난이도", data.managerInfo.level],
              ["권장 교육 시간", data.managerInfo.duration],
              ["권장 인원", data.managerInfo.capacity],
              ["준비물", data.managerInfo.materials],
              ["교육 환경", data.managerInfo.environment],
              ["단회 특강 여부", data.managerInfo.singleSession],
              ["연속 과정 여부", data.managerInfo.multiSession],
              ["기관 맞춤 여부", data.managerInfo.customization],
            ].map(([label, value], idx) => (
              <div
                key={idx}
                style={{
                  background: colors.bg,
                  borderRadius: 12,
                  padding: 24,
                  border: `1px solid ${colors.line}`,
                }}
              >
                <div style={{ fontSize: 13, color: colors.accent, fontWeight: 800, marginBottom: 8, letterSpacing: ".04em" }}>
                  {label}
                </div>
                <div style={{ fontSize: 16, color: colors.text, fontWeight: 700, lineHeight: 1.6 }}>
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" style={{ background: colors.bg }}>
        <div style={{ ...sectionBase, maxWidth: 900 }}>
          <div style={labelStyle}>{`{ faq }`}</div>
          <h2 style={titleStyle}>자주 묻는 질문</h2>

          <div style={{ marginTop: 40, borderTop: `1px solid ${colors.line}` }}>
            {data.faq.map((item, i) => {
              const opened = openFaq === i;
              return (
                <div key={i} style={{ borderBottom: `1px solid ${colors.line}` }}>
                  <button
                    onClick={() => setOpenFaq(opened ? null : i)}
                    style={{
                      width: "100%",
                      padding: "22px 0",
                      border: 0,
                      background: "transparent",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 20,
                      textAlign: "left",
                      cursor: "pointer",
                      color: colors.text,
                      fontSize: 17,
                      fontWeight: 800,
                    }}
                  >
                    <span>{item.q}</span>
                    <span style={{ fontSize: 24, color: colors.accent }}>{opened ? "−" : "+"}</span>
                  </button>
                  <div
                    style={{
                      maxHeight: opened ? 260 : 0,
                      overflow: "hidden",
                      transition: "max-height .28s ease",
                    }}
                  >
                    <p style={{ ...bodyStyle, fontSize: 15, padding: "0 34px 22px 0" }}>{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" style={{ background: colors.dark, color: "#fff" }}>
        <div style={sectionBase}>
          <div style={{ ...labelStyle, color: "#ECA486" }}>{`{ contact }`}</div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "minmax(0,.85fr) minmax(0,1.15fr)",
              gap: isMobile ? 32 : 70,
            }}
          >
            <div>
              <h2 style={{ ...titleStyle, color: "#fff" }}>{data.contact.title}</h2>
              <p style={{ marginTop: 24, color: "rgba(255,255,255,.72)", lineHeight: 1.8, fontSize: 17 }}>
                {data.contact.text}
              </p>
              <div style={{ marginTop: 30, color: "rgba(255,255,255,.62)", lineHeight: 1.8, fontSize: 14 }}>
                이메일: <a href={`mailto:${data.brand.email}`} style={{ color: "rgba(255,255,255,.72)", textDecoration: "underline" }}>{data.brand.email}</a>
                <br />
                전화: <a href={`tel:${data.brand.phone}`} style={{ color: "rgba(255,255,255,.72)", textDecoration: "underline" }}>{data.brand.phone}</a>
              </div>
            </div>

            <div
              style={{
                background: colors.paper,
                color: colors.text,
                borderRadius: 12,
                padding: 26,
              }}
            >
              {contactDone ? (
                <div style={{ minHeight: 330, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <div style={{ fontSize: 42, marginBottom: 16, color: colors.accent }}>✓</div>
                  <h3 style={{ margin: 0, fontSize: 24, marginBottom: 8 }}>문의가 접수되었습니다.</h3>
                  <p style={{ color: colors.body, lineHeight: 1.7, fontSize: 15, marginBottom: 24 }}>
                    확인 후 연락드리겠습니다.
                    <br />
                    <span style={{ fontSize: 13, color: colors.accent, fontWeight: 700 }}>
                      * [알림] 현재 개발 단계입니다. 실제 운영 시 이메일 또는 서버 전송 로직을 연동해야 접수 내용을 확인하실 수 있습니다.
                    </span>
                  </p>
                  <button
                    onClick={() => {
                      setContactDone(false);
                      setContact({
                        org: "",
                        name: "",
                        phone: "",
                        email: "",
                        course: "",
                        targetAge: "",
                        expectedCount: "",
                        schedule: "",
                        location: "",
                        message: "",
                      });
                    }}
                    style={{ ...buttonStyle, background: colors.dark, color: "#fff", alignSelf: "flex-start" }}
                  >
                    새 문의 작성
                  </button>
                </div>
              ) : (
                <div style={{ display: "grid", gap: 12 }}>
                  {[
                    ["org", "기관명 *"],
                    ["name", "담당자명 *"],
                    ["phone", "연락처 *"],
                    ["email", "이메일 *"],
                    ["course", "희망 프로그램 / 과정"],
                    ["targetAge", "대상 연령 (예: 50~70대 시니어)"],
                    ["expectedCount", "예상 인원 (예: 15명)"],
                    ["schedule", "희망 일정 (예: 10월 매주 목요일)"],
                    ["location", "교육 장소 (예: oo도서관 세미나실)"],
                  ].map(([key, placeholder]) => (
                    <input
                      key={key}
                      value={contact[key]}
                      onChange={(e) => setContact({ ...contact, [key]: e.target.value })}
                      placeholder={placeholder}
                      style={inputStyle}
                    />
                  ))}
                  <textarea
                    value={contact.message}
                    onChange={(e) => setContact({ ...contact, message: e.target.value })}
                    placeholder="상세 문의사항 (기타 요청사항 등)"
                    rows={5}
                    style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
                  />
                  <button
                    onClick={submitContact}
                    style={{ ...buttonStyle, background: colors.accent, color: "#fff", padding: "14px 18px" }}
                  >
                    강의 문의 보내기 →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer style={{ background: "#1C2938", color: "rgba(255,255,255,.72)" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            padding: "32px 24px 110px",
            display: "flex",
            justifyContent: "space-between",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div>
            <strong style={{ color: "#fff" }}>{data.brand.name}</strong> · {data.brand.title}
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {data.sns.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  background: "rgba(255,255,255,.08)",
                  padding: "8px 16px",
                  borderRadius: 24,
                  fontSize: 13,
                  fontWeight: 700,
                  border: "1px solid rgba(255,255,255,.16)",
                  transition: "all 0.2s ease",
                  display: "inline-flex",
                  alignItems: "center",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,.16)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,.32)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,.08)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,.16)";
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <div
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 70,
          background: "rgba(255,253,248,.94)",
          backdropFilter: "blur(16px)",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            minHeight: 68,
            padding: "0 18px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          {!isMobile && (
            <div style={{ fontWeight: 900, fontSize: 14 }}>
              {data.brand.name} <span style={{ color: colors.body, fontWeight: 600 }}>· {data.brand.title}</span>
            </div>
          )}
          <div style={{ display: "flex", gap: 8, width: isMobile ? "100%" : "auto" }}>
            <button
              onClick={() => scrollTo("program")}
              style={{ ...buttonStyle, background: colors.soft, color: colors.text, flex: isMobile ? 1 : "none", textAlign: "center" }}
            >
              프로그램 보기
            </button>
            <button
              onClick={() => scrollTo("contact")}
              style={{ ...buttonStyle, background: colors.dark, color: "#fff", flex: isMobile ? 1 : "none", textAlign: "center" }}
            >
              강의 문의
            </button>
          </div>
        </div>
      </div>

      {adminOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 120,
            background: "rgba(20,24,28,.72)",
            display: "flex",
            justifyContent: "flex-end",
          }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setAdminOpen(false);
          }}
        >
          <aside
            style={{
              width: "min(760px, 100vw)",
              height: "100%",
              background: colors.bg,
              overflowY: "auto",
              boxShadow: "-20px 0 60px rgba(0,0,0,.18)",
            }}
          >
            <div
              style={{
                position: "sticky",
                top: 0,
                zIndex: 2,
                background: "rgba(245,241,232,.94)",
                backdropFilter: "blur(14px)",
                borderBottom: `1px solid ${colors.line}`,
                padding: "18px 22px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <strong>관리자 패널</strong>
                {!storageReady && (
                  <div style={{ color: "#A13C2A", fontSize: 12, marginTop: 4 }}>
                    현재 환경에서 window.storage가 감지되지 않았습니다.
                  </div>
                )}
              </div>
              <button
                onClick={() => setAdminOpen(false)}
                style={{ ...buttonStyle, background: colors.soft, color: colors.text }}
              >
                닫기
              </button>
            </div>

            {!adminAuthed ? (
              <div style={{ padding: 28 }}>
                <div style={{ ...labelStyle, marginBottom: 12 }}>{`{ admin login }`}</div>
                <h2 style={{ margin: 0, fontSize: 32 }}>관리자 비밀번호</h2>
                <p style={{ color: colors.body, lineHeight: 1.7 }}>
                  샘플 비밀번호는 <strong>{data.adminPassword || ADMIN_PASSWORD}</strong>입니다. 관리자 로그인 후 설정에서 변경하실 수 있습니다.
                </p>
                <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        if (password === (data.adminPassword || ADMIN_PASSWORD)) setAdminAuthed(true);
                        else setAdminMessage("비밀번호가 올바르지 않습니다.");
                      }
                    }}
                    placeholder="비밀번호"
                    style={inputStyle}
                  />
                  <button
                    onClick={() => {
                      if (password === (data.adminPassword || ADMIN_PASSWORD)) {
                        setAdminAuthed(true);
                        setAdminMessage("");
                      } else {
                        setAdminMessage("비밀번호가 올바르지 않습니다.");
                      }
                    }}
                    style={{ ...buttonStyle, background: colors.dark, color: "#fff", minWidth: 90 }}
                  >
                    로그인
                  </button>
                </div>
                {adminMessage && <p style={{ color: colors.accent }}>{adminMessage}</p>}
              </div>
            ) : (
              <AdminEditor
                data={data}
                setData={setData}
                updatePath={updatePath}
                updateArrayItem={updateArrayItem}
                handleBookImage={handleBookImage}
                saveData={saveData}
                resetData={resetData}
                adminMessage={adminMessage}
              />
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

function AdminEditor({
  data,
  setData,
  updatePath,
  updateArrayItem,
  handleBookImage,
  saveData,
  resetData,
  adminMessage,
}) {
  const groupStyle = {
    padding: 22,
    borderBottom: `1px solid ${colors.line}`,
  };

  const miniLabel = {
    display: "block",
    marginBottom: 7,
    color: colors.body,
    fontSize: 12,
    fontWeight: 800,
  };

  const field = (label, value, onChange, multiline = false) => (
    <div style={{ marginBottom: 12 }}>
      <label style={miniLabel}>{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          style={{ ...inputStyle, resize: "vertical", fontFamily: "inherit" }}
        />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} style={inputStyle} />
      )}
    </div>
  );

  const addCourse = () =>
    setData((p) => ({
      ...p,
      courses: [...p.courses, { tag: "NEW", title: "새 과정", summary: "", description: "", target: "", level: "" }],
    }));

  const addReview = () =>
    setData((p) => ({
      ...p,
      reviews: [...p.reviews, { quote: "", name: "", meta: "" }],
    }));

  const addFaq = () =>
    setData((p) => ({
      ...p,
      faq: [...p.faq, { q: "", a: "" }],
    }));

  const addBook = () =>
    setData((p) => ({
      ...p,
      books: [...p.books, { title: "새 도서", subtitle: "", image: "" }],
    }));

  const handleClassImage = (index, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      setData((prev) => ({
        ...prev,
        classImages: prev.classImages.map((img, i) => (i === index ? { ...img, image: result } : img)),
      }));
    };
    reader.readAsDataURL(file);
  };

  const addExperience = () => {
    setData((prev) => ({
      ...prev,
      experiences: [...prev.experiences, "새로운 출강 및 경력 사항"],
    }));
  };

  return (
    <div>
      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>보안 설정</h3>
        {field("관리자 비밀번호", data.adminPassword || "brand2026", (v) => updatePath(["adminPassword"], v))}
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>브랜드 기본 정보</h3>
        {field("이름", data.brand.name, (v) => updatePath(["brand", "name"], v))}
        {field("직함", data.brand.title, (v) => updatePath(["brand", "title"], v))}
        {field("슬로건", data.brand.slogan, (v) => updatePath(["brand", "slogan"], v), true)}
        {field("브랜드 철학", data.brand.philosophy, (v) => updatePath(["brand", "philosophy"], v), true)}
        {field("타깃 수강생", data.brand.audience, (v) => updatePath(["brand", "audience"], v), true)}
        {field("디자인 방향", data.brand.designDirection, (v) => updatePath(["brand", "designDirection"], v), true)}
        {field("이메일", data.brand.email, (v) => updatePath(["brand", "email"], v))}
        {field("전화", data.brand.phone, (v) => updatePath(["brand", "phone"], v))}
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>자기소개</h3>
        {field("작은 제목", data.intro.eyebrow, (v) => updatePath(["intro", "eyebrow"], v))}
        {field("소개 제목", data.intro.title, (v) => updatePath(["intro", "title"], v), true)}
        {field("소개 본문", data.intro.body, (v) => updatePath(["intro", "body"], v), true)}
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>핵심 수치 4개</h3>
        {data.stats.map((item, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 8, marginBottom: 8 }}>
            <input
              value={item.value}
              onChange={(e) => updateArrayItem("stats", i, "value", e.target.value)}
              style={inputStyle}
            />
            <input
              value={item.label}
              onChange={(e) => updateArrayItem("stats", i, "label", e.target.value)}
              style={inputStyle}
            />
          </div>
        ))}
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>Before / After</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <div style={miniLabel}>BEFORE</div>
            {data.before.map((text, i) => (
              <textarea
                key={i}
                value={text}
                onChange={(e) => updateArrayItem("before", i, null, e.target.value)}
                rows={3}
                style={{ ...inputStyle, marginBottom: 8, resize: "vertical", fontFamily: "inherit" }}
              />
            ))}
          </div>
          <div>
            <div style={miniLabel}>AFTER</div>
            {data.after.map((text, i) => (
              <textarea
                key={i}
                value={text}
                onChange={(e) => updateArrayItem("after", i, null, e.target.value)}
                rows={3}
                style={{ ...inputStyle, marginBottom: 8, resize: "vertical", fontFamily: "inherit" }}
              />
            ))}
          </div>
        </div>
      </div>

      <div style={groupStyle}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <h3 style={{ margin: 0 }}>강의 과정</h3>
          <button onClick={addCourse} style={{ ...buttonStyle, background: colors.soft }}>+ 과정 추가</button>
        </div>
        {data.courses.map((course, i) => (
          <div key={i} style={{ marginTop: 16, padding: 16, background: colors.paper, borderRadius: 12, border: `1px solid ${colors.line}` }}>
            {field("영문 태그", course.tag, (v) => updateArrayItem("courses", i, "tag", v))}
            {field("과정명", course.title, (v) => updateArrayItem("courses", i, "title", v))}
            {field("한 줄 설명", course.summary, (v) => updateArrayItem("courses", i, "summary", v))}
            {field("상세 설명", course.description, (v) => updateArrayItem("courses", i, "description", v), true)}
            {field("추천 대상", course.target, (v) => updateArrayItem("courses", i, "target", v))}
            {field("난이도", course.level, (v) => updateArrayItem("courses", i, "level", v))}
            <button
              onClick={() => setData((p) => ({ ...p, courses: p.courses.filter((_, idx) => idx !== i) }))}
              style={{ ...buttonStyle, background: "#F2E3DE", color: "#8A3A28" }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      {/* 추가 교육 프로그램 (Special Class) */}
      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>추가 교육 프로그램 (Special Class)</h3>
        {(data.specialClasses || []).map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <input
              value={item}
              onChange={(e) => setData((p) => ({
                ...p,
                specialClasses: p.specialClasses.map((s, idx) => idx === i ? e.target.value : s)
              }))}
              style={inputStyle}
            />
            <button
              onClick={() => setData((p) => ({ ...p, specialClasses: p.specialClasses.filter((_, idx) => idx !== i) }))}
              style={{ ...buttonStyle, background: "#F2E3DE", color: "#8A3A28" }}
            >
              삭제
            </button>
          </div>
        ))}
        <button
          onClick={() => setData((p) => ({ ...p, specialClasses: [...p.specialClasses, "새 교육 과목"] }))}
          style={{ ...buttonStyle, background: colors.soft, marginTop: 8 }}
        >
          + 과목 추가
        </button>
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>교육 방식</h3>
        {data.teaching.map((item, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 8, marginBottom: 8 }}>
            <input
              value={item.title}
              onChange={(e) => updateArrayItem("teaching", i, "title", e.target.value)}
              style={inputStyle}
            />
            <input
              value={item.text}
              onChange={(e) => updateArrayItem("teaching", i, "text", e.target.value)}
              style={inputStyle}
            />
          </div>
        ))}
      </div>

      {/* 강의 현장 사진 */}
      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>강의 현장 사진</h3>
        {(data.classImages || []).map((item, i) => (
          <div key={i} style={{ marginBottom: 16, padding: 12, background: colors.paper, borderRadius: 8, border: `1px solid ${colors.line}` }}>
            <div style={miniLabel}>{item.label}</div>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleClassImage(i, e.target.files && e.target.files[0])}
              style={{ ...inputStyle, padding: 8, marginBottom: 8 }}
            />
            {item.image && (
              <img src={item.image} alt={item.label} style={{ width: 150, height: 100, objectFit: "cover", borderRadius: 8 }} />
            )}
          </div>
        ))}
      </div>

      <div style={groupStyle}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <h3 style={{ margin: 0 }}>출간 도서</h3>
          <button onClick={addBook} style={{ ...buttonStyle, background: colors.soft }}>+ 도서 추가</button>
        </div>
        {data.books.map((book, i) => (
          <div key={i} style={{ marginTop: 16, padding: 16, background: colors.paper, borderRadius: 12, border: `1px solid ${colors.line}` }}>
            {field("도서명", book.title, (v) => updateArrayItem("books", i, "title", v))}
            {field("설명", book.subtitle, (v) => updateArrayItem("books", i, "subtitle", v), true)}
            <div style={{ marginBottom: 12 }}>
              <label style={miniLabel}>표지 이미지 업로드 (base64 저장)</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleBookImage(i, e.target.files && e.target.files[0])}
                style={{ ...inputStyle, padding: 8 }}
              />
              {book.image && (
                <img
                  src={book.image}
                  alt=""
                  style={{ width: 100, height: 130, objectFit: "cover", borderRadius: 8, marginTop: 10 }}
                />
              )}
            </div>
            <button
              onClick={() => setData((p) => ({ ...p, books: p.books.filter((_, idx) => idx !== i) }))}
              style={{ ...buttonStyle, background: "#F2E3DE", color: "#8A3A28" }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      {/* 주요 경력 사항 */}
      <div style={groupStyle}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
          <h3 style={{ margin: 0 }}>주요 경력 사항</h3>
          <button onClick={addExperience} style={{ ...buttonStyle, background: colors.soft }}>+ 경력 추가</button>
        </div>
        {(data.experiences || []).map((exp, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            <input
              value={exp}
              onChange={(e) => setData((p) => ({
                ...p,
                experiences: p.experiences.map((item, idx) => idx === i ? e.target.value : item)
              }))}
              style={inputStyle}
            />
            <button
              onClick={() => setData((p) => ({ ...p, experiences: p.experiences.filter((_, idx) => idx !== i) }))}
              style={{ ...buttonStyle, background: "#F2E3DE", color: "#8A3A28" }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      <div style={groupStyle}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <h3 style={{ margin: 0 }}>수강 후기</h3>
          <button onClick={addReview} style={{ ...buttonStyle, background: colors.soft }}>+ 후기 추가</button>
        </div>
        {data.reviews.map((review, i) => (
          <div key={i} style={{ marginTop: 16, padding: 16, background: colors.paper, borderRadius: 12 }}>
            {field("후기", review.quote, (v) => updateArrayItem("reviews", i, "quote", v), true)}
            {field("작성자", review.name, (v) => updateArrayItem("reviews", i, "name", v))}
            {field("과정/설명", review.meta, (v) => updateArrayItem("reviews", i, "meta", v))}
            <button
              onClick={() => setData((p) => ({ ...p, reviews: p.reviews.filter((_, idx) => idx !== i) }))}
              style={{ ...buttonStyle, background: "#F2E3DE", color: "#8A3A28" }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      {/* 기관 담당자용 정보 */}
      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>기관 담당자용 섭외 가이드</h3>
        {field("교육 대상", data.managerInfo.target, (v) => updatePath(["managerInfo", "target"], v))}
        {field("교육 난이도", data.managerInfo.level, (v) => updatePath(["managerInfo", "level"], v))}
        {field("권장 교육 시간", data.managerInfo.duration, (v) => updatePath(["managerInfo", "duration"], v))}
        {field("권장 인원", data.managerInfo.capacity, (v) => updatePath(["managerInfo", "capacity"], v))}
        {field("준비물", data.managerInfo.materials, (v) => updatePath(["managerInfo", "materials"], v))}
        {field("교육 환경", data.managerInfo.environment, (v) => updatePath(["managerInfo", "environment"], v))}
        {field("단회 특강 여부", data.managerInfo.singleSession, (v) => updatePath(["managerInfo", "singleSession"], v))}
        {field("연속 과정 여부", data.managerInfo.multiSession, (v) => updatePath(["managerInfo", "multiSession"], v))}
        {field("기관 맞춤 여부", data.managerInfo.customization, (v) => updatePath(["managerInfo", "customization"], v))}
      </div>

      <div style={groupStyle}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <h3 style={{ margin: 0 }}>FAQ</h3>
          <button onClick={addFaq} style={{ ...buttonStyle, background: colors.soft }}>+ FAQ 추가</button>
        </div>
        {data.faq.map((item, i) => (
          <div key={i} style={{ marginTop: 16, padding: 16, background: colors.paper, borderRadius: 12 }}>
            {field("질문", item.q, (v) => updateArrayItem("faq", i, "q", v))}
            {field("답변", item.a, (v) => updateArrayItem("faq", i, "a", v), true)}
            <button
              onClick={() => setData((p) => ({ ...p, faq: p.faq.filter((_, idx) => idx !== i) }))}
              style={{ ...buttonStyle, background: "#F2E3DE", color: "#8A3A28" }}
            >
              삭제
            </button>
          </div>
        ))}
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>SNS 링크</h3>
        {data.sns.map((item, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "150px 1fr", gap: 8, marginBottom: 8 }}>
            <input
              value={item.label}
              onChange={(e) => updateArrayItem("sns", i, "label", e.target.value)}
              style={inputStyle}
            />
            <input
              value={item.url}
              onChange={(e) => updateArrayItem("sns", i, "url", e.target.value)}
              style={inputStyle}
            />
          </div>
        ))}
      </div>

      <div style={groupStyle}>
        <h3 style={{ marginTop: 0 }}>문의 섹션</h3>
        {field("제목", data.contact.title, (v) => updatePath(["contact", "title"], v), true)}
        {field("설명", data.contact.text, (v) => updatePath(["contact", "text"], v), true)}
      </div>

      <div
        style={{
          position: "sticky",
          bottom: 0,
          padding: 16,
          background: "rgba(245,241,232,.96)",
          backdropFilter: "blur(12px)",
          borderTop: `1px solid ${colors.line}`,
          display: "flex",
          gap: 8,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <button onClick={saveData} style={{ ...buttonStyle, background: colors.dark, color: "#fff" }}>
          변경사항 저장
        </button>
        <button onClick={resetData} style={{ ...buttonStyle, background: colors.soft, color: colors.text }}>
          샘플로 초기화
        </button>
        {adminMessage && <span style={{ color: colors.accent, fontSize: 13, fontWeight: 800 }}>{adminMessage}</span>}
      </div>
    </div>
  );
}

export default App;
