import type { BearData } from "~/types";

const bear: BearData[] = [
  {
    id: "profile",
    title: "Profile",
    icon: "i-fa-solid:user-circle",
    md: [
      {
        id: "about-me",
        title: "About Me",
        file: "markdown/about-me.md?v=20261214",
        icon: "i-fa-solid:user",
        excerpt: "Rust와 React Native로 서비스를 만들고 운영하는 풀스택 개발자입니다..."
      },
      {
        id: "skills",
        title: "Skills & Style",
        file: "markdown/skills.md?v=20260918",
        icon: "i-fa-solid:code",
        excerpt: "다양한 기술 스택을 활용한 실전 프로젝트 경험..."
      }
    ]
  },
  {
    id: "project",
    title: "Projects",
    icon: "i-octicon:repo",
    md: [
      {
        id: "gonghunt",
        title: "공모전헌터",
        file: "markdown/gonghunt.md?v=20261214",
        icon: "i-fa-solid:trophy",
        excerpt:
          "개발자 공모전을 한곳에 모으고 조건이 맞는 팀을 이어 주는 AI 기반 팀 매칭 플랫폼...",
        link: "https://gonghunt.com"
      },
      {
        id: "namo",
        title: "Namo",
        file: "markdown/namo.md?v=20260918",
        icon: "i-fa-solid:seedling",
        excerpt:
          "원격 식물 재배·배송 서비스. ESP32-S3 펌웨어를 Rust로 작성해 센서와 급수 펌프 제어...",
        link: "https://github.com/namo-labs/namo-firmware"
      },
      {
        id: "weave",
        title: "Weave",
        file: "markdown/weave.md?v=20260810-2",
        icon: "i-fa-solid:chart-line",
        excerpt:
          "한국·미국·일본 주식과 가상자산을 관리하는 macOS 메뉴바 포트폴리오 앱...",
        link: "https://github.com/kang1027/Weave"
      },
      {
        id: "staytab",
        title: "StayTab",
        file: "markdown/staytab.md?v=20260917",
        icon: "i-fa-solid:thumbtack",
        excerpt:
          "매일 쓰는 앱을 종료해도 Command-Tab의 같은 자리에 고정하는 macOS 앱 전환기...",
        link: "https://github.com/kang1027/StayTab"
      },
      {
        id: "homeserver",
        title: "홈서버 인프라",
        file: "markdown/homeserver.md?v=20260918",
        icon: "i-fa-solid:server",
        excerpt: "WSL2 + Docker에서 M4 Mac mini k3s로 옮긴 온프레미스 홈서버..."
      },
      {
        id: "omninews",
        title: "OmniNews",
        file: "markdown/omninews.md?v=20260918",
        icon: "i-fa-solid:newspaper",
        excerpt: "Rust 백엔드와 React Native 프론트엔드를 사용한 뉴스 애그리게이터...",
        link: "https://github.com/Omni-News"
      },
      {
        id: "classicmap",
        title: "ClassicMap",
        file: "markdown/classicmap.md?v=20260918",
        icon: "i-fa-solid:music",
        excerpt:
          "클래식 음악 입문자를 위한 로드맵 서비스. Apple Music, Spotify API 연동...",
        link: "https://github.com/ClassicMap"
      },
      {
        id: "wisefee",
        title: "WISEFEE",
        file: "markdown/wisefee.md",
        icon: "i-fa-solid:recycle",
        excerpt: "친환경 텀블러 공유 서비스. 대학 연합 동아리 프로젝트...",
        link: "https://github.com/WISEFEE/SKLookie_SMU_Wisefee_Server"
      },
      {
        id: "tokenest",
        title: "TokeNest",
        file: "markdown/tokenest.md",
        icon: "i-fa-solid:coins",
        excerpt: "블록체인 기반 원재료 가격 관리 시스템. Klaytn과 Solidity 활용...",
        link: "https://github.com/TokeNest"
      }
    ]
  },
  {
    id: "experience",
    title: "Experience",
    icon: "i-fa-solid:briefcase",
    md: [
      {
        id: "exp-opark",
        title: "(주)오파크",
        file: "markdown/exp-opark.md?v=20260918",
        icon: "i-fa-solid:rocket",
        excerpt:
          "2026.01~2026.08. 풀스택. TOONT-M 플랫폼 개발과 TOONT 쇼핑몰 리뉴얼 담당..."
      },
      {
        id: "exp-freelance",
        title: "개인사업자 · 프리랜서",
        file: "markdown/exp-freelance.md?v=20261214",
        icon: "i-fa-solid:laptop-code",
        excerpt: "2025.07~. 개인사업자로 외주 개발과 자체 제품 개발 병행..."
      },
      {
        id: "exp-army",
        title: "M/W 운용병",
        file: "markdown/exp-army.md",
        icon: "i-fa-solid:satellite-dish",
        excerpt: "2024~2025. 국가지휘통신사령부 53대대 마이크로웨이브 통신 운용..."
      },
      {
        id: "exp-jusung",
        title: "주성엔지니어링",
        file: "markdown/exp-jusung.md?v=20261214",
        icon: "i-fa-solid:industry",
        excerpt: "2021.10~2022.05. R&D센터 정보기술팀 ERP/PLM 관리자 및 자동화 개발..."
      }
    ]
  }
];

export default bear;
