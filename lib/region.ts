// Қызылорда облысы бойынша алаяқтық статистикасы.
// НАЗАР: бұл — ЖАСАНДЫ ДЕМО ДЕРЕКТЕР (seed), нақты статистика емес.
// Жобаның мүмкіндігін көрсету үшін ғана.

export interface DistrictStat {
  name: string;
  reports: number; // тіркелген шағым саны (демо)
  topScheme: string; // ең жиі схема
}

// Облыс аудандары + қала
export const DISTRICTS: DistrictStat[] = [
  { name: "Қызылорда қ.", reports: 342, topScheme: "Жалған банк қоңырауы" },
  { name: "Сырдария", reports: 128, topScheme: "SMS-код сұрау" },
  { name: "Шиелі", reports: 115, topScheme: "OLX / жалған сатып алушы" },
  { name: "Жаңақорған", reports: 98, topScheme: "Ұтыс / сыйлық" },
  { name: "Қазалы", reports: 87, topScheme: "«Туысың апатқа түсті»" },
  { name: "Қармақшы", reports: 76, topScheme: "Жалған жұмыс ұсынысы" },
  { name: "Жалағаш", reports: 64, topScheme: "Жалған сілтеме (фишинг)" },
  { name: "Арал", reports: 59, topScheme: "Онлайн несие алдау" },
];

// Ең жиі схемалар (облыс бойынша, демо %)
export interface SchemeShare {
  name: string;
  share: number; // пайыз
}
export const TOP_SCHEMES: SchemeShare[] = [
  { name: "Жалған банк/Kaspi қоңырауы", share: 31 },
  { name: "SMS-код / 1414 сұрау", share: 22 },
  { name: "OLX / жалған сатып алушы", share: 16 },
  { name: "Ұтыс, сыйлық, бонус", share: 12 },
  { name: "«Туысың апатқа түсті»", share: 10 },
  { name: "Жалған жұмыс / оңай ақша", share: 9 },
];

// Соңғы 7 аптаның тренді (демо — тіркелген шағым саны)
export interface WeekPoint {
  week: string;
  count: number;
}
export const WEEKLY_TREND: WeekPoint[] = [
  { week: "1-апта", count: 112 },
  { week: "2-апта", count: 134 },
  { week: "3-апта", count: 128 },
  { week: "4-апта", count: 167 },
  { week: "5-апта", count: 189 },
  { week: "6-апта", count: 176 },
  { week: "7-апта", count: 214 },
];

export const TOTAL_REPORTS = DISTRICTS.reduce((s, d) => s + d.reports, 0);
