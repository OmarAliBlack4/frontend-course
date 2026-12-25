"""Build the Angular sessions (10-18) and check how each app behaves in headless Edge.

Needs one installed Angular project to borrow node_modules from (run `npm install` in any session):
    python course/_tools/test_angular.py <path-to-node_modules>
"""
import http.server, os, pathlib, shutil, subprocess, sys, tempfile, threading
import urllib.error, urllib.request

EDGE = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
ROOT = pathlib.Path(__file__).resolve().parent.parent
MODULES = pathlib.Path(sys.argv[1]).resolve()
WORK = pathlib.Path(tempfile.mkdtemp(prefix="ng-test-"))
API_PORT = 5077
os.environ["NG_CLI_ANALYTICS"] = "false"


def build(folder, name):
    """Copy a project next to a link to node_modules, build it, return the output folder."""
    copy = WORK / name
    shutil.copytree(folder, copy, ignore=shutil.ignore_patterns("node_modules", "dist", ".angular"))
    link = copy / "node_modules"
    subprocess.run(f'mklink /J "{link}" "{MODULES}"', shell=True, capture_output=True, check=True)
    result = subprocess.run(["node", "node_modules/@angular/cli/bin/ng.js", "build", "--configuration", "development"],
                            cwd=copy, capture_output=True, text=True, encoding="utf-8", errors="replace")
    os.rmdir(link)  # removes the link only
    if result.returncode or "WARNING" in result.stdout + result.stderr:
        print(result.stdout[-1500:], result.stderr[-1500:])
        raise SystemExit(f"build problem in {name}")
    return copy / "dist" / "supermarket" / "browser"


# Helpers available inside every check
HELPERS = """
const $ = (s) => d.querySelector(s), $$ = (s) => [...d.querySelectorAll(s)];
const wait = (ms = 250) => new Promise((r) => setTimeout(r, ms));
const set = async (s, v, ev = 'input') => { const e = $(s); e.value = v; e.dispatchEvent(new w.Event(ev, { bubbles: true })); await wait(50); };
const click = async (e) => { (typeof e === 'string' ? $(e) : e).click(); await wait(); };
const link = (text) => $$('a').find((a) => a.textContent.trim() === text);
// waits for something that arrives after a request, then gives it back
const until = async (find) => { for (let i = 0; i < 40 && !find(); i++) await wait(100); return find(); };
const cards = () => $$('article.card').length;
const total = () => $('#salesTotal').textContent.trim();
const sellMilk = () => $$('button.sell')[1];
const sellOut = async () => { for (let i = 0; i < 6; i++) await click(sellMilk()); };
const addSugar = async () => {
  await set('#name', 'Sugar'); await set('#price', '30'); await set('#stock', '4');
  await set('#category', 'Food', 'change');
  await click('button[type=submit]'); await wait();
};
const login = async (who) => {
  await set('#email', who + '@shop.test'); await set('#password', who[0].toUpperCase() + who.slice(1) + '123!');
  await click('button[type=submit]'); await wait();
};
const go = async (path) => { w.history.pushState({}, '', path); w.dispatchEvent(new w.PopStateEvent('popstate')); await wait(); };
"""

LIST = "return cards() === 4;"
SELL = "await sellOut(); return total() === '105' && sellMilk().disabled;"
SEARCH = "await set('#search', 'ri'); const one = cards() === 1; await set('#search', 'zzz'); return one && cards() === 0 && d.body.textContent.includes('No products found');"
DETAILS = "await click(link('Milk')); return w.location.pathname === '/products/2' && $('h2').textContent === 'Milk';"
MISSING = "await go('/products/99'); const a = d.body.textContent.includes('Product not found'); await go('/nope'); return a && d.body.textContent.includes('Page not found');"
INVALID = "await click(link('Add product')); await click('button[type=submit]'); return w.location.pathname === '/products/new' && $$('.text-danger').length >= 2;"
ADD = "await click(link('Add product')); await addSugar(); return w.location.pathname === '/products' && cards() === 5;"
EDIT_DELETE = """await click(await until(() => link('Milk'))); await click(await until(() => link('Edit')));
  const filled = await until(() => $('#name') && $('#name').value === 'Milk');
  await set('#price', '40'); await click('button[type=submit]'); await wait();
  await click(await until(() => link('Milk'))); const edited = await until(() => d.body.textContent.includes('Price: 40'));
  w.confirm = () => true; await click(await until(() => $('#delete'))); await until(() => cards() === 3);
  return filled && edited && cards() === 3;"""

# session -> [(label, start path, script)]
CHECKS = {
    10: [("four products", "/", LIST)],
    11: [("selling stops at zero", "/", SELL), ("search", "/", SEARCH)],
    12: [("selling stops at zero", "/", SELL), ("search", "/", SEARCH)],
    13: [("details page", "/", DETAILS), ("missing product and page", "/", MISSING), ("selling", "/", SELL)],
    14: [("empty form is refused", "/", INVALID), ("add", "/", ADD), ("edit and delete", "/", EDIT_DELETE)],
    15: [("list from the API", "/", LIST), ("selling", "/", SELL), ("empty form is refused", "/", INVALID),
         ("add", "/", ADD), ("edit and delete", "/", EDIT_DELETE), ("details by URL", "/products/2", "return $('h2').textContent === 'Milk';")],
    16: [("list from the API", "/", LIST), ("selling", "/", SELL), ("add", "/", ADD), ("edit and delete", "/", EDIT_DELETE)],
    17: [("guest is sent to login", "/products", "return w.location.pathname === '/login';"),
         ("wrong password", "/login", "await set('#email', 'admin@shop.test'); await set('#password', 'x'); await click('button[type=submit]'); await wait(); return $('.alert').textContent.includes('Wrong email or password');"),
         ("admin can add, edit, delete", "/login", "await login('admin'); await click(link('Add product')); await addSugar(); const added = await until(() => cards() === 5); await click(await until(() => link('Sugar'))); w.confirm = () => true; await click(await until(() => $('#delete'))); await until(() => cards() === 4); return added && cards() === 4;"),
         ("cashier sells but cannot change", "/login", "await login('cashier'); await sellOut(); const sold = total() === '105' && !link('Add product'); await go('/products/new'); const kept = w.location.pathname === '/products'; await click(link('Milk')); return sold && kept && !link('Edit') && !$('#delete');"),
         ("log out", "/login", "await login('admin'); await click('#logout'); await go('/products'); return w.location.pathname === '/login';")],
    18: [("low stock needs login", "/low-stock", "return w.location.pathname === '/login';"),
         ("low stock list sorted", "/login", "await login('cashier'); await click(link('Low stock')); await wait(); return $$('tbody tr td:first-child').map((c) => c.textContent.trim()).join() === 'Pasta';"),
         ("low stock follows sales", "/login", "await login('cashier'); await click(sellMilk()); await click(link('Low stock')); await wait(); return $$('tbody tr td:first-child').map((c) => c.textContent.trim()).join() === 'Milk,Pasta';")],
}

SPY = ("<script>window.__errors=[];addEventListener('error',e=>__errors.push(e.message||'load failed'),true);"
       "addEventListener('unhandledrejection',e=>__errors.push(String(e.reason)));"
       "const _ce=console.error;console.error=(...a)=>{__errors.push(a.join(' '));_ce(...a)};</script>")
current = {"dist": None, "check": None, "result": None}
done = threading.Event()


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".js": "text/javascript"}

    def log_message(self, *args):
        pass

    def reply(self, body, status=200, kind="text/html; charset=utf-8"):
        data = body if isinstance(body, bytes) else body.encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", kind)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def proxy(self):
        length = int(self.headers.get("Content-Length") or 0)
        headers = {k: v for k, v in self.headers.items() if k.lower() in ("authorization", "content-type")}
        request = urllib.request.Request(f"http://127.0.0.1:{API_PORT}{self.path}", method=self.command,
                                         data=self.rfile.read(length) if length else None, headers=headers)
        try:
            with urllib.request.urlopen(request, timeout=10) as response:
                return self.reply(response.read(), response.status, "application/json")
        except urllib.error.HTTPError as error:
            return self.reply(error.read(), error.code, "application/json")

    def do_GET(self):
        path = self.path.split("?")[0]
        if path.startswith("/api/"):
            return self.proxy()
        if path == "/__run":
            start, body = current["check"]
            return self.reply(f"""<!doctype html>
<iframe style="width:1200px;height:900px"></iframe>
<script>sessionStorage.clear(); localStorage.clear();
const frame = document.querySelector('iframe');
frame.onload = () => setTimeout(async () => {{
  const w = frame.contentWindow, d = frame.contentDocument; let ok = false, note = '';
  {HELPERS}
  try {{ ok = await (async () => {{ {body} }})(); }} catch (e) {{ note = e.message; }}
  // failed requests are expected for wrong passwords and missing products
  const errors = w.__errors.filter((e) => !e.includes('HttpErrorResponse'));
  await fetch('/__result', {{ method: 'POST', body: 'RESULT ' + (ok && !errors.length) + ' ' + note + ' ' + errors.join(';') }});
}}, 700);
frame.src = '{start}';</script>""")
        file = pathlib.Path(current["dist"]) / path.lstrip("/")
        if file.is_file() and file.name != "index.html":
            self.directory = current["dist"]
            return super().do_GET()
        page = (pathlib.Path(current["dist"]) / "index.html").read_text(encoding="utf-8")
        return self.reply(page.replace("<head>", "<head>" + SPY, 1))

    def do_POST(self):
        if self.path != "/__result":
            return self.proxy()
        current["result"] = self.rfile.read(int(self.headers["Content-Length"])).decode("utf-8", "replace").strip()
        self.reply("")
        done.set()

    do_PUT = do_DELETE = proxy


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
threading.Thread(target=server.serve_forever, daemon=True).start()


def browse():
    done.clear()
    current["result"] = "no result"
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        # runs in real time until the page reports back, then this Edge is closed
        edge = subprocess.Popen([EDGE, "--headless", "--disable-gpu", f"--user-data-dir={profile}",
                                 "--remote-debugging-port=0", "--window-size=1300,1000",
                                 f"http://127.0.0.1:{server.server_port}/__run"],
                                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        done.wait(60)
        subprocess.run(["taskkill", "/T", "/F", "/PID", str(edge.pid)], capture_output=True)
        edge.wait()
    return current["result"]


failed = 0
for number, cases in CHECKS.items():
    code = ROOT / f"Session-{number:02d}" / "Code"
    build(code / "Starter", f"{number}-starter")
    current["dist"] = str(build(code / "Complete", f"{number}-complete"))
    for label, start, body in cases:
        api = None
        api_file = code / "Complete" / "mock-api" / "server.js"
        if api_file.exists():  # a fresh API for every check
            api = subprocess.Popen(["node", str(api_file)], env={**os.environ, "PORT": str(API_PORT)},
                                   stdout=subprocess.PIPE)
            api.stdout.readline()
        current["check"] = (start, body)
        result = browse()
        if api:
            api.terminate()
            api.wait()
        ok = result.startswith("RESULT true")
        failed += not ok
        print("PASS" if ok else "FAIL", number, label, "" if ok else result, flush=True)
print("failed:", failed)
shutil.rmtree(WORK, ignore_errors=True)
sys.exit(1 if failed else 0)
