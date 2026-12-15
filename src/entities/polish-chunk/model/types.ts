export type PolishChunkCategory =
  | "shop"       // Магазин & Касса
  | "cafe"       // Кафе & Еда
  | "social"     // Знакомство & Small Talk
  | "reactions"  // Живые реакции & Анти-пауза
  | "city"       // Город & Транспорт
  | "life"       // Быт, Жилье & Сервисы
  | "survival"   // Спасение новичка & Вежливость
  | "frames";    // Универсальные конструкторы [X]

export interface PolishChunkItem {
  readonly id: string;
  readonly pl: string;
  readonly clean: string;
  readonly pronRu: string;
  readonly cat: PolishChunkCategory;
  readonly catName: string;
  readonly transRu: string;
  readonly exPl: string;
  readonly exPronRu: string;
  readonly exRu: string;
  readonly note: string;
  readonly ukrBridge?: string;
}

export interface PolishSoundExample {
  readonly pl: string;
  readonly pronRu: string;
  readonly ru: string;
}

export interface PolishSoundRule {
  readonly id: string;
  readonly letters: string;
  readonly soundRu: string;
  readonly rule: string;
  readonly examples: readonly PolishSoundExample[];
}

export interface PolishSoundBridge {
  readonly id: string;
  readonly patternFrom: string;
  readonly patternTo: string;
  readonly explanation: string;
  readonly examples: readonly {
    readonly ruUk: string;
    readonly pl: string;
    readonly pronRu: string;
  }[];
}

export interface PolishUkrBridge {
  readonly id: string;
  readonly pl: string;
  readonly pronRu: string;
  readonly uk: string;
  readonly ru: string;
  readonly group: "everyday" | "food" | "time" | "city" | "months";
}

export interface PolishFalseFriend {
  readonly id: string;
  readonly pl: string;
  readonly pronRu: string;
  readonly realMeaningRu: string;
  readonly trapRu: string;
  readonly correctWordPl: string;
  readonly examplePl: string;
  readonly exampleRu: string;
}

export interface PolishGrammarHack {
  readonly id: string;
  readonly number: string;
  readonly title: string;
  readonly badge: string;
  readonly formula: string;
  readonly explanation: string;
  readonly examples: readonly {
    readonly pl: string;
    readonly pronRu: string;
    readonly ru: string;
  }[];
  readonly tip: string;
}

export interface PolishDialogueStep {
  readonly speaker: string;
  readonly role: "other" | "you";
  readonly pl: string;
  readonly pronRu: string;
  readonly ru: string;
  readonly note?: string;
}

export interface PolishScenario {
  readonly id: string;
  readonly title: string;
  readonly icon: string;
  readonly badge: string;
  readonly context: string;
  readonly steps: readonly PolishDialogueStep[];
}

export interface PolishDrillSlot {
  readonly pl: string;
  readonly pronRu: string;
  readonly ru: string;
}

export interface PolishDrillPreset {
  readonly id: string;
  readonly title: string;
  readonly headPl: string;
  readonly headPronRu: string;
  readonly headRu: string;
  readonly category: string;
  readonly ruleNote: string;
  readonly slots: readonly PolishDrillSlot[];
}

export interface CashierDecoderItem {
  readonly id: string;
  readonly cashierPl: string;
  readonly cashierPronRu: string;
  readonly meansRu: string;
  readonly answerYesPl: string;
  readonly answerYesPronRu: string;
  readonly answerNoPl: string;
  readonly answerNoPronRu: string;
}
