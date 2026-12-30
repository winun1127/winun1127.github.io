import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://winun1127.github.io",
  // 이전 사이트에서 공유된 주소를 새 위치로 보냅니다.
  redirects: {
    "/projects": "/#projects",
    "/publications": "/#research",
    "/patents": "/#research",
    "/resume": "/#background",
    "/projects/sensys-qc-automation-agent": "/projects/qc-data-agent/",
    "/projects/snc-gui-a11y-eval-agent": "/projects/accessibility-audit-agent/",
    "/projects/snc-a11y-expert-agent": "/projects/accessibility-audit-agent/",
    "/projects/hyundai-production-plan-ui-poc": "/projects/design-system-ui-agent/",
  },
});
