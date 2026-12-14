// 오프라인 단일 HTML 빌드
// index.html 이 불러오는 ./vendor/three.module.js 를 data: URL 로 넣어
// 인터넷·서버 없이 파일을 더블클릭만 해도 실행되는 dist/game.html 을 만든다.
// 사용: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SPEC = `'./vendor/three.module.js'`;

const html = readFileSync('index.html', 'utf8');
const three = readFileSync('vendor/three.module.js');

if (html.split(SPEC).length !== 2) {
  throw new Error(`index.html 에서 import ${SPEC} 를 정확히 한 번 찾지 못함`);
}

const dataUrl = 'data:text/javascript;base64,' + three.toString('base64');
const out = html.replace(SPEC, `'${dataUrl}'`);

mkdirSync('dist', { recursive: true });
writeFileSync('dist/game.html', out);
console.log(`dist/game.html (${(out.length / 1024 / 1024).toFixed(2)} MB)`);
