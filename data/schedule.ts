export type ScheduleItem = {
  month: string
  monthEn: string
  events: string[]
}

export const schedule: readonly ScheduleItem[] = [
  { month: '4月', monthEn: 'APR', events: ['[要確認: 4月のイベント・活動]', '[要確認: 新歓・入会説明会など]'] },
  { month: '5月', monthEn: 'MAY', events: ['[要確認: 5月のイベント・活動]'] },
  { month: '6月', monthEn: 'JUN', events: ['[要確認: 6月のイベント・活動]'] },
  { month: '7月', monthEn: 'JUL', events: ['[要確認: 7月のイベント・活動]'] },
  { month: '8月', monthEn: 'AUG', events: ['[要確認: 8月のイベント・活動（夏合宿等）]'] },
  { month: '9月', monthEn: 'SEP', events: ['[要確認: 9月のイベント・活動]'] },
  { month: '10月', monthEn: 'OCT', events: ['[要確認: 10月のイベント・活動]'] },
  { month: '11月', monthEn: 'NOV', events: ['[要確認: 11月のイベント・活動]'] },
  { month: '12月', monthEn: 'DEC', events: ['[要確認: 12月のイベント・活動]'] },
  { month: '1月', monthEn: 'JAN', events: ['[要確認: 1月のイベント・活動]'] },
  { month: '2月', monthEn: 'FEB', events: ['[要確認: 2月のイベント・活動（成果発表等）]'] },
  { month: '3月', monthEn: 'MAR', events: ['[要確認: 3月のイベント・活動（次年度準備等）]'] },
] as const
