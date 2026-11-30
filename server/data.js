// 确定性的伪随机数生成器:同一个种子永远生成同一批数据,方便调试和写测试
function mulberry32(seed) {
    return function(){
        seed |=0; seed=(seed+0x6d2b79f5) | 0;
        let t=Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t=(t+Math.imul(t^(t>>>7),61|t))^t;
        return ((t^(t>>>14))>>>0)/4294967296;
    }
}

const BRANDS = [
  'DHL', 'Sparkasse', 'PayPal', 'Amazon', 'Volksbank', 'Commerzbank',
  'Telekom', 'Vodafone', 'Microsoft', 'Apple', 'Netflix', 'ING',
  'Postbank', 'Hermes', 'Deutsche Bahn',
];
const WORDS = ['login', 'verify', 'sicherheit', 'konto-pruefen', 'support', 'update', 'rueckerstattung', 'status'];
const PATHS = ['login', 'verify', 'secure/confirm', 'account/update', ''];
const SOURCES = ['citizen', 'company', 'authority'];

// [状态, 权重]
const STATUS_WEIGHTS = [
  ['new', 40], ['in_review', 25], ['confirmed', 15],
  ['false_positive', 10], ['taken_down', 10],
];

function pick(rand, list) {
  return list[Math.floor(rand() * list.length)];
}

function pickWeighted(rand, weighted) {
  const total = weighted.reduce((sum, [, w]) => sum + w, 0);
  let r = rand() * total;
  for (const [value, w] of weighted) {
    if ((r -= w) < 0) return value;
  }
  return weighted[0][0];
}

function slug(text) {
  return text.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
}

export function generateReports(count = 300, seed = 42) {
  const rand = mulberry32(seed);
  const start = new Date('2026-09-01T00:00:00Z').getTime();
  const end = new Date('2026-11-27T23:59:59Z').getTime();

  return Array.from({ length: count }, (_, i) => {
    const brand = pick(rand, BRANDS);
    const host = `${slug(brand)}-${pick(rand, WORDS)}${rand() < 0.4 ? Math.floor(rand() * 90 + 10) : ''}`;
    return {
      id: i + 1,
      url: `https://${host}.example/${pick(rand, PATHS)}`,   // 一律 .example,不会指向真实网站
      targetBrand: brand,
      status: pickWeighted(rand, STATUS_WEIGHTS),
      source: pick(rand, SOURCES),
      reportedAt: new Date(start + rand() * (end - start)).toISOString(),
    };
  });
}