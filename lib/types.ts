// Ортақ типтер — ережелер қозғалтқышы мен ЖИ талдауы үшін

export type Verdict = "safe" | "suspicious" | "scam";

// Хабарламадан табылған қауіп белгісі (мәтіндегі нақты үзінді)
export interface RedFlag {
  quote: string; // мәтіннен ДӘЛ үзінді
  reason_kk: string; // неге қауіпті — қазақша
  source?: "rules" | "ai"; // кім тапты
}

// Бір ереженің сәйкес келуі
export interface RuleHit {
  id: string;
  weight: number; // салмақ (риск балына қосылады)
  note_kk: string; // түсінік — қазақша
  quote?: string; // мәтіндегі сәйкес үзінді (бар болса)
}

// Ережелер қозғалтқышының нәтижесі
export interface RulesResult {
  score: number; // 0–100
  hits: RuleHit[];
}

// Gemini-дің структуралық JSON нәтижесі (responseSchema-ға сәйкес)
export interface AiResult {
  risk_score: number; // 0–100
  verdict: Verdict;
  scheme_type: string; // схема түрі
  red_flags: RedFlag[];
  explanation_kk: string; // 3–4 сөйлем, қарапайым тілмен
  actions_kk: string[]; // не істеу керек
  extracted_text?: string; // суреттен оқылған мәтін (vision режимінде)
}

// Клиентке қайтарылатын біріккен нәтиже
export interface AnalysisResponse {
  verdict: Verdict;
  risk_score: number; // қорытынды балл (ережелер + ЖИ)
  scheme_type: string;
  explanation_kk: string;
  actions_kk: string[];
  red_flags: RedFlag[];
  rules: {
    score: number;
    hits: RuleHit[];
  };
  ai: {
    used: boolean; // ЖИ қолданылды ма (timeout/қате болса — false)
    risk_score: number | null;
    note_kk: string; // ЖИ күйі туралы қысқа түсінік
  };
  source_text: string; // талданған мәтін (суреттен оқылса — сол)
  meta: {
    text_length: number;
    took_ms: number;
    from_image: boolean;
  };
}
