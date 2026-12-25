"""Open every session page in headless Edge and check how it behaves.

Usage: python course/_tools/test_course.py
"""
import functools, html, http.server, pathlib, re, subprocess, sys, tempfile, threading

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = pathlib.Path(__file__).resolve().parent.parent
SPY = ("<script>window.__errors=[];addEventListener('error',e=>__errors.push(e.message||"
       "('failed: '+(e.target.src||e.target.href))),true);"
       "addEventListener('unhandledrejection',e=>__errors.push(String(e.reason)));</script>")

# Each check runs with d = document and w = window of the page, and returns true or false.
NO_SCROLL = "d.documentElement.scrollWidth <= w.innerWidth"
IMAGES = "[...d.images].every(i => i.complete && i.naturalWidth > 0)"
SELL_UNTIL_EMPTY = """const b = d.querySelectorAll('button.btn-success')[1];
  for (let i = 0; i < 10; i++) { d.querySelectorAll('button.btn-success')[1].click(); }"""
CARDS = "d.querySelectorAll('.product-card').length"
TYPE = "const set = (s, v, ev='input') => { const e = d.querySelector(s); e.value = v; e.dispatchEvent(new w.Event(ev, {bubbles:true})); };"

CHECKS = {
    "Session-01": [("form rejects a negative price",
        "const p = d.querySelector('#price'); p.value = '-1'; return !p.checkValidity();")],
    "Session-02": [("cards sit side by side",
        "const c = d.querySelectorAll('.product-card'); return c[0].offsetTop === c[1].offsetTop && c[0].offsetWidth === 220;")],
    "Session-03": [("Bootstrap loaded", "return w.getComputedStyle(d.querySelector('.row')).display === 'flex';")],
    "Session-04": [("selling milk stops at zero",
        "for (let i = 0; i < 6; i++) w.sellMilk(); return d.querySelector('#milkStock').textContent === '0' && d.querySelector('#salesTotal').textContent === '105' && d.querySelector('#milkButton').disabled;")],
    "Session-05": [("one function sells any product and stops at zero",
        "for (let i = 0; i < 6; i++) w.sellProduct(2); w.sellProduct(1); w.sellProduct(99); return d.querySelector('#stock2').textContent === '0' && d.querySelector('#salesTotal').textContent === '150';")],
    "Session-06": [
        ("four cards from data", f"return {CARDS} === 4;"),
        ("selling stops at zero", SELL_UNTIL_EMPTY + " return d.querySelector('#salesTotal').textContent === '105';"),
        ("search and filter work together",
         TYPE + f"set('#search','ri'); const one = {CARDS} === 1; set('#search',''); set('#filter','low','change'); return one && {CARDS} === 1;")],
    "Session-07": [
        ("add, sell, delete and survive a reload",
         TYPE + f"""set('#name','Sugar'); set('#price','30'); set('#stock','4'); d.querySelector('#productForm').requestSubmit();
         const added = {CARDS} === 5;
         d.querySelector('button.btn-success').click();
         d.querySelector('button.btn-outline-danger').click();
         const saved = JSON.parse(w.localStorage.getItem('supermarket-data'));
         return added && {CARDS} === 4 && saved.products.length === 4 && saved.salesTotal === 45;""")],
    "Session-08": [("products arrive from the request",
        f"return {CARDS} === 4 && d.querySelector('#status').textContent === '';")],
}

def make_handler(folder):
    class Handler(http.server.SimpleHTTPRequestHandler):
        extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}
        def log_message(self, *args):
            pass
        def do_GET(self):
            path = self.path.split("?")[0]
            if path.startswith("/__run/"):
                _, _, session, width, index = path.split("/")
                name, body = CHECKS.get(session, [])[int(index) - 1] if int(index) else ("loads", "return true;")
                kind = "Complete" if int(width) > 0 else "Starter"
                page = f"""<!doctype html><pre id="out">no result</pre>
<iframe style="width:{abs(int(width))}px;height:900px" src="/{session}/Code/{kind}/index.html"></iframe>
<script>localStorage.clear();
const frame = document.querySelector('iframe');
frame.onload = () => setTimeout(() => {{
  const w = frame.contentWindow, d = frame.contentDocument; let ok = false, note = '';
  try {{ ok = (() => {{ {body} }})() && {NO_SCROLL} && {IMAGES}; }} catch (e) {{ note = e.message; }}
  document.querySelector('#out').textContent = 'RESULT ' + (ok && !w.__errors.length) + ' ' + note + ' ' + w.__errors.join(';');
}}, 800);</script>"""
                return self.reply(page)
            file = folder / path.lstrip("/")
            if file.suffix == ".html" and file.exists():
                return self.reply(file.read_text(encoding="utf-8").replace("<head>", "<head>" + SPY, 1))
            if path == "/favicon.ico":
                return self.reply("")
            super().do_GET()
        def reply(self, text):
            data = text.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
    return functools.partial(Handler, directory=str(folder))

server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), make_handler(ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()

def run(session, width, index):
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        url = f"http://127.0.0.1:{server.server_port}/__run/{session}/{width}/{index}"
        out = subprocess.run([EDGE, "--headless", "--disable-gpu", f"--user-data-dir={profile}",
                              "--virtual-time-budget=6000", "--window-size=1300,1000", "--dump-dom", url],
                             capture_output=True, timeout=90).stdout.decode("utf-8", "replace")
    found = re.search(r'<pre id="out">(.*?)</pre>', out, re.S)
    return html.unescape(found.group(1)).strip() if found else "no output"

failed = 0
for session in sorted(CHECKS):
    cases = [("Complete loads at laptop width", 1200, 0), ("Complete loads at phone width", 375, 0),
             ("Starter loads", -1200, 0)]
    cases += [(name, 1200, i) for i, (name, _) in enumerate(CHECKS[session], 1)]
    for label, width, index in cases:
        result = run(session, width, index)
        ok = result.startswith("RESULT true")
        failed += not ok
        print("PASS" if ok else "FAIL", session, label, "" if ok else result)
print("failed:", failed)
sys.exit(1 if failed else 0)
