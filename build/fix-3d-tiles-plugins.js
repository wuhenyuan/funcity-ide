import fs from 'node:fs';
import path from 'node:path';

export default function fixTilesPlugins() {
  const pkgRoot = path.resolve(process.cwd(), 'node_modules/3d-tiles-renderer');
  const threeDir = path.join(pkgRoot, 'three', 'plugins');
  const coreDir = path.join(pkgRoot, 'core', 'plugins');

  // 优先 three，没有就 core；两个都没有就让构建按原样报错（提示版本太老）
  const targetDir = fs.existsSync(threeDir) ? threeDir : fs.existsSync(coreDir) ? coreDir : null;

  // 若 package.json 已导出 ./plugins（import 指向 ESM），优先用它
  let exportedFile = null;
  try {
    const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'));
    const rel = pkg?.exports?.['./plugins']?.import; // 例如 ./build/index.plugins.js
    if (rel) {
      const abs = path.join(pkgRoot, rel);
      if (fs.existsSync(abs)) exportedFile = abs;
    }
  } catch {}

  const base = '3d-tiles-renderer/plugins';

  const pick = (tail) => {
    if (
      exportedFile &&
      (tail === '' || tail === 'index' || tail === 'index.js' || tail === 'index.mjs')
    ) {
      return exportedFile;
    }
    if (!targetDir) return null;
    const cands = [
      path.join(targetDir, tail),
      path.join(targetDir, `${tail}.js`),
      path.join(targetDir, `${tail}.mjs`),
      path.join(targetDir, tail, 'index.js'),
      path.join(targetDir, tail, 'index.mjs')
    ];
    return cands.find(fs.existsSync) || null;
  };

  return {
    name: 'fix-tiles-plugins',
    resolveId(source /*, importer */) {
      // 匹配：plugins、plugins.js、plugins/<子路径>
      if (source === `${base}` || source === `${base}.js`) {
        const file = pick('index');
        return file || null; // 返回绝对文件路径 → 绕过 exports
      }
      if (source.startsWith(`${base}/`)) {
        const tail = source.slice(base.length + 1);
        const file = pick(tail);
        return file || null; // 同上
      }
      return null;
    }
  };
}
