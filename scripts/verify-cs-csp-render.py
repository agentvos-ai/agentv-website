from __future__ import annotations

import functools
import http.server
import threading
from pathlib import Path

from playwright.sync_api import sync_playwright

DIST_DIR = Path(r"C:\Users\najee\OneDrive\Documents\Projects\AgentEval website\dist")
SCRATCH_DIR = Path(
    r"C:\Users\najee\.gemini\antigravity\brain\d886d551-381f-49e8-8279-63575b7ce28a\scratch"
)
PROD_CSP = (
    "default-src 'self'; "
    "script-src 'self' https://www.googletagmanager.com https://www.google-analytics.com "
    "https://www.clarity.ms https://scripts.clarity.ms https://cloud.umami.is "
    "https://plausible.io https://app.cal.com https://cal.com; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://app.cal.com https://cal.com; "
    "font-src 'self' https://fonts.gstatic.com data:; "
    "img-src 'self' data: https://www.google-analytics.com https://*.clarity.ms https://cal.com https://app.cal.com; "
    "connect-src 'self' https://www.google-analytics.com https://*.clarity.ms https://cloud.umami.is https://plausible.io https://app.cal.com https://cal.com; "
    "frame-src https://cal.com https://app.cal.com; "
    "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';"
)


class CspHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self) -> None:
        self.send_header("Content-Security-Policy", PROD_CSP)
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def log_message(self, format: str, *args: object) -> None:
        pass


def main() -> None:
    handler = functools.partial(CspHandler, directory=str(DIST_DIR))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={"width": 1440, "height": 900})
            for slug, shot_name in [
                ("cs1-financial-services-case-study.html", "verify-cs1-csp.png"),
                ("cs4-multi-model-statistical-case-study.html", "verify-cs4-csp.png"),
            ]:
                page = context.new_page()
                errors: list[str] = []
                failed_local: list[str] = []
                page.on(
                    "console",
                    lambda msg, errs=errors: (
                        errs.append(msg.text) if msg.type == "error" else None
                    ),
                )
                page.on("pageerror", lambda exc, errs=errors: errs.append(str(exc)))
                page.on(
                    "response",
                    lambda res, fl=failed_local: (
                        fl.append(f"{res.status} {res.url}")
                        if res.url.startswith(f"http://127.0.0.1:{port}")
                        and res.status >= 400
                        else None
                    ),
                )
                page.goto(
                    f"http://127.0.0.1:{port}/documents/{slug}", wait_until="load"
                )
                page.wait_for_timeout(1000)
                shot_path = SCRATCH_DIR / shot_name
                page.screenshot(path=str(shot_path))
                print(
                    f"{slug}: console_errors={len(errors)}, failed_local={len(failed_local)}"
                )
                assert not errors, f"Console/CSP errors on {slug}: {errors}"
                assert not failed_local, (
                    f"Failed local requests on {slug}: {failed_local}"
                )
                page.close()
            context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == "__main__":
    main()
