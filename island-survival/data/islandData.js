window.ISLAND_DATA = {
  days: [
    {
      emoji: "🌊",
      title: "1일차: 낯선 열대 해변에서의 기상",
      text: "거센 파도 소리에 눈을 뜨니 사방이 바다로 둘러싸인 무인도입니다. 해가 중천으로 떠오르기 전, 가장 먼저 확보해야 할 생존 자원은 무엇일까요?",
      choices: [
        {
          icon: "🥥",
          label: "야자수 숲으로 들어가 코코넛과 식수원 찾기",
          hint: "체력 -10 / 멘탈 +5 / 식량 +20 / 수분 +25 / 체온 +5 / 신호 +0",
          delta: { hp: -10, sanity: 5, food: 20, water: 25, temp: 5, signalGauge: 0 },
          tag: "forage",
          log: "시원한 코코넛 과즙으로 갈증을 해소하고 며칠 치 비상 식량을 확보했습니다!"
        },
        {
          icon: "🪵",
          label: "해변에 떠밀려온 나무 판자로 임시 은신처 짓기",
          hint: "체력 -15 / 멘탈 +15 / 식량 -8 / 수분 -8 / 체온 +20 / 신호 +5",
          delta: { hp: -15, sanity: 15, food: -8, water: -8, temp: 20, signalGauge: 5 },
          tag: "build",
          log: "햇빛과 바닷바람을 막아줄 아늑한 오두막 뼈대를 세워 체온과 마음이 안정됩니다."
        },
        {
          icon: "🆘",
          label: "모래사장에 거대한 'SOS' 구조 신호 돌담 쌓기",
          hint: "체력 -15 / 멘탈 +10 / 식량 -8 / 수분 -12 / 체온 -5 / 신호 +25",
          delta: { hp: -15, sanity: 10, food: -8, water: -12, temp: -5, signalGauge: 25 },
          tag: "signal",
          log: "하늘에서도 선명하게 보일 만큼 커다란 구조 신호를 해변 중앙에 완성했습니다!"
        }
      ]
    },
    {
      emoji: "🔥",
      title: "2일차: 칠흑 같은 밤과 불씨 피우기",
      text: "해가 지자 기온이 뚝 떨어지고 숲속에서 낯선 풀벌레 소리가 들려옵니다. 오늘 밤을 버티기 위해 어떤 선택을 내리시겠습니까?",
      choices: [
        {
          icon: "🪵",
          label: "마른 나뭇가지를 비벼 모닥불 피우기에 도전한다",
          hint: "체력 -10 / 멘탈 +20 / 식량 -5 / 수분 -8 / 체온 +25 / 신호 +15",
          delta: { hp: -10, sanity: 20, food: -5, water: -8, temp: 25, signalGauge: 15 },
          tag: "signal",
          log: "손바닥이 뜨거워질 무렵 마침내 피어오른 불꽃이 어둠과 추위를 몰아냈습니다!"
        },
        {
          icon: "🦀",
          label: "달빛 아래 갯바위에서 밤게와 조개를 채집한다",
          hint: "체력 -15 / 멘탈 -5 / 식량 +25 / 수분 -10 / 체온 -10 / 신호 +0",
          delta: { hp: -15, sanity: -5, food: 25, water: -10, temp: -10, signalGauge: 0 },
          tag: "forage",
          log: "어두운 바위틈을 뒤진 끝에 통통한 해산물을 한가득 잡아 배를 채웠습니다."
        },
        {
          icon: "🛌",
          label: "에너지를 아끼기 위해 나뭇잎을 덮고 일찍 잠든다",
          hint: "체력 +20 / 멘탈 -10 / 식량 -8 / 수분 -8 / 체온 +10 / 신호 +0",
          delta: { hp: 20, sanity: -10, food: -8, water: -8, temp: 10, signalGauge: 0 },
          tag: "rest",
          log: "깊은 잠으로 체력을 회복했지만, 밤새 추위 속에서 외로움이 밀려왔습니다."
        }
      ]
    },
    {
      emoji: "⛈️",
      title: "3일차: 갑자기 몰아치는 열대 스콜(폭우)",
      text: "맑던 하늘이 순식간에 어두워지며 장대비가 쏟아지기 시작합니다. 거센 비바람 속에서 당신의 행동은?",
      choices: [
        {
          icon: "🪣",
          label: "넓은 야자수 잎으로 빗물을 받아 식수 탱크를 만든다",
          hint: "체력 -10 / 멘탈 +5 / 식량 +10 / 수분 +30 / 체온 -12 / 신호 +5",
          delta: { hp: -10, sanity: 5, food: 10, water: 30, temp: -12, signalGauge: 5 },
          tag: "build",
          log: "깨끗한 빗물을 가득 모아 앞으로의 식수 걱정을 크게 덜었습니다!"
        },
        {
          icon: "⛰️",
          label: "비가 그칠 때까지 바위 동굴 안에서 체력을 비축한다",
          hint: "체력 +15 / 멘탈 -5 / 식량 -12 / 수분 -10 / 체온 +15 / 신호 -5",
          delta: { hp: 15, sanity: -5, food: -12, water: -10, temp: 15, signalGauge: -5 },
          tag: "rest",
          log: "비바람을 피해 안전하게 체온과 체력을 지켰지만 비축 식량이 줄었습니다."
        },
        {
          icon: "🧭",
          label: "비를 맞으며 섬의 가장 높은 절벽 위로 올라가 지형을 살핀다",
          hint: "체력 -20 / 멘탈 +15 / 식량 -8 / 수분 -10 / 체온 -20 / 신호 +20",
          delta: { hp: -20, sanity: 15, food: -8, water: -10, temp: -20, signalGauge: 20 },
          tag: "signal",
          log: "절벽 정상에서 섬 전체의 구조와 멀리 지나가는 항로의 위치를 파악했습니다!"
        }
      ]
    },
    {
      emoji: "📦",
      title: "4일차: 해변에 떠밀려온 의문의 난파선 상자",
      text: "폭풍우가 지나간 아침, 파도에 밀려온 낡은 방수 상자 하나가 모래사장에 걸려 있습니다. 상자 안의 물건으로 무엇을 하시겠습니까?",
      choices: [
        {
          icon: "🔦",
          label: "방수 랜턴과 신호용 거울을 챙겨 봉화대를 설치한다",
          hint: "체력 -10 / 멘탈 +15 / 식량 -8 / 수분 -10 / 체온 +0 / 신호 +25",
          delta: { hp: -10, sanity: 15, food: -8, water: -10, temp: 0, signalGauge: 25 },
          tag: "signal",
          log: "햇빛을 반사하는 신호용 거울 덕분에 수평선 너머까지 빛을 보낼 수 있게 되었습니다!"
        },
        {
          icon: "🎣",
          label: "튼튼한 낚싯줄과 칼을 꺼내 본격적인 바다낚시에 나선다",
          hint: "체력 -10 / 멘탈 +10 / 식량 +28 / 수분 -10 / 체온 -5 / 신호 +0",
          delta: { hp: -10, sanity: 10, food: 28, water: -10, temp: -5, signalGauge: 0 },
          tag: "forage",
          log: "대어 한 마리를 낚아 올려 모닥불에 구워 먹으며 최고의 만찬을 즐겼습니다!"
        },
        {
          icon: "🏐",
          label: "상자 속 배구공에 얼굴을 그려 넣고 '윌슨'이라 이름 붙인다",
          hint: "체력 +5 / 멘탈 +28 / 식량 -10 / 수분 -8 / 체온 +5 / 신호 +0",
          delta: { hp: 5, sanity: 28, food: -10, water: -8, temp: 5, signalGauge: 0 },
          tag: "rest",
          log: "말동무가 생긴 기분에 고독감이 눈 녹듯 사라지고 웃음이 터져 나왔습니다!"
        }
      ]
    },
    {
      emoji: "🐒",
      title: "5일차: 섬의 터줏대감 원숭이 무리와의 조우",
      text: "숲속에서 나타난 원숭이 무리가 당신의 식량 바구니를 호시탐탐 노리고 있습니다. 어떻게 대처하시겠습니까?",
      choices: [
        {
          icon: "🍌",
          label: "과일 몇 개를 먼저 건네주며 친해지기를 시도한다",
          hint: "체력 +5 / 멘탈 +22 / 식량 -12 / 수분 +12 / 체온 +5 / 신호 +5",
          delta: { hp: 5, sanity: 22, food: -12, water: 12, temp: 5, signalGauge: 5 },
          tag: "build",
          log: "마음을 연 원숭이들이 보답으로 즙이 많은 야생 과일 숲의 위치를 알려주었습니다!"
        },
        {
          icon: "📢",
          label: "큰 소리와 나뭇가지로 위협해 단호하게 쫓아낸다",
          hint: "체력 -15 / 멘탈 -5 / 식량 +8 / 수분 -12 / 체온 -10 / 신호 +0",
          delta: { hp: -15, sanity: -5, food: 8, water: -12, temp: -10, signalGauge: 0 },
          tag: "forage",
          log: "식량을 지키는 데는 성공했지만 신경을 곤두세운 탓에 피로와 갈증이 몰려옵니다."
        },
        {
          icon: "🪵",
          label: "원숭이들이 못 올라오도록 나무 위에 고상식 창고를 만든다",
          hint: "체력 -15 / 멘탈 +10 / 식량 +12 / 수분 -8 / 체온 +10 / 신호 +5",
          delta: { hp: -15, sanity: 10, food: 12, water: -8, temp: 10, signalGauge: 5 },
          tag: "build",
          log: "완벽한 방어 시설을 갖춘 나만의 베이스캠프가 완성되었습니다!"
        }
      ]
    },
    {
      emoji: "🍄",
      title: "6일차: 정글 깊은 곳의 야생 버섯과 약초",
      text: "섬 안쪽 숲으로 들어가자 화려한 색깔의 야생 버섯과 향긋한 허브가 자라나 있습니다. 신중한 판단이 필요한 순간입니다.",
      choices: [
        {
          icon: "🌿",
          label: "향기로운 약초만 골라 차로 끓여 마시며 컨디션을 정비한다",
          hint: "체력 +18 / 멘탈 +15 / 식량 -5 / 수분 +15 / 체온 +15 / 신호 +0",
          delta: { hp: 18, sanity: 15, food: -5, water: 15, temp: 15, signalGauge: 0 },
          tag: "rest",
          log: "따뜻한 허브차 한 잔이 체온과 수분, 마음의 긴장을 차분히 풀어줍니다."
        },
        {
          icon: "🍄",
          label: "원숭이들이 먹던 갈색 버섯을 채취해 굽는다",
          hint: "체력 -10 / 멘탈 +5 / 식량 +22 / 수분 -10 / 체온 -5 / 신호 +0",
          delta: { hp: -10, sanity: 5, food: 22, water: -10, temp: -5, signalGauge: 0 },
          tag: "forage",
          log: "고소한 구운 버섯 덕분에 든든한 한 끼 식사를 확보했습니다!"
        },
        {
          icon: "🗺️",
          label: "정글 개울을 따라 걸으며 섬의 물길 지도를 머릿속에 그린다",
          hint: "체력 -15 / 멘탈 +12 / 식량 -8 / 수분 +18 / 체온 -8 / 신호 +12",
          delta: { hp: -15, sanity: 12, food: -8, water: 18, temp: -8, signalGauge: 12 },
          tag: "signal",
          log: "맑은 계곡물 줄기와 능선 위치를 파악해 식수와 이동 동선이 수월해졌습니다."
        }
      ]
    },
    {
      emoji: "🌞",
      title: "7일차: 일주일의 반환점과 한낮의 뙤약볕",
      text: "무인도에 표류한 지 어느덧 일주일이 지났습니다. 강렬한 태양 아래에서 당신의 다음 행보는?",
      choices: [
        {
          icon: "⛱️",
          label: "그늘막 아래에서 장비를 점검하고 일지를 정리한다",
          hint: "체력 +15 / 멘탈 +18 / 식량 -8 / 수분 -5 / 체온 +12 / 신호 +0",
          delta: { hp: 15, sanity: 18, food: -8, water: -5, temp: 12, signalGauge: 0 },
          tag: "rest",
          log: "그늘막 아래서 체온을 식히며 지난 7일의 생존 기록을 차분히 정리했습니다."
        },
        {
          icon: "🐚",
          label: "썰물 때 드러난 갯벌에서 성게와 소라를 수확한다",
          hint: "체력 -12 / 멘탈 +5 / 식량 +24 / 수분 -12 / 체온 -15 / 신호 +0",
          delta: { hp: -12, sanity: 5, food: 24, water: -12, temp: -15, signalGauge: 0 },
          tag: "forage",
          log: "썰물 타이밍을 정확히 노려 신선한 해산물을 가득 건져 올렸습니다!"
        },
        {
          icon: "🔥",
          label: "해변 봉화대 장작을 보강해 언제든 불을 지필 수 있게 준비한다",
          hint: "체력 -15 / 멘탈 +10 / 식량 -8 / 수분 -12 / 체온 -12 / 신호 +20",
          delta: { hp: -15, sanity: 10, food: -8, water: -12, temp: -12, signalGauge: 20 },
          tag: "signal",
          log: "건조한 장작을 차곡차곡 쌓아 두어 구조 신호 준비가 한층 단단해졌습니다."
        }
      ]
    },
    {
      emoji: "🛶",
      title: "8일차: 해안가에 밀려온 거대한 통나무",
      text: "파도를 타고 굵직한 통나무 몇 그루가 모래사장에 닿았습니다. 활용법을 고민해 보세요.",
      choices: [
        {
          icon: "⛵",
          label: "덩굴과 통나무를 엮어 견고한 뗏목 프레임을 짜기 시작한다",
          hint: "체력 -20 / 멘탈 +12 / 식량 -8 / 수분 -12 / 체온 -8 / 신호 +8",
          delta: { hp: -20, sanity: 12, food: -8, water: -12, temp: -8, signalGauge: 8 },
          tag: "raft",
          log: "튼튼한 뗏목 뼈대가 모습을 드러내며 바다로 나아갈 발판이 마련되었습니다!"
        },
        {
          icon: "🏡",
          label: "기존 은신처 지붕과 울타리를 보강해 바람에 강하게 만든다",
          hint: "체력 -15 / 멘탈 +15 / 식량 -8 / 수분 -8 / 체온 +18 / 신호 +5",
          delta: { hp: -15, sanity: 15, food: -8, water: -8, temp: 18, signalGauge: 5 },
          tag: "build",
          log: "어떤 날씨에도 흔들리지 않을 든든한 거처가 완성되었습니다."
        },
        {
          icon: "🐟",
          label: "통나무를 지렛대로 삼아 큰 바위를 옮기고 연안 물고기를 잡는다",
          hint: "체력 -12 / 멘탈 +5 / 식량 +22 / 수분 -10 / 체온 -10 / 신호 +0",
          delta: { hp: -12, sanity: 5, food: 22, water: -10, temp: -10, signalGauge: 0 },
          tag: "forage",
          log: "바위 웅덩이에 갇힌 물고기들을 손쉽게 수확해 식량을 늘렸습니다."
        }
      ]
    },
    {
      emoji: "🌌",
      title: "9일차: 쏟아지는 은하수와 밤바다의 고요",
      text: "구름 한 점 없는 밤하늘에 은하수가 펼쳐집니다. 고요함 속에서 마음이 흔들릴 수도, 평온해질 수도 있습니다.",
      choices: [
        {
          icon: "✨",
          label: "별자리를 바라보며 호흡을 고르고 마음을 다잡는다",
          hint: "체력 +10 / 멘탈 +25 / 식량 -8 / 수분 -5 / 체온 +8 / 신호 +0",
          delta: { hp: 10, sanity: 25, food: -8, water: -5, temp: 8, signalGauge: 0 },
          tag: "rest",
          log: "밤하늘의 별빛 아래서 조급함이 사라지고 맑은 평온이 찾아왔습니다."
        },
        {
          icon: "🔦",
          label: "밤바다 수평선을 향해 신호등 불빛을 주기적으로 비춘다",
          hint: "체력 -12 / 멘탈 +12 / 식량 -8 / 수분 -10 / 체온 -12 / 신호 +22",
          delta: { hp: -12, sanity: 12, food: -8, water: -10, temp: -12, signalGauge: 22 },
          tag: "signal",
          log: "어두운 바다 위에서 반짝이는 빛 신호가 멀리까지 뻗어 나갑니다."
        },
        {
          icon: "🥥",
          label: "야간 채집 대신 내일을 위해 식량과 식수를 배분해 보관한다",
          hint: "체력 +12 / 멘탈 -5 / 식량 +12 / 수분 +12 / 체온 +10 / 신호 +0",
          delta: { hp: 12, sanity: -5, food: 12, water: 12, temp: 10, signalGauge: 0 },
          tag: "forage",
          log: "남은 식량과 식수를 꼼꼼히 나누어 두어 며칠간 안정적으로 버틸 수 있게 되었습니다."
        }
      ]
    },
    {
      emoji: "🦅",
      title: "10일차: 절벽 둥지와 바닷새들의 움직임",
      text: "바닷새들이 한 방향을 향해 무리지어 날아오릅니다. 자연의 신호를 어떻게 활용할까요?",
      choices: [
        {
          icon: "🥚",
          label: "절벽 아래 안전 구역에서 떨어진 해조류와 열매를 모은다",
          hint: "체력 -12 / 멘탈 +8 / 식량 +22 / 수분 +12 / 체온 -8 / 신호 +0",
          delta: { hp: -12, sanity: 8, food: 22, water: 12, temp: -8, signalGauge: 0 },
          tag: "forage",
          log: "새들이 오가는 길목 주변에서 영양가 높은 식량과 과즙을 추가로 확보했습니다!"
        },
        {
          icon: "🧭",
          label: "새들이 향하는 바닷길 방향과 해류를 관찰해 기록한다",
          hint: "체력 -10 / 멘탈 +15 / 식량 -8 / 수분 -10 / 체온 -8 / 신호 +12",
          delta: { hp: -10, sanity: 15, food: -8, water: -10, temp: -8, signalGauge: 12 },
          tag: "raft",
          log: "해류의 흐름을 파악해 뗏목 항해 시 유리한 코스를 가늠하게 되었습니다."
        },
        {
          icon: "🛖",
          label: "은신처 주변에 텃밭 구획을 만들어 야생 씨앗을 심는다",
          hint: "체력 -15 / 멘탈 +14 / 식량 -5 / 수분 -10 / 체온 +10 / 신호 +5",
          delta: { hp: -15, sanity: 14, food: -5, water: -10, temp: 10, signalGauge: 5 },
          tag: "build",
          log: "작은 생존 텃밭을 가꾸며 섬에서 스스로 살아가는 감각이 살아납니다."
        }
      ]
    },
    {
      emoji: "🌬️",
      title: "11일차: 거센 바닷바람과 변덕스러운 조류",
      text: "섬 주변의 물살이 평소보다 빠르게 흐릅니다. 무리한 움직임은 위험할 수 있습니다.",
      choices: [
        {
          icon: "⚓",
          label: "뗏목과 장비를 단단히 고정하고 바람이 잦아들길 기다린다",
          hint: "체력 +14 / 멘탈 +10 / 식량 -10 / 수분 -8 / 체온 +15 / 신호 +5",
          delta: { hp: 14, sanity: 10, food: -10, water: -8, temp: 15, signalGauge: 5 },
          tag: "raft",
          log: "장비를 안전하게 묶어 두어 거센 바람에도 손실을 막았습니다."
        },
        {
          icon: "🔥",
          label: "바람을 등진 바위 뒤에서 화덕을 보호하며 연기를 피운다",
          hint: "체력 -15 / 멘탈 +12 / 식량 -8 / 수분 -10 / 체온 +18 / 신호 +20",
          delta: { hp: -15, sanity: 12, food: -8, water: -10, temp: 18, signalGauge: 20 },
          tag: "signal",
          log: "강풍 속에서도 꺼지지 않는 불씨와 체온, 신호 연기를 지켜냈습니다!"
        },
        {
          icon: "🍖",
          label: "훈제 방식으로 생선과 과일을 말려 장기 보관식을 만든다",
          hint: "체력 -10 / 멘탈 +8 / 식량 +20 / 수분 -8 / 체온 +10 / 신호 +0",
          delta: { hp: -10, sanity: 8, food: 20, water: -8, temp: 10, signalGauge: 0 },
          tag: "build",
          log: "상하기 쉬운 식량을 오래 보관할 수 있도록 손질해 두었습니다."
        }
      ]
    },
    {
      emoji: "🚢",
      title: "12일차: 수평선 너머로 보이는 희미한 불빛",
      text: "해 질 녘 수평선 멀리서 작은 배 한 척의 불빛이 스쳐 지나갑니다. 결정적인 순간이 다가왔습니다!",
      choices: [
        {
          icon: "🔥",
          label: "비축해 둔 장작을 전부 태워 거대한 연기와 불기둥을 올린다",
          hint: "체력 -15 / 멘탈 +15 / 식량 -8 / 수분 -10 / 체온 +12 / 신호 +28",
          delta: { hp: -15, sanity: 15, food: -8, water: -10, temp: 12, signalGauge: 28 },
          tag: "signal",
          log: "하늘 높이 치솟은 연기 기둥이 붉은 노을 속에서도 선명하게 피어올랐습니다!"
        },
        {
          icon: "🛶",
          label: "뗏목을 바다로 띄워 조류를 타고 바깥 항로로 나아간다",
          hint: "체력 -20 / 멘탈 +12 / 식량 -10 / 수분 -15 / 체온 -15 / 신호 +12",
          delta: { hp: -20, sanity: 12, food: -10, water: -15, temp: -15, signalGauge: 12 },
          tag: "raft",
          log: "직접 만든 뗏목에 올라 수평선을 향해 첫 시운전을 마쳤습니다!"
        },
        {
          icon: "🏝️",
          label: "서두르지 않고 식량과 수분을 채우며 베이스캠프를 정비한다",
          hint: "체력 +18 / 멘탈 +8 / 식량 +12 / 수분 +15 / 체온 +12 / 신호 +0",
          delta: { hp: 18, sanity: 8, food: 12, water: 15, temp: 12, signalGauge: 0 },
          tag: "build",
          log: "흔들리지 않는 평정심으로 섬에서의 기반을 더욱 단단히 다졌습니다."
        }
      ]
    },
    {
      emoji: "⏳",
      title: "13일차: 마지막 밤을 앞둔 결단의 시간",
      text: "생존 여정이 막바지에 접어들었습니다. 내일 아침을 맞이하기 전 마지막 준비를 마쳐야 합니다.",
      choices: [
        {
          icon: "📡",
          label: "거울과 봉화 위치를 최종 점검하고 구조 신호를 준비한다",
          hint: "체력 -10 / 멘탈 +15 / 식량 -8 / 수분 -8 / 체온 +5 / 신호 +22",
          delta: { hp: -10, sanity: 15, food: -8, water: -8, temp: 5, signalGauge: 22 },
          tag: "signal",
          log: "내일 아침 첫 햇살과 함께 신호를 보낼 모든 준비를 끝냈습니다."
        },
        {
          icon: "👑",
          label: "오두막과 텃밭, 식수 탱크를 완벽하게 정돈한다",
          hint: "체력 +10 / 멘탈 +15 / 식량 +10 / 수분 +12 / 체온 +12 / 신호 +5",
          delta: { hp: 10, sanity: 15, food: 10, water: 12, temp: 12, signalGauge: 5 },
          tag: "build",
          log: "무인도에서의 생활이 낯설지 않을 만큼 완벽한 거점이 갖춰졌습니다."
        },
        {
          icon: "🪢",
          label: "뗏목의 결박과 돛을 점검하고 비상 식량·식수를 챙긴다",
          hint: "체력 -12 / 멘탈 +10 / 식량 +8 / 수분 +10 / 체온 +5 / 신호 +8",
          delta: { hp: -12, sanity: 10, food: 8, water: 10, temp: 5, signalGauge: 8 },
          tag: "raft",
          log: "먼 바다로 떠날 채비를 빈틈없이 마쳤습니다."
        }
      ]
    },
    {
      emoji: "🌅",
      title: "14일차: 운명의 마지막 아침",
      text: "드디어 무인도 표류 14일째 아침이 밝았습니다. 당신이 지난 2주간 쌓아온 6대 생존 게이지와 선택이 운명을 결정합니다!",
      choices: [
        {
          icon: "✨",
          label: "절벽 끝에서 마지막 구조 신호를 보내며 기다린다",
          hint: "신호 루트 최종 결산 (체력 -5 / 멘탈 +10 / 식량 -5 / 수분 -5 / 신호 +15)",
          delta: { hp: -5, sanity: 10, food: -5, water: -5, temp: 0, signalGauge: 15 },
          tag: "signal",
          log: "하늘에서 프로펠러 소리가 점점 가까워지기 시작합니다!"
        },
        {
          icon: "👑",
          label: "완성된 아지트에서 무인도 자급자족 라이프를 만끽한다",
          hint: "정착 루트 최종 결산 (체력 +5 / 멘탈 +10 / 식량 +5 / 수분 +5 / 체온 +10)",
          delta: { hp: 5, sanity: 10, food: 5, water: 5, temp: 10, signalGauge: 0 },
          tag: "build",
          log: "이곳은 이제 단순한 무인도가 아닌 당신만의 파라다이스입니다!"
        },
        {
          icon: "⛵",
          label: "순풍을 타고 수평선 너머 육지를 향해 돛을 올린다",
          hint: "항해 루트 최종 결산 (체력 -10 / 멘탈 +10 / 식량 -5 / 수분 -8 / 체온 -5)",
          delta: { hp: -10, sanity: 10, food: -5, water: -8, temp: -5, signalGauge: 5 },
          tag: "raft",
          log: "수평선 끝에서 반가운 등대의 불빛이 보이기 시작합니다!"
        }
      ]
    }
  ],
  endings: {
    rescue_perfect: {
      code: "ENDING #01 · GOLDEN RESCUE",
      emoji: "🚁",
      title: "골든 비콘 완벽 구조 엔딩",
      subtitle: "높은 신호 게이지와 안정된 멘탈이 만들어낸 완벽한 귀환!",
      gradient: "linear-gradient(135deg, #059669 0%, #064E3B 100%)",
      desc: "구조 신호 게이지와 멘탈 수치를 높게 유지한 끝에, 상공을 지나던 구조 헬기가 단번에 좌표를 포착했습니다. 14일간의 침착한 판단력이 가장 빛난 완벽한 생환 기록입니다.",
      unlockHint: "14일 완주 + 신호 선택 3회 이상 + 신호 게이지 60 이상 & 멘탈 50 이상"
    },
    rescue_standard: {
      code: "ENDING #02 · SIGNAL RESCUE",
      emoji: "📡",
      title: "봉화 신호 극적 생환 엔딩",
      subtitle: "포기하지 않고 이어 붙인 구조 신호가 마침내 닿았습니다!",
      gradient: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
      desc: "어려운 여건 속에서도 꾸준히 남긴 구조 신호가 순찰선의 레이더와 시야에 포착되며 무사히 구조되었습니다. 끝까지 희망의 불씨를 살려낸 값진 귀환입니다.",
      unlockHint: "14일 완주 + 신호 루트 우세 또는 기본 생환 조건 달성"
    },
    chief_golden: {
      code: "ENDING #03 · SOVEREIGN PARADISE",
      emoji: "👑",
      title: "황금 왕국 자급자족 족장 엔딩",
      subtitle: "체력·식량·수분·체온까지 고른 균형으로 세운 나만의 무인도 왕국!",
      gradient: "linear-gradient(135deg, #D97706 0%, #78350F 100%)",
      desc: "거처와 텃밭, 식수와 체온 밸런스를 안정적으로 유지하며 섬 전체를 풍요로운 생활 터전으로 일구었습니다. 구조 제안 앞에서도 여유롭게 미소 지을 만큼 완벽한 자립에 도달했습니다.",
      unlockHint: "14일 완주 + 정착 선택 3회 이상 + 체력·식량·수분·체온 각 50 이상"
    },
    chief_standard: {
      code: "ENDING #04 · ISLAND SETTLER",
      emoji: "🛖",
      title: "무인도 정착 마스터 엔딩",
      subtitle: "자연과 호흡하며 14일 만에 낯선 섬을 내 집으로 만들었습니다!",
      gradient: "linear-gradient(135deg, #B45309 0%, #451A03 100%)",
      desc: "위기 때마다 거점과 생활 기반을 다져 나간 끝에 무인도 생활에 완전히 적응했습니다. 스스로 일군 터전에서 단단한 생존력을 증명한 엔딩입니다.",
      unlockHint: "14일 완주 + 정착 루트 우세 달성"
    },
    raft_voyager: {
      code: "ENDING #05 · OCEAN VOYAGER",
      emoji: "⛵",
      title: "수평선 돌파 대항해 엔딩",
      subtitle: "직접 엮은 뗏목으로 거친 조류를 넘어 육지 항로에 진입!",
      gradient: "linear-gradient(135deg, #0284C7 0%, #1E3A8A 100%)",
      desc: "뗏목 제작과 해류 관찰을 거듭한 끝에 먼 바다로 나아가 항로 인근 선박과 극적으로 조우했습니다. 거침없는 도전 정신이 만들어낸 대항해 엔딩입니다.",
      unlockHint: "14일 완주 + 항해 선택 3회 이상 + 체력 40 이상"
    },
    raft_drifter: {
      code: "ENDING #06 · TIDE SURVIVOR",
      emoji: "🛶",
      title: "거센 조류 극복 표류 탈출 엔딩",
      subtitle: "예측 불가한 물살 속에서도 침착하게 돛을 지켜낸 자력 탈출!",
      gradient: "linear-gradient(135deg, #0369A1 0%, #172554 100%)",
      desc: "순탄치 않은 항해 과정에서도 장비 점검과 체력 안배를 놓치지 않아 무사히 육지 인근에 도달했습니다. 끝까지 방향타를 놓지 않은 집념의 결과입니다.",
      unlockHint: "14일 완주 + 항해 선택 2회 이상(신호·정착 2회 이하)"
    },
    exhausted_collapse: {
      code: "ENDING #07 · DEEP BURNOUT",
      emoji: "🪫",
      title: "체력 고갈 탈진 엔딩",
      subtitle: "한계치를 넘어선 무리한 움직임 끝에 해변에서 쓰러졌습니다...",
      gradient: "linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%)",
      desc: "체력 게이지가 0에 도달하며 더 이상 몸을 가눌 수 없게 되었습니다. 다음 도전에서는 휴식과 체력 보충 타이밍을 더 정교하게 조절해 보세요.",
      unlockHint: "진행 중 체력(❤️) 게이지가 0 이하로 하락"
    },
    wilson_hallucination: {
      code: "ENDING #08 · HELLO WILSON",
      emoji: "🏐",
      title: "멘탈 붕괴 · 배구공 주민 회의 엔딩",
      subtitle: "'윌슨, 오늘 안건은 뭐야?' 고독 속에서 진지한 토론이 시작됩니다...",
      gradient: "linear-gradient(135deg, #7C3AED 0%, #3B0764 100%)",
      desc: "멘탈 게이지가 0에 이르며 배구공과 야자수를 상대로 진지한 회의를 주재하게 되었습니다. 생존 여정에서는 휴식과 정서적 안정 관리가 무엇보다 중요합니다.",
      unlockHint: "진행 중 멘탈(🧠) 게이지가 0 이하로 하락"
    },
    starved_famine: {
      code: "ENDING #09 · SEVERE FAMINE",
      emoji: "🥥",
      title: "식량 고갈 기아 엔딩",
      subtitle: "비축 식량이 바닥나며 생존 에너지를 잃고 쓰러졌습니다...",
      gradient: "linear-gradient(135deg, #EA580C 0%, #7C2D12 100%)",
      desc: "식량 게이지가 0에 도달해 더 이상 활동을 이어갈 수 없게 되었습니다. 채집과 낚시, 식량 확보를 균형 있게 챙겨야 14일을 버틸 수 있습니다.",
      unlockHint: "진행 중 식량(🥥) 게이지가 0 이하로 하락"
    },
    dehydrated: {
      code: "ENDING #10 · SEVERE DEHYDRATION",
      emoji: "💧",
      title: "수분 고갈 탈수 엔딩",
      subtitle: "타는 듯한 갈증 속에 식수 확보를 놓치고 말았습니다...",
      gradient: "linear-gradient(135deg, #0891B2 0%, #164E63 100%)",
      desc: "수분 게이지가 0에 도달하며 탈진 증세를 보였습니다. 열대 무인도에서는 코코넛과 빗물, 개울물 등 수분 보충 관리가 필수입니다.",
      unlockHint: "진행 중 수분(💧) 게이지가 0 이하로 하락"
    },
    hypothermia: {
      code: "ENDING #11 · THERMAL COLLAPSE",
      emoji: "🌡️",
      title: "체온 저하·열사 위기 엔딩",
      subtitle: "급격한 기온 변화와 바람 속에서 체온 균형이 무너졌습니다...",
      gradient: "linear-gradient(135deg, #4F46E5 0%, #1E1B4B 100%)",
      desc: "체온 게이지가 0에 이르며 체온 유지에 실패했습니다. 은신처 보강과 모닥불, 그늘 휴식을 적절히 섞어 체온을 지켜보세요.",
      unlockHint: "진행 중 체온(🌡️) 게이지가 0 이하로 하락"
    },
    signal_lost: {
      code: "ENDING #12 · LOST IN THE MIST",
      emoji: "🌫️",
      title: "신호 두절 · 짙은 안개 표류 엔딩",
      subtitle: "구조 신호를 남기지 못한 채 짙은 해무 속에 묻히고 말았습니다...",
      gradient: "linear-gradient(135deg, #475569 0%, #0F172A 100%)",
      desc: "생존 게이지는 버텼지만 신호 게이지가 0에 머물며 구조대의 눈에 띄지 못했습니다. SOS 돌담과 봉화, 신호등으로 존재를 알리는 것도 중요합니다.",
      unlockHint: "진행 중 신호(📡) 게이지가 0 이하로 하락"
    }
  }
};