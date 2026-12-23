/**
 * 설치사례 갤러리 — 제목은 `title`, 분류는 `categoryId`, 지역 묶음은 `regionKey`만 맞추면 됩니다.
 * (이미지 파일: public/images/installations/install-01.jpg …)
 *
 * 헬스, PT 등: 표기를 「시, 도 + 구(또는 시/군) + 센터명」 정도로 맞춥니다. 동, 읍 이름은 길어지지 않게 넣지 않습니다.
 */

/** 최신 도입 센터 — 갤러리 최상단 `NEW 센터` (전체·해당 카테고리 탭) */
export const INSTALLATION_NEW_IDS = ['51', '50', '49', '47', '46', '45', '44', '48', '52'] as const

/** 최근 행사·전시 — 갤러리 상단 `최근 행사` (전체·행사·전시 탭) */
export const INSTALLATION_NEW_EVENT_IDS = ['25', '26'] as const

/** 최근 행사 섹션에는 두지만 NEW 뱃지는 표시하지 않음 */
export const INSTALLATION_EVENT_IDS_WITHOUT_NEW_BADGE = ['26'] as const

/** 갤러리 맨 위 고정 노출 순서 (올라잇짐 → 프렌드짐 → 진천 국가대표 선수촌) — `전체` 탭에서만 사용 */
export const INSTALLATION_FEATURED_IDS = ['18', '10', '19'] as const

/** 지역 섹션 정렬 순서 (목록에 없는 키는 맨 뒤, 한글 가나다 순 보조) */
export const INSTALLATION_REGION_SECTION_ORDER = [
  '서울',
  '경기',
  '인천',
  '강원',
  '충북',
  '충남',
  '대전',
  '세종',
  '대구',
  '부산',
  '울산',
  '광주',
  '전북',
  '전남',
  '경북',
  '경남',
  '제주',
  '행사',
  '기타',
] as const

export function installationRegionSortIndex(key: string): number {
  const i = (INSTALLATION_REGION_SECTION_ORDER as readonly string[]).indexOf(key)
  return i === -1 ? 1000 : i
}

export const INSTALLATION_CATEGORY_IDS = [
  'all',
  'public',
  'pro',
  'health',
  'pt',
  'crossfit',
  'event',
] as const

export type InstallationCategoryId = (typeof INSTALLATION_CATEGORY_IDS)[number]

/** 필터 칩에 표시되는 라벨 (전체 제외) */
export const INSTALLATION_CATEGORIES: { id: Exclude<InstallationCategoryId, 'all'>; label: string }[] = [
  { id: 'public', label: '공공기관 헬스장' },
  { id: 'pro', label: '프로 / 구단' },
  { id: 'health', label: '헬스 / 피트니스' },
  { id: 'pt', label: 'PT, 필라테스' },
  { id: 'crossfit', label: '크로스핏' },
  { id: 'event', label: '행사 전시' },
]

export type InstallationPhoto = {
  id: string
  src: string
  title: string
  alt: string
  categoryId: Exclude<InstallationCategoryId, 'all'>
  /** 지역별 섹션 제목(서울, 경기, …) — 같은 값끼리 한 블록으로 묶음 */
  regionKey: string
  /** 행사 등 여러 장 — 있으면 라이트박스에서 앨범으로 탐색 */
  gallery?: string[]
  /** 카드 썸네일 crop 기준 (예: 얼굴이 잘리면 `50% 25%`) */
  thumbnailObjectPosition?: string
}

const SPOEX_GALLERY_NUMS = [31, 1, 3, 4, 5, 18, 23, 27, 30, 33, 40, 47, 52, 56, 57] as const
const MYPROTEIN_GALLERY_NUMS = [5, 1, 2, 3, 4, 6, 7, 8, 9, 10] as const

function eventImagePath(event: 'spoex' | 'myprotein', num: number): string {
  return `/images/installations/events/${event}/${event}-${num}.jpg`
}

export const INSTALLATION_GALLERY: InstallationPhoto[] = [
  {
    id: '51',
    src: '/images/installations/install-113.jpg',
    title: '성남 분당구 익스홀릭 가넷 수내점',
    alt: '세짐 설치 사례 — 성남 분당구 익스홀릭 가넷 수내점',
    categoryId: 'health',
    regionKey: '경기',
    gallery: [
      '/images/installations/install-113.jpg',
      '/images/installations/install-114.jpg',
      '/images/installations/install-115.jpg',
      '/images/installations/install-116.jpg',
    ],
  },
  {
    id: '50',
    src: '/images/installations/install-108.jpg',
    title: '서울 강서구 JD테니스',
    alt: '세짐 설치 사례 — 서울 강서구 JD테니스',
    categoryId: 'health',
    regionKey: '서울',
    gallery: [
      '/images/installations/install-108.jpg',
      '/images/installations/install-109.jpg',
      '/images/installations/install-110.jpg',
      '/images/installations/install-111.jpg',
      '/images/installations/install-112.jpg',
    ],
    thumbnailObjectPosition: '50% 40%',
  },
  {
    id: '49',
    src: '/images/installations/install-102.jpg',
    title: '경기 과천시 메이크핏',
    alt: '세짐 설치 사례 — 경기 과천시 메이크핏',
    categoryId: 'pt',
    regionKey: '경기',
    gallery: [
      '/images/installations/install-102.jpg',
      '/images/installations/install-103.jpg',
      '/images/installations/install-104.jpg',
      '/images/installations/install-105.jpg',
      '/images/installations/install-106.jpg',
      '/images/installations/install-107.jpg',
    ],
    thumbnailObjectPosition: '50% 40%',
  },
  {
    id: '47',
    src: '/images/installations/install-93.jpg',
    title: '광주 동구 피트니스N 조선대 2호점',
    alt: '세짐 설치 사례 — 광주 동구 피트니스N 조선대 2호점',
    categoryId: 'health',
    regionKey: '광주',
    gallery: [
      '/images/installations/install-93.jpg',
      '/images/installations/install-94.jpg',
      '/images/installations/install-95.jpg',
      '/images/installations/install-96.jpg',
      '/images/installations/install-97.jpg',
    ],
    thumbnailObjectPosition: '50% 40%',
  },
  {
    id: '46',
    src: '/images/installations/install-88.jpg',
    title: '인천 부평구 짐슈타인',
    alt: '세짐 설치 사례 — 인천 부평구 짐슈타인',
    categoryId: 'health',
    regionKey: '인천',
    gallery: [
      '/images/installations/install-88.jpg',
      '/images/installations/install-89.jpg',
      '/images/installations/install-90.jpg',
      '/images/installations/install-91.jpg',
      '/images/installations/install-92.jpg',
    ],
    thumbnailObjectPosition: '50% 40%',
  },
  {
    id: '45',
    src: '/images/installations/install-83.jpg',
    title: '경북 안동 AA GYM',
    alt: '세짐 설치 사례 — 경북 안동 AA GYM',
    categoryId: 'health',
    regionKey: '경북',
    gallery: [
      '/images/installations/install-83.jpg',
      '/images/installations/install-84.jpg',
      '/images/installations/install-85.jpg',
      '/images/installations/install-86.jpg',
      '/images/installations/install-87.jpg',
    ],
  },
  {
    id: '44',
    src: '/images/installations/install-76.jpg',
    title: '수원 영통구 이루어짐 운동과학센터',
    alt: '세짐 설치 사례 — 수원 영통구 이루어짐 운동과학센터',
    categoryId: 'pt',
    regionKey: '경기',
    gallery: [
      '/images/installations/install-76.jpg',
      '/images/installations/install-77.jpg',
      '/images/installations/install-78.jpg',
      '/images/installations/install-79.jpg',
      '/images/installations/install-80.jpg',
      '/images/installations/install-81.jpg',
      '/images/installations/install-82.jpg',
    ],
    thumbnailObjectPosition: '50% 45%',
  },
  {
    id: '48',
    src: '/images/installations/install-98.jpg',
    title: '서울 강북구 유포리아 PT&필라테스',
    alt: '세짐 설치 사례 — 서울 강북구 유포리아 PT&필라테스',
    categoryId: 'pt',
    regionKey: '서울',
    gallery: [
      '/images/installations/install-98.jpg',
      '/images/installations/install-99.jpg',
      '/images/installations/install-100.jpg',
      '/images/installations/install-101.jpg',
    ],
    thumbnailObjectPosition: '50% 45%',
  },
  {
    id: '52',
    src: '/images/installations/install-117.jpg',
    title: '서울 영등포구 에어스포렉스',
    alt: '세짐 설치 사례 — 서울 영등포구 에어스포렉스',
    categoryId: 'public',
    regionKey: '서울',
    gallery: [
      '/images/installations/install-117.jpg',
      '/images/installations/install-118.jpg',
      '/images/installations/install-119.jpg',
      '/images/installations/install-120.jpg',
      '/images/installations/install-121.jpg',
      '/images/installations/install-122.jpg',
    ],
  },
  {
    id: '40',
    src: '/images/installations/install-70.png',
    title: '대전 서구 온앤원 PT헬스',
    alt: '세짐 설치 사례 — 대전 서구 온앤원 PT헬스',
    categoryId: 'pt',
    regionKey: '대전',
    gallery: ['/images/installations/install-70.png', '/images/installations/install-71.png'],
  },
  {
    id: '41',
    src: '/images/installations/install-72.png',
    title: '경기 남양주 살빼남',
    alt: '세짐 설치 사례 — 경기 남양주 살빼남',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '42',
    src: '/images/installations/install-74.jpg',
    title: '천안 서북구 올핏짐',
    alt: '세짐 설치 사례 — 천안 서북구 올핏짐',
    categoryId: 'health',
    regionKey: '충남',
    gallery: ['/images/installations/install-74.jpg', '/images/installations/install-75.jpg'],
  },
  {
    id: '43',
    src: '/images/installations/install-73.jpg',
    title: '서울 중구 세모3시스템',
    alt: '세짐 설치 사례 — 서울 중구 세모3시스템',
    categoryId: 'pt',
    regionKey: '서울',
  },
  {
    id: '37',
    src: '/images/installations/install-56.jpg',
    title: '성남 분당구 헬스보이짐 수내점',
    alt: '세짐 설치 사례 — 성남 분당구 헬스보이짐 수내점',
    categoryId: 'health',
    regionKey: '경기',
    gallery: [
      '/images/installations/install-56.jpg',
      '/images/installations/install-57.jpg',
      '/images/installations/install-58.jpg',
      '/images/installations/install-59.jpg',
    ],
  },
  {
    id: '38',
    src: '/images/installations/install-60.jpg',
    title: '수원 영통구 헬스보이짐 광교점',
    alt: '세짐 설치 사례 — 수원 영통구 헬스보이짐 광교점',
    categoryId: 'health',
    regionKey: '경기',
    gallery: [
      '/images/installations/install-60.jpg',
      '/images/installations/install-61.jpg',
      '/images/installations/install-62.jpg',
      '/images/installations/install-63.jpg',
    ],
  },
  {
    id: '39',
    src: '/images/installations/install-64.jpg',
    title: '서울 관악구 데일리휘트니스 난곡점',
    alt: '세짐 설치 사례 — 서울 관악구 데일리휘트니스 난곡점',
    categoryId: 'health',
    regionKey: '서울',
    gallery: [
      '/images/installations/install-64.jpg',
      '/images/installations/install-65.jpg',
      '/images/installations/install-66.jpg',
      '/images/installations/install-67.jpg',
      '/images/installations/install-68.jpg',
      '/images/installations/install-69.jpg',
    ],
  },
  {
    id: '34',
    src: '/images/installations/install-49.jpg',
    title: '수원 영통구 헬스보이짐 판타지움',
    alt: '세짐 설치 사례 — 수원 영통구 헬스보이짐 판타지움',
    categoryId: 'health',
    regionKey: '경기',
    gallery: [
      '/images/installations/install-49.jpg',
      '/images/installations/install-50.jpg',
      '/images/installations/install-51.jpg',
    ],
  },
  {
    id: '35',
    src: '/images/installations/install-52.jpg',
    title: '경기 고양 일산 엘필라테스',
    alt: '세짐 설치 사례 — 경기 고양 일산 엘필라테스',
    categoryId: 'pt',
    regionKey: '경기',
  },
  {
    id: '36',
    src: '/images/installations/install-53.jpg',
    title: '인천 구월동 미소짐',
    alt: '세짐 설치 사례 — 인천 구월동 미소짐',
    categoryId: 'health',
    regionKey: '인천',
    gallery: [
      '/images/installations/install-53.jpg',
      '/images/installations/install-54.jpg',
      '/images/installations/install-55.jpg',
    ],
  },
  {
    id: '33',
    src: '/images/installations/install-46.jpg',
    title: '광주 광주여대 스포츠재활학과',
    alt: '세짐 설치 사례 — 광주 광주여대 스포츠재활학과',
    categoryId: 'public',
    regionKey: '광주',
    gallery: [
      '/images/installations/install-46.jpg',
      '/images/installations/install-47.jpg',
      '/images/installations/install-48.jpg',
    ],
  },
  {
    id: '25',
    src: eventImagePath('spoex', 31),
    title: '스포엑스(SPOEX) 전시',
    alt: '세짐 행사 현장 — 스포엑스(SPOEX) 전시 부스',
    categoryId: 'event',
    regionKey: '행사',
    gallery: SPOEX_GALLERY_NUMS.map((n) => eventImagePath('spoex', n)),
    thumbnailObjectPosition: '50% top',
  },
  {
    id: '26',
    src: eventImagePath('myprotein', 5),
    title: '마이프로틴 팝업 행사',
    alt: '세짐 행사 현장 — 마이프로틴 팝업 체험',
    categoryId: 'event',
    regionKey: '행사',
    gallery: MYPROTEIN_GALLERY_NUMS.map((n) => eventImagePath('myprotein', n)),
  },
  {
    id: '31',
    src: '/images/installations/install-39.jpg',
    title: 'JD웰니스',
    alt: '세짐 설치 사례 — JD웰니스',
    categoryId: 'health',
    regionKey: '기타',
    gallery: [
      '/images/installations/install-39.jpg',
      '/images/installations/install-40.jpg',
    ],
  },
  {
    id: '32',
    src: '/images/installations/install-41.jpg',
    title: '서울 동작구 빅브로짐',
    alt: '세짐 설치 사례 — 서울 동작구 빅브로짐',
    categoryId: 'health',
    regionKey: '서울',
    gallery: [
      '/images/installations/install-41.jpg',
      '/images/installations/install-43.jpg',
      '/images/installations/install-44.jpg',
      '/images/installations/install-45.jpg',
      '/images/installations/install-42.jpg',
    ],
  },
  {
    id: '29',
    src: '/images/installations/install-31.jpg',
    title: '대전 대덕구 원퍼센트 피트니스',
    alt: '세짐 설치 사례 — 대전 대덕구 원퍼센트 피트니스',
    categoryId: 'health',
    regionKey: '대전',
    gallery: [
      '/images/installations/install-31.jpg',
      '/images/installations/install-32.jpg',
    ],
  },
  {
    id: '30',
    src: '/images/installations/install-33.jpg',
    title: '부산 동래구 건담짐',
    alt: '세짐 설치 사례 — 부산 동래구 건담짐',
    categoryId: 'health',
    regionKey: '부산',
    gallery: [
      '/images/installations/install-33.jpg',
      '/images/installations/install-34.jpg',
      '/images/installations/install-35.jpg',
      '/images/installations/install-36.jpg',
      '/images/installations/install-37.jpg',
      '/images/installations/install-38.jpg',
    ],
  },
  {
    id: '27',
    src: '/images/installations/install-25.jpg',
    title: '강원 동해 트리트라움 피트니스',
    alt: '세짐 설치 사례 — 강원 동해 트리트라움 피트니스',
    categoryId: 'health',
    regionKey: '강원',
    gallery: [
      '/images/installations/install-25.jpg',
      '/images/installations/install-26.jpg',
      '/images/installations/install-27.jpg',
      '/images/installations/install-28.jpg',
    ],
  },
  {
    id: '28',
    src: '/images/installations/install-29.jpg',
    title: '서울 영등포구 코드짐 신길점',
    alt: '세짐 설치 사례 — 서울 영등포구 코드짐 신길점',
    categoryId: 'health',
    regionKey: '서울',
    gallery: ['/images/installations/install-29.jpg', '/images/installations/install-30.jpg'],
  },
  {
    id: '22',
    src: '/images/installations/install-23.jpg',
    title: '경기 의정부 올인짐 본점',
    alt: '세짐 설치 사례 — 경기 의정부 올인짐 본점',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '23',
    src: '/images/installations/install-22.jpg',
    title: '서울 강남구 퓨어짐',
    alt: '세짐 설치 사례 — 서울 강남구 퓨어짐',
    categoryId: 'health',
    regionKey: '서울',
  },
  {
    id: '24',
    src: '/images/installations/install-24.jpg',
    title: '강원 원주 호크아이짐 2호점',
    alt: '세짐 설치 사례 — 강원 원주 호크아이짐 2호점',
    categoryId: 'health',
    regionKey: '강원',
  },
  {
    id: '20',
    src: '/images/installations/install-20.jpg',
    title: '서울 광진구 첼렘피티',
    alt: '세짐 설치 사례 — 서울 광진구 첼렘피티',
    categoryId: 'health',
    regionKey: '서울',
  },
  {
    id: '21',
    src: '/images/installations/install-21.jpg',
    title: '대전 유성구 바디조짐',
    alt: '세짐 설치 사례 — 대전 유성구 바디조짐',
    categoryId: 'health',
    regionKey: '대전',
  },
  {
    id: '18',
    src: '/images/installations/install-18.png',
    title: '수원 영통구 올라잇짐',
    alt: '세짐 설치 사례 — 수원 영통구 올라잇짐',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '10',
    src: '/images/installations/install-10.jpg',
    title: '경기 시흥 프렌드짐',
    alt: '세짐 설치 사례 — 경기 시흥 프렌드짐',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '2',
    src: '/images/installations/install-02.jpg',
    title: '강원 홍천 바디짐',
    alt: '세짐 설치 사례 — 강원 홍천 바디짐',
    categoryId: 'health',
    regionKey: '강원',
  },
  {
    id: '9',
    src: '/images/installations/install-09.jpg',
    title: '경기 화성 병점구 팀에이치짐',
    alt: '세짐 설치 사례 — 경기 화성 병점구 팀에이치짐',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '1',
    src: '/images/installations/install-01.jpg',
    title: '경기 이천 국가대표 선수촌',
    alt: '세짐 설치 사례 — 경기 이천 국가대표 선수촌',
    categoryId: 'public',
    regionKey: '경기',
  },
  {
    id: '19',
    src: '/images/installations/install-19.png',
    title: '충북 진천 국가대표 선수촌',
    alt: '세짐 설치 사례 — 충북 진천 국가대표 선수촌',
    categoryId: 'public',
    regionKey: '충북',
  },
  {
    id: '3',
    src: '/images/installations/install-03.jpg',
    title: '청주 흥덕구 엠엑스짐',
    alt: '세짐 설치 사례 — 청주 흥덕구 엠엑스짐',
    categoryId: 'health',
    regionKey: '충북',
  },
  {
    id: '4',
    src: '/images/installations/install-04.jpg',
    title: '부산 부산진구 부광체육관',
    alt: '세짐 설치 사례 — 부산 부산진구 부광체육관',
    categoryId: 'health',
    regionKey: '부산',
  },
  {
    id: '5',
    src: '/images/installations/install-05.jpg',
    title: '경기 화성 향남 올어바웃피트니스',
    alt: '세짐 설치 사례 — 경기 화성 향남 올어바웃피트니스',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '6',
    src: '/images/installations/install-06.jpg',
    title: '충남 서산 링크핏',
    alt: '세짐 설치 사례 — 충남 서산 링크핏',
    categoryId: 'health',
    regionKey: '충남',
  },
  {
    id: '7',
    src: '/images/installations/install-07.jpg',
    title: '대전 유성구 에이프로짐',
    alt: '세짐 설치 사례 — 대전 유성구 에이프로짐',
    categoryId: 'health',
    regionKey: '대전',
  },
  {
    id: '8',
    src: '/images/installations/install-08.jpg',
    title: '경기 과천시 AMG휘트니스',
    alt: '세짐 설치 사례 — 경기 과천시 AMG휘트니스',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '11',
    src: '/images/installations/install-11.jpg',
    title: '서울 강남구 JW GYM',
    alt: '세짐 설치 사례 — 서울 강남구 JW GYM',
    categoryId: 'health',
    regionKey: '서울',
  },
  {
    id: '12',
    src: '/images/installations/install-12.jpg',
    title: '대구 수성구 KSPO',
    alt: '세짐 설치 사례 — 대구 수성구 KSPO',
    categoryId: 'public',
    regionKey: '대구',
  },
  {
    id: '13',
    src: '/images/installations/install-13.jpg',
    title: '크로스핏 졸리',
    alt: '세짐 설치 사례 — 크로스핏 졸리',
    categoryId: 'crossfit',
    regionKey: '기타',
  },
  {
    id: '14',
    src: '/images/installations/install-14.jpg',
    title: '인천 연수구 SSG 랜더스',
    alt: '세짐 설치 사례 — 인천 연수구 SSG 랜더스',
    categoryId: 'pro',
    regionKey: '인천',
  },
  {
    id: '15',
    src: '/images/installations/install-15.jpg',
    title: '경기 의왕 우디핏',
    alt: '세짐 설치 사례 — 경기 의왕 우디핏',
    categoryId: 'health',
    regionKey: '경기',
  },
  {
    id: '16',
    src: '/images/installations/install-16.jpg',
    title: '서울 중구 피트니스 101',
    alt: '세짐 설치 사례 — 서울 중구 피트니스 101',
    categoryId: 'health',
    regionKey: '서울',
  },
  {
    id: '17',
    src: '/images/installations/install-17.jpg',
    title: '서울 서초구 소웰 PT 필라테스',
    alt: '세짐 설치 사례 — 서울 서초구 소웰 PT 필라테스',
    categoryId: 'pt',
    regionKey: '서울',
  },
]
