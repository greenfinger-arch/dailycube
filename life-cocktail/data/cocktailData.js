window.COCKTAIL_DATA = {
  ingredients: [
    { id: "career", icon: "🔥", name: "일과 성취", note: "스파이시 럼 베이스", color: "#F97316" },
    { id: "love", icon: "🌹", name: "사랑과 설렘", note: "로즈 리큐르 시럽", color: "#F43F5E" },
    { id: "rest", icon: "🌿", name: "휴식과 여유", note: "민트 & 라임 주스", color: "#10B981" },
    { id: "adventure", icon: "🌊", name: "모험과 자유", note: "블루 큐라소", color: "#0EA5E9" },
    { id: "wealth", icon: "🥂", name: "재물과 풍요", note: "골드 샴페인", color: "#F59E0B" },
    { id: "growth", icon: "📚", name: "성장과 배움", note: "에스프레소 & 카카오", color: "#A855F7" },
    { id: "connection", icon: "🤝", name: "우정과 유대", note: "피치 슈냅스 & 시트러스", color: "#EC4899" },
    { id: "spark", icon: "✨", name: "영감과 직관", note: "엘더플라워 & 토닉", color: "#14B8A6" }
  ],
  presets: [
    {
      id: "burnout_reset",
      label: "🌿 번아웃 리셋",
      ratios: { career: 20, love: 55, rest: 95, adventure: 40, wealth: 35, growth: 25, connection: 65, spark: 50 }
    },
    {
      id: "passion_boost",
      label: "🔥 열정 부스터",
      ratios: { career: 90, love: 35, rest: 25, adventure: 75, wealth: 75, growth: 85, connection: 45, spark: 70 }
    },
    {
      id: "golden_balance",
      label: "✨ 황금 밸런스",
      ratios: { career: 65, love: 65, rest: 65, adventure: 65, wealth: 65, growth: 65, connection: 65, spark: 65 }
    }
  ],
  glasses: [
    { id: "martini", label: "🍸 마티니" },
    { id: "highball", label: "🥃 하이볼" },
    { id: "ontherocks", label: "🧊 온더락" }
  ],
  contextNotes: {
    timeOfDay: {
      morning: "오전 시간대의 맑은 공기를 깨우는 가벼운 한 모금으로 하루의 리듬을 열어보세요.",
      daytime: "한낮의 분주함 속에서도 나만의 호흡을 한 번 고르기 좋은 밸런스입니다.",
      evening: "하루의 일과를 내려놓으며 온도를 낮추는 저녁 타임에 특히 잘 어울립니다.",
      lateNight: "고요한 밤공기와 함께 내일의 에너지를 조용히 채우는 심야 잔입니다."
    },
    season: {
      spring: "새순처럼 가벼운 설렘이 스며드는 봄기운과 어우러집니다.",
      summer: "열기 가득한 계절에 청량한 여운을 남기는 시원한 무드입니다.",
      autumn: "선선한 바람과 깊어진 감성이 겹치는 가을 저녁에 제격입니다.",
      winter: "차가운 계절 공기 속에서 온기를 지켜주는 진한 잔입니다."
    }
  },
  combos: [
    {
      pair: ["career", "wealth"],
      cocktailKey: "crown_ambition"
    },
    {
      pair: ["love", "connection"],
      cocktailKey: "velvet_circle"
    },
    {
      pair: ["spark", "growth"],
      cocktailKey: "alchemist_tonic"
    }
  ],
  cocktails: {
    career: {
      tag: "PASSION & AMBITION · 성취 지향 레시피",
      emoji: "🥃",
      name: "블레이징 진저 올드패션드",
      engName: "Blazing Ginger Old Fashioned",
      gradient: "linear-gradient(135deg, #EA580C 0%, #9A3412 100%)",
      desc: "강렬한 목표 의식과 뜨거운 실행력이 응축된 묵직하고 깊이 있는 칵테일입니다. 지금 당신의 삶은 스스로의 한계를 돌파하며 성취감을 맛볼 때 가장 빛나고 있습니다. 첫 모금은 알싸하지만, 끝맛에 남는 진한 여운이 주변 사람들에게도 신뢰와 카리스마를 전합니다.",
      pairing: "열정적으로 달린 하루 끝에는 차가운 얼음 한 조각(휴식)을 잔에 띄워 열기를 식혀주는 여유를 곁들여 보세요."
    },
    love: {
      tag: "ROMANTIC & WARM · 감성 충만 레시피",
      emoji: "🍸",
      name: "벨벳 로즈 코스모폴리탄",
      engName: "Velvet Rose Cosmopolitan",
      gradient: "linear-gradient(135deg, #E11D48 0%, #9F1239 100%)",
      desc: "부드러운 장미 향과 달콤새콤한 베리가 어우러진 매혹적인 루비빛 칵테일입니다. 당신은 관계의 온도와 정서적 교감을 무엇보다 소중히 여기며, 사랑하는 사람들과 마음을 나눌 때 가장 큰 살아있음을 느끼는 따뜻한 감성의 소유자입니다.",
      pairing: "타인을 챙기는 다정함만큼 나 자신을 아끼는 달콤한 시간도 오늘 밤 메뉴에 꼭 추가해 주세요."
    },
    rest: {
      tag: "HEALING & SERENITY · 내면 평화 레시피",
      emoji: "🍹",
      name: "에메랄드 민트 브리즈 모히또",
      engName: "Emerald Mint Breeze Mojito",
      gradient: "linear-gradient(135deg, #059669 0%, #065F46 100%)",
      desc: "갓 딴 애플민트와 상큼한 라임이 청량하게 어우러지는 힐링 칵테일입니다. 남들의 속도에 휩쓸리지 않고 나만의 호흡과 마음의 평화를 지킬 줄 아는 지혜를 가졌습니다. 당신 곁에 있는 사람들마저 편안하게 만드는 맑은 에너지를 품고 있습니다.",
      pairing: "충분히 충전된 맑은 에너지 위에 작은 호기심(모험) 한 방울을 떨어뜨리면 일상이 한층 다채로워집니다."
    },
    adventure: {
      tag: "FREEDOM & THRILL · 자유 영혼 레시피",
      emoji: "🏝️",
      name: "미드나잇 블루 라군 피즈",
      engName: "Midnight Blue Lagoon Fizz",
      gradient: "linear-gradient(135deg, #0284C7 0%, #1E3A8A 100%)",
      desc: "톡 쏘는 탄산과 깊은 바다빛 블루 큐라소가 어우러진 청량하고 역동적인 칵테일입니다. 뻔한 일상보다 낯선 길과 새로운 경험을 갈망하는 자유로운 영혼을 지녔습니다. 두려움보다 설렘을 먼저 선택하는 당신의 용기가 뜻밖의 행운을 불러옵니다.",
      pairing: "신나는 모험의 여정 속에서도 든든한 베이스가 되어줄 소소한 루틴 하나를 챙겨두면 더욱 멀리 나아갈 수 있습니다."
    },
    wealth: {
      tag: "ABUNDANCE & CLASS · 풍요의 황금 레시피",
      emoji: "🥂",
      name: "골든 크라운 프렌치 75",
      engName: "Golden Crown French 75",
      gradient: "linear-gradient(135deg, #D97706 0%, #78350F 100%)",
      desc: "금빛 기포가 우아하게 피어오르는 샴페인 베이스의 클래식 칵테일입니다. 현실적인 감각과 미래를 설계하는 안목이 뛰어나며, 노력한 만큼 확실한 보상과 풍요를 누릴 자격이 충분한 타입입니다. 품격 있는 여유와 성취를 동시에 거머쥐는 에너지를 가졌습니다.",
      pairing: "쌓아 올린 풍요를 소중한 사람들과 함께 나누는 건배 한 잔이 당신의 운을 두 배로 키워줍니다."
    },
    growth: {
      tag: "DEEP LEARNING · 지적 확장 레시피",
      emoji: "☕",
      name: "벨벳 카카오 에스프레소 마티니",
      engName: "Velvet Cacao Espresso Martini",
      gradient: "linear-gradient(135deg, #7E22CE 0%, #3B0764 100%)",
      desc: "진한 로스팅 향과 다크 카카오의 단맛이 교차하는 깊고 단단한 칵테일입니다. 어제보다 한 뼘 더 이해하고 만들어내는 성장의 과정 그 자체에서 깊은 만족을 얻는 탐구자 기질이 빛납니다.",
      pairing: "배움을 쌓아 올린 뒤에는 생각을 잠시 멈추고 산책하며 머릿속 노트를 정리하는 시간을 곁들여 보세요."
    },
    connection: {
      tag: "WARM BOND · 사람과 온기 레시피",
      emoji: "🍑",
      name: "선샤인 피치 소셜 펀치",
      engName: "Sunshine Peach Social Punch",
      gradient: "linear-gradient(135deg, #DB2777 0%, #831843 100%)",
      desc: "달콤한 복숭아와 시트러스가 어우러져 여럿이 함께 마실수록 매력이 살아나는 펀치 스타일 칵테일입니다. 좋은 사람들과 나누는 대화와 신뢰가 당신의 가장 큰 자산이자 활력소입니다.",
      pairing: "주변의 온기를 채워준 오늘, 잠들기 전 나 혼자만의 조용한 티타임으로 내면의 잔고도 정돈해 보세요."
    },
    spark: {
      tag: "INSIGHT & MUSE · 직관과 영감 레시피",
      emoji: "✨",
      name: "실버 엘더플라워 문라이트",
      engName: "Silver Elderflower Moonlight",
      gradient: "linear-gradient(135deg, #0D9488 0%, #134E4A 100%)",
      desc: "은은한 꽃향기와 투명한 토닉이 어우러져 감각을 깨우는 맑은 시그니처 칵테일입니다. 스쳐 지나가는 아이디어와 미세한 분위기를 포착해 새로운 형태로 빚어내는 창작자의 감각이 살아 있습니다.",
      pairing: "떠오른 영감을 바로 실행에 옮길 작은 메모 하나를 곁에 두고, 무리한 완벽주의는 한 스푼 덜어내 보세요."
    },
    crown_ambition: {
      tag: "POWER & HARVEST · 성취와 풍요 듀오",
      emoji: "👑",
      name: "임페리얼 골드 네그로니",
      engName: "Imperial Gold Negroni",
      gradient: "linear-gradient(135deg, #B45309 0%, #451A03 100%)",
      desc: "일과 성취의 추진력과 재물·풍요의 결실 감각이 맞물린 묵직한 프리미엄 레시피입니다. 목표를 설계하고 실질적인 성과로 연결하는 집중력이 돋보이는 시점입니다.",
      pairing: "성과를 쫓는 속도만큼 스스로에게 줄 보상 기준도 명확히 세워두면 지치지 않고 오래 갑니다."
    },
    velvet_circle: {
      tag: "HEART & COMMUNITY · 사랑과 유대 듀오",
      emoji: "🌸",
      name: "로제 벨벳 가든 스프리츠",
      engName: "Rose Velvet Garden Spritz",
      gradient: "linear-gradient(135deg, #E11D48 0%, #881337 100%)",
      desc: "사랑과 설렘, 그리고 우정과 유대가 조화를 이루며 관계의 풍성함을 키워주는 따뜻한 레시피입니다. 마음을 나누는 순간마다 정서적 안정감이 깊어집니다.",
      pairing: "관계의 에너지가 넘칠수록 내가 진짜 원하는 휴식과 경계선도 부드럽게 지켜주세요."
    },
    alchemist_tonic: {
      tag: "CREATIVE CRAFT · 영감과 성장 듀오",
      emoji: "🧪",
      name: "미드나잇 보태니컬 진 피즈",
      engName: "Midnight Botanical Gin Fizz",
      gradient: "linear-gradient(135deg, #6D28D9 0%, #1E1B4B 100%)",
      desc: "새로운 영감과 배움의 욕구가 만나 실험과 창작의 재미를 끌어올리는 레시피입니다. 나만의 언어로 무언가를 빚어낼 때 가장 생생한 에너지가 흐릅니다.",
      pairing: "아이디어를 넓히는 만큼 완성도를 다듬을 짧은 집중 블록을 하루에 한 번만 만들어 보세요."
    },
    harmony: {
      tag: "PERFECT BALANCE · 기적의 황금비율",
      emoji: "🌈",
      name: "오로라 시그니처 하모니",
      engName: "Aurora Signature Harmony",
      gradient: "linear-gradient(135deg, #7C3AED 0%, #312E81 100%)",
      desc: "여덟 가지 인생 재료 중 어느 하나 과하거나 모자라지 않게 균형을 맞춘 희귀한 황금비율 칵테일입니다! 일·관계·휴식·성장과 영감이 고르게 숨 쉬는 단단한 밸런스가 느껴집니다.",
      pairing: "지금의 훌륭한 균형 감각을 믿고, 오늘 하루만큼은 스스로에게 아낌없는 박수와 건배를 보내주세요."
    }
  }
};