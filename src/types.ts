export interface BaziData {
  name: string;
  gender: 'male' | 'female';
  birthTime: string;
  calendarType: 'solar' | 'lunar';
  fourPillars: {
    year: { stem: string; branch: string; tenGod: string };
    month: { stem: string; branch: string; tenGod: string };
    day: { stem: string; branch: string; tenGod: string };
    hour: { stem: string; branch: string; tenGod: string };
  };
  fiveElements: {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
  };
  dayMaster: {
    element: string;
    description: string;
    strength: string;
  };
  tenGods: string[];
  analysis: {
    personality: string;
    career: string;
    wealth: string;
    relationship: string;
    health: string;
  };
}

export const MOCK_RESULT: BaziData = {
  name: "张三",
  gender: "male",
  birthTime: "1995年10月24日 10:30",
  calendarType: "solar",
  fourPillars: {
    year: { stem: "乙", branch: "亥", tenGod: "正印" },
    month: { stem: "丙", branch: "戌", tenGod: "七杀" },
    day: { stem: "庚", branch: "申", tenGod: "日主" },
    hour: { stem: "辛", branch: "巳", tenGod: "劫财" },
  },
  fiveElements: {
    wood: 1,
    fire: 2,
    earth: 2,
    metal: 2,
    water: 1,
  },
  dayMaster: {
    element: "庚金",
    description: "庚金为阳金，刚健锐利，具有开拓精神。",
    strength: "中和偏强",
  },
  tenGods: ["正印", "七杀", "劫财", "食神", "偏财"],
  analysis: {
    personality: "性格刚毅，处事果断，有正义感，但也容易显得固执。",
    career: "适合从事开拓性、技术性或管理类工作，在竞争激烈的环境中更能发挥才干。",
    wealth: "财运平稳，适合通过专业技能获取财富，不宜投机取巧。",
    relationship: "感情生活较为理性，重视责任感，需多注意沟通技巧。",
    health: "注意呼吸系统与大肠健康，平时应多运动，保持心情舒畅。",
  },
};
