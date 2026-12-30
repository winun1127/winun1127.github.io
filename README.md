# winun1127.github.io

차승언(SeungEon Cha)의 포트폴리오. Astro로 만든 정적 사이트이며 `main`에 푸시하면 GitHub Pages로 배포됩니다.

## 내용 고치기

| 파일 | 내용 |
| --- | --- |
| `src/lib/projects.ts` | 대표 프로젝트 3건과 상세 페이지가 있는 그 밖의 프로젝트 |
| `src/lib/profile.ts` | 소개, 기타 프로젝트, 논문, 특허, 기술, 학력, 수상 |

모든 문구는 `{ ko, en }` 쌍입니다. 한국어는 `/`, 영어는 `/en/`에 나옵니다.
화면 이미지는 `src/assets/`에 두며, 고객사 데이터는 흐림 처리한 것만 씁니다.

## 실행

Node 22.23.4 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:4321
npm run check    # 타입 검사
npm run build    # ./dist
```
