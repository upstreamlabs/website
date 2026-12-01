import { getPortfolio } from './portfolio';

// Snapshot of the figures published on the site at the November design review.
export const statsAsOf = '2026-11-30';
export function getStats(locale: 'en' | 'cn', compact: boolean) {
  const cn = locale === 'cn';
  const stars = { value: 15000, suffix: '+', label: 'GitHub Stars' };
  if (compact) {
    const portfolio = getPortfolio(locale);
    return [
      {
        value: portfolio.infrastructure.length + portfolio.applications.length,
        suffix: '',
        label: cn ? '个开源项目' : 'Open-source projects',
      },
      { ...stars, label: cn ? '累计 GitHub Stars' : 'Combined GitHub stars' },
    ];
  }
  return [
    stars,
    { value: 1200, suffix: '+', label: cn ? '社区 Forks' : 'Community Forks' },
    { value: 12000, suffix: '+', label: cn ? '总提交数' : 'Total Commits' },
    { value: 30, suffix: '+', label: cn ? '覆盖国家' : 'Countries' },
  ];
}
