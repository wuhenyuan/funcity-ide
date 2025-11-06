/* eslint-disable */
const pattern = /(data:image)|(http[s]?:\/\/)/;

const ABSOLUTE = /^https?:\/\//i;
function joinUrl(base: string, ...parts: string[]) {
    const clean = [base.replace(/\/+$/, ''), ...parts.map(p => p.replace(/^\/+|\/+$/g, ''))]
        .filter(Boolean)
        .join('/');
    return clean;
}
// minio资源域名公共拼接方法
export const setMinioUrl = (url: string, baseUrl: string): string => {

    if (!url) return url; // 若为空(null/undefined)直接返回不做判断操作
    if (url.includes(baseUrl)) return url; // 若为空(null/undefined)直接返回不做判断操作
    if (url && url.slice(0, 2) === './') return url;
    if (ABSOLUTE.test(url)) return url;
    const isHttpBase = !!baseUrl && ABSOLUTE.test(baseUrl);
    if (url.includes('ftg') && isHttpBase) {
        const needVersion = !/\/version-test(\/|$)/.test(url);
        const prefixed = needVersion ? joinUrl('version-test', url) : url;
        return joinUrl(baseUrl!, prefixed);
    }

    if (baseUrl.includes('http')) {
        return pattern.test(url) ? url : baseUrl + url;
    }
    if (url.includes('version-test')) {
        return url.replace('version-test', baseUrl);
    }
    return url;
};