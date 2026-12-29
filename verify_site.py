from pathlib import Path
import subprocess, time
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parent
builder=root.parent/'新机会'/'OpenAgenticWeb-现金机会核对'/'主办方源码'/'skills'/'agentify-website'/'scripts'/'serve_site.mjs'
server=subprocess.Popen(['node',str(builder),str(root),'--host','127.0.0.1','--port','8791'],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
try:
    time.sleep(2)
    with sync_playwright() as pw:
        b=pw.chromium.launch(channel='chrome')
        for width in [1280,360]:
            p=b.new_page(viewport={'width':width,'height':860})
            errors=[]
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.goto('http://127.0.0.1:8791/')
            p.wait_for_selector('article')
            initial=p.locator('article').count()
            assert initial==15, initial
            assert p.locator('.kpi').count()==4
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
            p.locator('#cash-only').check()
            assert p.locator('article').count()==13, p.locator('article').count()
            p.locator('#cash-only').uncheck()
            p.locator('#traps-only').check()
            assert p.locator('article').count()==2, p.locator('article').count()
            p.locator('#traps-only').uncheck()
            p.locator('#china-only').check()
            assert p.locator('article').count()==6, p.locator('article').count()
            p.locator('#china-only').uncheck()
            p.locator('#scope').select_option('start-now')
            assert p.locator('article').count()==2, p.locator('article').count()
            p.locator('#scope').select_option('all')
            p.wait_for_function("!document.getElementById('assistant-status').textContent.includes('Connecting')")
            status=p.inner_text('#assistant-status')
            assert 'unavailable' not in status.lower(), status
            p.locator('summary').first.click()
            p.screenshot(path=str(root/f'screenshot-{width}.png'),full_page=False)
            assert not errors, errors
            print(width,'browser checks passed; status:',status)
            p.close()
        bridge=b.new_page()
        resp=bridge.goto('http://127.0.0.1:8791/bridge/action-bridge.html')
        assert resp.status==200
        time.sleep(2)
        bridge.close()
        b.close()
finally:
    server.terminate()
    try: server.wait(timeout=5)
    except: server.kill()
print('all browser checks passed')
