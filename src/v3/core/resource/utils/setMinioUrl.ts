/* eslint-disable */

// ======================= 规则定义 =======================
const ABSOLUTE = /^https?:\/\//i;
const pattern = /(data:image)|(http[s]?:\/\/)/;

function joinUrl(base: string, ...parts: string[]) {
  const clean = [base.replace(/\/+$/, ''), ...parts.map((p) => p.replace(/^\/+|\/+$/g, ''))]
    .filter(Boolean)
    .join('/');
  return clean;
}

// 每个规则只处理一种情况，返回拼接结果或 null（表示不匹配）
const rules = [
  {
    name: 'empty',
    match: (url: string) => !url,
    handle: (url: string) => url
  },
  {
    name: 'alreadyContainsBase',
    match: (url: string, base: string) => url.includes(base),
    handle: (url: string) => url
  },
  {
    name: 'dotRelative',
    match: (url: string) => url.startsWith('./'),
    handle: (url: string) => url
  },
  {
    name: 'absoluteUrl',
    match: (url: string) => ABSOLUTE.test(url),
    handle: (url: string) => url
  },
  {
    name: '.ftgRule',
    match: (url: string, base: string) => /\.ftg(\?|#|$)/i.test(url) && ABSOLUTE.test(base),
    handle: (url: string, base: string) => {
      const needVersion = !/\/version-test(\/|$)/.test(url);
      const prefixed = needVersion ? joinUrl('version-test', url) : url;
      return joinUrl(base, prefixed);
    }
  },
  {
    name: 'httpBase',
    match: (_url: string, base: string) => base.includes('http'),
    handle: (url: string, base: string) => (pattern.test(url) ? url : base + url)
  },
  {
    name: 'replaceVersionTest',
    match: (url: string) => url.includes('version-test'),
    handle: (url: string, base: string) => url.replace('version-test', base)
  }
];

// ======================= 主函数 =======================
export function setMinioUrl(url: string, baseUrl: string): string {
  for (const rule of rules) {
    if (rule.match(url, baseUrl)) {
      return rule.handle(url, baseUrl);
    }
  }
  return url;
}
