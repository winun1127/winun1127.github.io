# winun1127.github.io

Personal portfolio of SeungEon Cha — built with Next.js (static export) and shadcn/ui, deployed to GitHub Pages on every push to `main`.

## Editing content

All content lives in `lib/data/`:

| File | Content |
| --- | --- |
| `projects.ts` | Projects (`featured: n` puts it on the home page, in order) |
| `publications.ts` | Papers and reports |
| `patents.ts` | Patent applications |
| `cv.ts` | Education, experience, awards, skills |
| `interests.ts` | Interest badges on the home page |

Images go in `public/images/{projects,publications,patents}/` and are referenced by path from the data files. The resume PDF is `public/resume.pdf`.

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static site in ./out
```
