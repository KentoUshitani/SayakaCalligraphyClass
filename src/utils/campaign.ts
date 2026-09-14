export type CampaignSeason = 'winter' | 'spring' | 'summer';

/**
 * 訪問者の現在日時（またはプレビュー用URLパラメータ）に基づいて、
 * 表示すべきキャンペーンの季節（冬・春・夏）または非表示（null）を返します。
 *
 * スケジュール：
 * - 1月 〜 2月: 冬・新春キャンペーン ('winter')
 * - 3月 〜 6月: 春のキャンペーン ('spring')
 * - 7月 〜 9月: 夏のキャンペーン ('summer')
 * - 10月 〜 12月: 非表示 (null)
 *
 * プレビュー用パラメータ：
 * - ?season=winter / ?season=spring / ?season=summer / ?season=none
 */
export function getCampaignSeason(date: Date = new Date()): CampaignSeason | null {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get('season')?.toLowerCase();
    if (preview === 'winter') return 'winter';
    if (preview === 'spring') return 'spring';
    if (preview === 'summer') return 'summer';
    if (preview === 'none' || preview === 'off' || preview === 'false') return null;
  }

  const month = date.getMonth() + 1; // 1 〜 12

  if (month >= 1 && month <= 2) {
    return 'winter';
  }
  if (month >= 3 && month <= 6) {
    return 'spring';
  }
  if (month >= 7 && month <= 9) {
    return 'summer';
  }

  return null;
}
