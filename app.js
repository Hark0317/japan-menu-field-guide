const categoryLabels = {
  all: "전체",
  sushi: "스시야",
  izakaya: "이자카야",
  drink: "술",
  phrase: "표현",
  term: "메뉴 단어",
  family: "가족",
};

const menuItems = [
  {
    id: "nigiri",
    type: "sushi",
    level: "easy",
    nameKo: "니기리",
    nameJp: "握り / にぎり",
    romaji: "nigiri",
    summary: "초밥의 기본 형태. 작은 밥 위에 생선이나 해산물을 올린 메뉴다.",
    orderTip: "처음이면 참치, 연어, 새우처럼 익숙한 재료부터 고르면 편하다.",
    caution: "가게에 따라 와사비가 기본으로 들어간다.",
    tags: ["초밥", "입문", "스시야"],
  },
  {
    id: "moriawase",
    type: "sushi",
    level: "easy",
    nameKo: "모리아와세",
    nameJp: "盛り合わせ",
    romaji: "moriawase",
    summary: "여러 종류를 한 접시에 담은 세트. 메뉴를 잘 몰라도 실패 확률이 낮다.",
    orderTip: "스시야에서는 초밥 세트, 이자카야에서는 안주 모둠으로 자주 보인다.",
    caution: "구성은 가게가 정하는 경우가 많다.",
    tags: ["세트", "추천", "입문"],
  },
  {
    id: "omakase",
    type: "sushi",
    level: "medium",
    nameKo: "오마카세",
    nameJp: "おまかせ",
    romaji: "omakase",
    summary: "셰프에게 구성을 맡기는 방식. 코스처럼 나오는 경우가 많다.",
    orderTip: "예산과 못 먹는 재료를 먼저 말하면 더 편하다.",
    caution: "가격대가 넓어서 예약 전 확인이 좋다.",
    tags: ["코스", "셰프 추천", "예약"],
  },
  {
    id: "aburi",
    type: "sushi",
    level: "easy",
    nameKo: "아부리",
    nameJp: "炙り",
    romaji: "aburi",
    summary: "불로 표면을 살짝 그을린 스타일. 생선 향이 진하고 식감이 부드럽다.",
    orderTip: "날생선이 부담스러울 때 좋은 중간 선택지다.",
    caution: "마요네즈나 소스가 올라가는 메뉴도 있다.",
    tags: ["불향", "초밥", "입문"],
  },
  {
    id: "gunkan",
    type: "sushi",
    level: "medium",
    nameKo: "군칸",
    nameJp: "軍艦",
    romaji: "gunkan",
    summary: "김으로 밥을 감싸고 위에 성게, 연어알, 다진 재료를 올린 초밥.",
    orderTip: "우니, 이쿠라처럼 부드럽거나 톡 터지는 재료가 자주 쓰인다.",
    caution: "비린 향에 민감하면 재료를 먼저 확인한다.",
    tags: ["김", "우니", "이쿠라"],
  },
  {
    id: "chirashi",
    type: "sushi",
    level: "medium",
    nameKo: "치라시",
    nameJp: "ちらし寿司",
    romaji: "chirashi sushi",
    summary: "초밥 밥 위에 여러 회와 재료를 흩뿌리듯 올린 덮밥형 메뉴.",
    orderTip: "점심 메뉴로 나오면 가격 대비 구성이 좋은 편이다.",
    caution: "간장 양을 조금씩 조절하면 밥이 짜지지 않는다.",
    tags: ["덮밥", "점심", "회"],
  },
  {
    id: "sashimi",
    type: "sushi",
    level: "easy",
    nameKo: "사시미",
    nameJp: "刺身",
    romaji: "sashimi",
    summary: "밥 없이 생선이나 해산물만 얇게 썬 메뉴. 스시와는 구분된다.",
    orderTip: "술과 함께라면 사시미 모리아와세가 편하다.",
    caution: "초밥을 기대했다면 밥이 나오지 않는다는 점을 기억한다.",
    tags: ["회", "해산물", "술안주"],
  },
  {
    id: "yakitori",
    type: "izakaya",
    level: "easy",
    nameKo: "야키토리",
    nameJp: "焼き鳥",
    romaji: "yakitori",
    summary: "닭고기나 닭 부위를 꼬치로 구운 이자카야 대표 메뉴.",
    orderTip: "소금은 시오, 양념은 타레라고 부른다.",
    caution: "부위 이름이 낯설면 모둠으로 주문하면 쉽다.",
    tags: ["꼬치", "닭", "입문"],
  },
  {
    id: "karaage",
    type: "izakaya",
    level: "easy",
    nameKo: "카라아게",
    nameJp: "唐揚げ",
    romaji: "karaage",
    summary: "간장과 생강 등으로 밑간한 일본식 닭튀김.",
    orderTip: "맥주나 하이볼과 잘 맞고, 대부분의 이자카야에 있다.",
    caution: "레몬을 뿌릴지 말지는 동행과 먼저 맞추면 좋다.",
    tags: ["튀김", "닭", "입문"],
  },
  {
    id: "edamame",
    type: "izakaya",
    level: "easy",
    nameKo: "에다마메",
    nameJp: "枝豆",
    romaji: "edamame",
    summary: "소금 간을 한 풋콩. 가볍게 시작하기 좋은 안주다.",
    orderTip: "주문이 빠르게 나오고 대화하면서 먹기 편하다.",
    caution: "껍질은 먹지 않고 콩만 빼먹는다.",
    tags: ["가벼운 안주", "콩", "입문"],
  },
  {
    id: "agedashi",
    type: "izakaya",
    level: "medium",
    nameKo: "아게다시 두부",
    nameJp: "揚げ出し豆腐",
    romaji: "agedashi dofu",
    summary: "튀긴 두부에 다시 국물과 무즙을 곁들인 부드러운 안주.",
    orderTip: "튀김은 먹고 싶지만 무거운 메뉴가 부담스러울 때 좋다.",
    caution: "갓 나온 국물이 뜨거울 수 있다.",
    tags: ["두부", "튀김", "국물"],
  },
  {
    id: "dashimaki",
    type: "izakaya",
    level: "easy",
    nameKo: "다시마키 타마고",
    nameJp: "だし巻き卵",
    romaji: "dashimaki tamago",
    summary: "다시 국물을 넣어 촉촉하게 만든 일본식 계란말이.",
    orderTip: "매운 음식이나 짠 안주 사이에 균형을 잡아준다.",
    caution: "달달한 타마고야키와 맛이 다를 수 있다.",
    tags: ["계란", "부드러움", "입문"],
  },
  {
    id: "takoyaki",
    type: "izakaya",
    level: "easy",
    nameKo: "타코야키",
    nameJp: "たこ焼き",
    romaji: "takoyaki",
    summary: "문어가 들어간 둥근 반죽 요리. 소스와 가쓰오부시가 올라간다.",
    orderTip: "간단한 2차 안주나 가볍게 나눠 먹는 메뉴로 좋다.",
    caution: "속이 매우 뜨거울 수 있다.",
    tags: ["문어", "소스", "간식"],
  },
  {
    id: "sake",
    type: "drink",
    level: "medium",
    nameKo: "니혼슈",
    nameJp: "日本酒",
    romaji: "nihonshu",
    summary: "쌀로 만든 일본 술. 한국에서 흔히 사케라고 부르는 술이다.",
    orderTip: "차갑게는 레이슈, 따뜻하게는 아츠칸으로 마신다.",
    caution: "사케라는 말은 일본어에서 술 전체를 뜻할 때도 있다.",
    tags: ["술", "쌀", "스시"],
  },
  {
    id: "highball",
    type: "drink",
    level: "easy",
    nameKo: "하이볼",
    nameJp: "ハイボール",
    romaji: "highball",
    summary: "위스키에 탄산수를 섞은 술. 이자카야에서 매우 흔하다.",
    orderTip: "튀김, 꼬치, 짭짤한 안주와 잘 맞는다.",
    caution: "가게마다 도수가 다르게 느껴질 수 있다.",
    tags: ["술", "위스키", "입문"],
  },
  {
    id: "sour",
    type: "drink",
    level: "easy",
    nameKo: "사와",
    nameJp: "サワー",
    romaji: "sour",
    summary: "소주 계열 술에 탄산과 과일 맛을 더한 가벼운 술.",
    orderTip: "레몬 사와는 가장 흔한 선택지 중 하나다.",
    caution: "달게 느껴져도 알코올이 들어 있다.",
    tags: ["술", "과일", "탄산"],
  },
  {
    id: "shochu",
    type: "drink",
    level: "medium",
    nameKo: "쇼추",
    nameJp: "焼酎",
    romaji: "shochu",
    summary: "보리, 고구마, 쌀 등으로 만드는 증류주.",
    orderTip: "락, 물, 탄산, 따뜻한 물 등 마시는 방식이 다양하다.",
    caution: "고구마 쇼추는 향이 강하게 느껴질 수 있다.",
    tags: ["술", "증류주", "이자카야"],
  },
  {
    id: "otoshi",
    type: "term",
    level: "medium",
    nameKo: "오토시",
    nameJp: "お通し",
    romaji: "otoshi",
    summary: "자리 안내 후 자동으로 나오는 작은 안주. 테이블 차지처럼 비용이 붙을 수 있다.",
    orderTip: "이자카야에서는 자연스러운 문화로 생각하면 된다.",
    caution: "거절 가능 여부는 가게마다 다르다.",
    tags: ["이자카야", "비용", "문화"],
  },
  {
    id: "honjitsu",
    type: "term",
    level: "easy",
    nameKo: "오늘의 추천",
    nameJp: "本日のおすすめ",
    romaji: "honjitsu no osusume",
    summary: "그날의 추천 메뉴. 제철 재료나 재고가 좋은 메뉴가 올라온다.",
    orderTip: "메뉴판에서 이 문구를 찾으면 실패 확률이 낮다.",
    caution: "가격이 따로 적혀 있는지 확인한다.",
    tags: ["추천", "제철", "메뉴판"],
  },
  {
    id: "nuki",
    type: "phrase",
    level: "easy",
    nameKo: "빼주세요",
    nameJp: "抜きでお願いします",
    romaji: "nuki de onegai shimasu",
    summary: "특정 재료를 빼달라고 말할 때 쓰는 표현.",
    orderTip: "와사비는 わさび抜きでお願いします 라고 말하면 된다.",
    caution: "알레르기는 더 분명하게 알리는 것이 좋다.",
    tags: ["표현", "주문", "와사비"],
  },
  {
    id: "osusume",
    type: "phrase",
    level: "easy",
    nameKo: "추천이 뭐예요?",
    nameJp: "おすすめは何ですか",
    romaji: "osusume wa nan desu ka",
    summary: "가게 추천을 물어볼 때 쓰는 가장 실용적인 표현.",
    orderTip: "메뉴를 오래 고르기 어렵다면 이 문장부터 쓰면 편하다.",
    caution: "예산이 있다면 함께 말하는 것이 좋다.",
    tags: ["표현", "추천", "입문"],
  },
  {
    id: "okaikei",
    type: "phrase",
    level: "easy",
    nameKo: "계산 부탁드립니다",
    nameJp: "お会計お願いします",
    romaji: "okaikei onegai shimasu",
    summary: "식사를 마치고 계산을 요청할 때 쓰는 표현.",
    orderTip: "자리에서 계산하거나 계산대로 가는 방식은 가게마다 다르다.",
    caution: "카드 가능 여부가 궁금하면 먼저 물어본다.",
    tags: ["표현", "계산", "마무리"],
  },
  {
    id: "hitotsu",
    type: "phrase",
    level: "easy",
    nameKo: "하나 주세요",
    nameJp: "これを一つください",
    romaji: "kore o hitotsu kudasai",
    summary: "메뉴를 가리키며 하나 주문할 때 쓸 수 있는 표현.",
    orderTip: "손가락으로 메뉴를 짚으면서 말하면 충분히 통한다.",
    caution: "수량이 여러 개라면 숫자를 바꿔 말한다.",
    tags: ["표현", "주문", "입문"],
  },
  {
    id: "okosama-menu",
    type: "family",
    level: "easy",
    nameKo: "아이 메뉴",
    nameJp: "お子様メニュー",
    romaji: "okosama menu",
    summary: "어린이용 메뉴. 작은 양, 익숙한 맛, 캐릭터 접시처럼 가족 손님을 위한 구성이 많다.",
    orderTip: "お子様メニューはありますか 라고 물으면 된다.",
    caution: "나이 제한이 있거나 점심에만 가능한 가게도 있다.",
    guideTalk: "가족에게는 '오코사마가 아이를 높여 부르는 말이라 어린이 메뉴라는 뜻이야' 정도로 말하면 자연스럽다.",
    tags: ["아이", "가족", "가능한가요"],
  },
  {
    id: "kids-can-eat",
    type: "family",
    level: "easy",
    nameKo: "아이도 먹을 수 있나요?",
    nameJp: "子どもでも食べられますか",
    romaji: "kodomo demo taberaremasu ka",
    summary: "맵거나 날것이 걱정될 때 쓰는 가족여행 핵심 표현.",
    orderTip: "메뉴를 가리키며 이 문장을 말하면 매운맛, 향, 날것 여부를 확인하기 쉽다.",
    caution: "알레르기가 있으면 재료명을 따로 말해야 한다.",
    guideTalk: "부모님이나 아이 앞에서는 '이건 아이도 먹을 수 있는지 먼저 물어볼게'라고 말하면 꽤 든든해 보인다.",
    tags: ["아이", "맵기", "날것"],
  },
  {
    id: "namamono-nashi",
    type: "family",
    level: "easy",
    nameKo: "날것 빼기",
    nameJp: "生ものなし",
    romaji: "namamono nashi",
    summary: "생선회, 날달걀처럼 익히지 않은 재료를 피하고 싶을 때 쓰는 말.",
    orderTip: "生ものなしでできますか 라고 말하면 날것 없이 가능한지 묻는 표현이 된다.",
    caution: "완전한 조리 분리까지 필요한 알레르기 상황에는 충분하지 않다.",
    guideTalk: "스시집에서도 회가 부담스러운 가족이 있으면 '나마모노가 날것이라는 뜻'이라고 짚어주기 좋다.",
    tags: ["날것", "아이", "부모님"],
  },
  {
    id: "torizara",
    type: "family",
    level: "easy",
    nameKo: "덜어먹는 접시",
    nameJp: "取り皿",
    romaji: "torizara",
    summary: "여럿이 나눠 먹을 때 쓰는 작은 앞접시.",
    orderTip: "取り皿をください 라고 하면 앞접시를 부탁하는 말이 된다.",
    caution: "가게가 바쁘면 필요한 개수를 손가락으로 같이 보여주면 편하다.",
    guideTalk: "가족여행에서는 메뉴보다 앞접시를 먼저 챙기는 사람이 은근히 가이드처럼 보인다.",
    tags: ["나눠먹기", "앞접시", "가족"],
  },
  {
    id: "sabi-nuki-family",
    type: "family",
    level: "easy",
    nameKo: "와사비 빼기",
    nameJp: "わさび抜き",
    romaji: "wasabi nuki",
    summary: "스시에서 와사비를 빼달라는 말. 아이나 매운맛에 약한 가족에게 유용하다.",
    orderTip: "わさび抜きでお願いします 라고 말하면 된다.",
    caution: "회전초밥은 기본으로 와사비가 빠져 있는 곳도 있다.",
    guideTalk: "스시를 주문할 때 '누키가 빼기라는 뜻이야'라고 말하면 딱 적당히 아는척이 된다.",
    tags: ["와사비", "아이", "스시"],
  },
];

const sampleMenus = [
  {
    id: "sushi-lunch",
    tab: "스시야 점심",
    title: "寿司屋 昼のお品書き",
    subtitle: "本日のおすすめ",
    lines: [
      {
        japanese: "本日の握り十貫",
        price: "1,980円",
        reading: "ほんじつの にぎり じゅっかん",
        meaning: "오늘의 초밥 10피스",
        guideTalk: "本日은 오늘, 握り는 초밥, 十貫은 10피스다. 점심 세트로 가장 무난한 선택이다.",
      },
      {
        japanese: "炙りサーモン",
        price: "380円",
        reading: "あぶり サーモン",
        meaning: "겉을 살짝 그을린 연어 초밥",
        guideTalk: "炙り가 보이면 불로 표면을 살짝 익힌 메뉴다. 날생선이 부담스러운 가족에게 설명하기 좋다.",
      },
      {
        japanese: "茶碗蒸し",
        price: "420円",
        reading: "ちゃわんむし",
        meaning: "일본식 계란찜",
        guideTalk: "부드럽고 따뜻해서 아이나 부모님에게 추천하기 좋다. 스시 세트에 같이 나오는 경우도 많다.",
      },
      {
        japanese: "あら汁",
        price: "360円",
        reading: "あらじる",
        meaning: "생선 뼈와 자투리로 낸 국",
        guideTalk: "汁은 국물이라는 뜻이다. 생선 향이 있을 수 있어 호불호를 먼저 살피면 좋다.",
      },
      {
        japanese: "お子様握り",
        price: "780円",
        reading: "おこさま にぎり",
        meaning: "어린이용 초밥 세트",
        guideTalk: "お子様가 보이면 아이용 메뉴다. 와사비가 빠져 있는지 같이 물으면 더 안전하다.",
      },
    ],
  },
  {
    id: "izakaya-night",
    tab: "이자카야",
    title: "居酒屋 本日の短冊",
    subtitle: "酒肴",
    lines: [
      {
        japanese: "焼き鳥盛り合わせ",
        price: "980円",
        reading: "やきとり もりあわせ",
        meaning: "야키토리 모둠",
        guideTalk: "盛り合わせ는 모둠이다. 꼬치 부위를 몰라도 가족이 나눠 먹기 편한 주문이다.",
      },
      {
        japanese: "だし巻き卵",
        price: "620円",
        reading: "だしまき たまご",
        meaning: "다시 국물이 들어간 계란말이",
        guideTalk: "자극적이지 않고 부드러워 가족 테이블에서 안정적인 메뉴다.",
      },
      {
        japanese: "鶏の唐揚げ",
        price: "680円",
        reading: "とりの からあげ",
        meaning: "일본식 닭튀김",
        guideTalk: "鶏는 닭, 唐揚げ는 튀김이다. 하이볼이나 맥주 메뉴 옆에 자주 보인다.",
      },
      {
        japanese: "お通し",
        price: "350円",
        reading: "おとおし",
        meaning: "자리에서 자동으로 나오는 작은 안주",
        guideTalk: "이자카야에서 계산서에 보이면 당황하기 쉽다. 자리 요금처럼 붙는 문화라고 말해주면 된다.",
      },
      {
        japanese: "取り皿",
        price: "無料",
        reading: "とりざら",
        meaning: "앞접시",
        guideTalk: "무료로 주는 경우가 많다. 가족끼리 나눠 먹을 때 먼저 부탁하면 좋다.",
      },
    ],
  },
  {
    id: "family-diner",
    tab: "가족 식당",
    title: "家族向け 食堂メニュー",
    subtitle: "定食・丼",
    lines: [
      {
        japanese: "お子様カレー",
        price: "650円",
        reading: "おこさま カレー",
        meaning: "어린이 카레",
        guideTalk: "아이용 메뉴지만 일본 카레도 향신료가 있을 수 있다. 매운지 한 번 더 물으면 좋다.",
      },
      {
        japanese: "親子丼",
        price: "850円",
        reading: "おやこどん",
        meaning: "닭고기와 달걀 덮밥",
        guideTalk: "親子는 닭과 달걀을 함께 쓴다는 의미에서 붙은 이름이다. 가족에게 이야기하기 좋은 메뉴명이다.",
      },
      {
        japanese: "生ものなし定食",
        price: "1,180円",
        reading: "なまもの なし ていしょく",
        meaning: "날것 없는 정식",
        guideTalk: "生ものなし가 보이면 날것을 피하는 가족에게 눈여겨볼 만하다.",
      },
      {
        japanese: "ご飯少なめできます",
        price: "",
        reading: "ごはん すくなめ できます",
        meaning: "밥 적게 가능",
        guideTalk: "少なめ는 적게라는 뜻이다. 부모님이 양을 부담스러워할 때 쓸 수 있다.",
      },
      {
        japanese: "アレルギーはお声がけください",
        price: "",
        reading: "アレルギーは おこえがけ ください",
        meaning: "알레르기가 있으면 직원에게 말해주세요",
        guideTalk: "알레르기 표기는 가게마다 다르다. 이 문구가 있으면 직원에게 직접 확인하는 흐름이 자연스럽다.",
      },
    ],
  },
];

const state = {
  filter: "all",
  query: "",
  beginnerOnly: false,
  savedOnly: false,
  sampleIndex: 0,
  sampleLineIndex: 0,
  savedIds: new Set(JSON.parse(localStorage.getItem("japanMenuGuideSaved") || "[]")),
};

const cardsGrid = document.querySelector("#cardsGrid");
const resultCount = document.querySelector("#resultCount");
const activeCategoryLabel = document.querySelector("#activeCategoryLabel");
const emptyState = document.querySelector("#emptyState");
const searchInput = document.querySelector("#searchInput");
const beginnerToggle = document.querySelector("#beginnerToggle");
const savedOnlyToggle = document.querySelector("#savedOnlyToggle");
const savedCount = document.querySelector("#savedCount");
const copyFeedback = document.querySelector("#copyFeedback");
const requestInput = document.querySelector("#requestInput");
const requestChips = document.querySelector("#requestChips");
const phraseJapanese = document.querySelector("#phraseJapanese");
const phraseKorean = document.querySelector("#phraseKorean");
const copyGeneratedPhrase = document.querySelector("#copyGeneratedPhrase");
const sampleTabs = document.querySelector("#sampleTabs");
const menuBoard = document.querySelector("#menuBoard");
const lineNote = document.querySelector("#lineNote");

const requestTemplates = {
  "お子様メニュー": {
    japanese: "お子様メニューはありますか？",
    korean: "아이 메뉴가 있나요?",
  },
  "わさび抜き": {
    japanese: "わさび抜きでできますか？",
    korean: "와사비 빼고 가능한가요?",
  },
  "生ものなし": {
    japanese: "生ものなしでできますか？",
    korean: "날것 없이 가능한가요?",
  },
  "ご飯少なめ": {
    japanese: "ご飯少なめにできますか？",
    korean: "밥을 적게 할 수 있나요?",
  },
  "持ち帰り": {
    japanese: "持ち帰りできますか？",
    korean: "포장 가능한가요?",
  },
};

function normalize(value) {
  return value.toString().toLowerCase().replace(/\s+/g, "");
}

function escapeHtml(value) {
  return value
    .toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function itemMatchesQuery(item) {
  if (!state.query) {
    return true;
  }

  const searchable = [
    item.nameKo,
    item.nameJp,
    item.romaji,
    item.summary,
    item.orderTip,
    item.caution,
    item.guideTalk || "",
    ...item.tags,
  ].join("");

  return normalize(searchable).includes(normalize(state.query));
}

function getFilteredItems() {
  return menuItems.filter((item) => {
    const categoryMatch = state.filter === "all" || item.type === state.filter;
    const beginnerMatch = !state.beginnerOnly || item.level === "easy";
    const savedMatch = !state.savedOnly || state.savedIds.has(item.id);
    return categoryMatch && beginnerMatch && savedMatch && itemMatchesQuery(item);
  });
}

function renderTags(tags) {
  return tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("");
}

function renderGuideTalk(item) {
  if (!item.guideTalk) {
    return "";
  }

  return `
    <div class="guide-talk">
      <span>가족톡</span>
      <p>${escapeHtml(item.guideTalk)}</p>
    </div>
  `;
}

function renderCard(item) {
  const isSaved = state.savedIds.has(item.id);

  return `
    <article class="menu-card">
      <div class="menu-card__top">
        <div class="menu-card__title">
          <p class="type-label" data-type="${escapeHtml(item.type)}">${escapeHtml(categoryLabels[item.type])}</p>
          <h3>${escapeHtml(item.nameKo)}</h3>
          <span class="jp-name">${escapeHtml(item.nameJp)} · ${escapeHtml(item.romaji)}</span>
        </div>
        <button
          class="favorite-button"
          type="button"
          aria-label="${escapeHtml(item.nameKo)} 저장"
          aria-pressed="${isSaved}"
          title="저장"
          data-save="${escapeHtml(item.id)}"
        >${isSaved ? "★" : "☆"}</button>
      </div>

      <p class="summary">${escapeHtml(item.summary)}</p>

      ${renderGuideTalk(item)}

      <div class="detail-list">
        <div class="detail-row">
          <span>주문</span>
          <p>${escapeHtml(item.orderTip)}</p>
        </div>
        <div class="detail-row">
          <span>주의</span>
          <p>${escapeHtml(item.caution)}</p>
        </div>
      </div>

      <ul class="tags" aria-label="태그">
        ${renderTags(item.tags)}
      </ul>
    </article>
  `;
}

function persistSaved() {
  localStorage.setItem("japanMenuGuideSaved", JSON.stringify([...state.savedIds]));
}

function containsHangul(value) {
  return /[ㄱ-ㅎㅏ-ㅣ가-힣]/.test(value);
}

function renderGeneratedPhrase() {
  const rawRequest = requestInput.value.trim() || "このメニュー";
  const template = requestTemplates[rawRequest];

  if (template) {
    phraseJapanese.textContent = template.japanese;
    phraseKorean.textContent = template.korean;
    return;
  }

  if (containsHangul(rawRequest)) {
    phraseJapanese.textContent = "このメニューはできますか？";
    phraseKorean.textContent = `${rawRequest} 가능한가요?`;
    return;
  }

  phraseJapanese.textContent = `${rawRequest}はできますか？`;
  phraseKorean.textContent = `${rawRequest}도 가능한가요?`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    copyFeedback.textContent = "복사했습니다.";
  } catch {
    copyFeedback.textContent = text;
  }

  window.setTimeout(() => {
    copyFeedback.textContent = "";
  }, 1800);
}

function renderSampleTabs() {
  sampleTabs.innerHTML = sampleMenus
    .map(
      (sample, index) => `
        <button
          class="sample-tab ${index === state.sampleIndex ? "is-active" : ""}"
          type="button"
          data-sample="${index}"
        >${escapeHtml(sample.tab)}</button>
      `,
    )
    .join("");
}

function renderMenuBoard() {
  const sample = sampleMenus[state.sampleIndex];

  menuBoard.innerHTML = `
    <div class="menu-board__header">
      <span>${escapeHtml(sample.subtitle)}</span>
      <h3>${escapeHtml(sample.title)}</h3>
    </div>
    <div class="menu-board__lines">
      ${sample.lines
        .map(
          (line, index) => `
            <button
              class="board-line ${index === state.sampleLineIndex ? "is-active" : ""}"
              type="button"
              data-line="${index}"
            >
              <span>${escapeHtml(line.japanese)}</span>
              <small>${escapeHtml(line.price)}</small>
            </button>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderLineNote() {
  const sample = sampleMenus[state.sampleIndex];
  const line = sample.lines[state.sampleLineIndex];

  lineNote.innerHTML = `
    <p class="guide-kicker">읽기 노트</p>
    <h3>${escapeHtml(line.japanese)}</h3>
    <dl class="note-list">
      <div>
        <dt>발음</dt>
        <dd>${escapeHtml(line.reading)}</dd>
      </div>
      <div>
        <dt>뜻</dt>
        <dd>${escapeHtml(line.meaning)}</dd>
      </div>
      <div>
        <dt>가족톡</dt>
        <dd>${escapeHtml(line.guideTalk)}</dd>
      </div>
    </dl>
  `;
}

function renderSamples() {
  renderSampleTabs();
  renderMenuBoard();
  renderLineNote();
}

function render() {
  const filteredItems = getFilteredItems();

  cardsGrid.innerHTML = filteredItems.map(renderCard).join("");
  resultCount.textContent = `${filteredItems.length}개`;
  activeCategoryLabel.textContent = categoryLabels[state.filter];
  emptyState.hidden = filteredItems.length > 0;
  savedCount.textContent = state.savedIds.size.toString();
  beginnerToggle.setAttribute("aria-pressed", state.beginnerOnly.toString());
  savedOnlyToggle.setAttribute("aria-pressed", state.savedOnly.toString());

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === state.filter);
  });

  renderSamples();
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    render();
  });
});

searchInput.addEventListener("input", (event) => {
  state.query = event.target.value.trim();
  render();
});

beginnerToggle.addEventListener("click", () => {
  state.beginnerOnly = !state.beginnerOnly;
  render();
});

savedOnlyToggle.addEventListener("click", () => {
  state.savedOnly = !state.savedOnly;
  render();
});

cardsGrid.addEventListener("click", (event) => {
  const saveButton = event.target.closest("[data-save]");
  if (!saveButton) {
    return;
  }

  const itemId = saveButton.dataset.save;
  if (state.savedIds.has(itemId)) {
    state.savedIds.delete(itemId);
  } else {
    state.savedIds.add(itemId);
  }

  persistSaved();
  render();
});

document.querySelector("#resetSearch").addEventListener("click", () => {
  state.filter = "all";
  state.query = "";
  state.beginnerOnly = false;
  state.savedOnly = false;
  searchInput.value = "";
  render();
});

document.querySelectorAll(".phrase-copy").forEach((button) => {
  button.addEventListener("click", async () => {
    await copyText(button.dataset.copy);
  });
});

requestInput.addEventListener("input", renderGeneratedPhrase);

requestChips.addEventListener("click", (event) => {
  const chip = event.target.closest("[data-request]");
  if (!chip) {
    return;
  }

  requestInput.value = chip.dataset.request;
  renderGeneratedPhrase();
});

copyGeneratedPhrase.addEventListener("click", async () => {
  await copyText(phraseJapanese.textContent);
});

sampleTabs.addEventListener("click", (event) => {
  const tab = event.target.closest("[data-sample]");
  if (!tab) {
    return;
  }

  state.sampleIndex = Number(tab.dataset.sample);
  state.sampleLineIndex = 0;
  renderSamples();
});

menuBoard.addEventListener("click", (event) => {
  const line = event.target.closest("[data-line]");
  if (!line) {
    return;
  }

  state.sampleLineIndex = Number(line.dataset.line);
  renderSamples();
});

renderGeneratedPhrase();
render();
