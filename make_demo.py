import os
import json
import subprocess
import time
import wave
from pathlib import Path

from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent
WORK = Path(__import__("os").environ.get("TEMP", "/tmp")) / "award-ledger-demo-work"
WORK.mkdir(parents=True, exist_ok=True)
URL = "https://2776709994.github.io/award-ledger/"
PROXY = {"server": "http://127.0.0.1:7897"}
API_KEY = os.environ["DASHSCOPE_API_KEY"]
FONT_B = r"C:\Windows\Fonts\arialbd.ttf"
FONT_R = r"C:\Windows\Fonts\arial.ttf"

SEGMENTS = [
    {
        "kind": "slide",
        "kicker": "OPEN AGENTIC WEB CHALLENGE",
        "title": "Award Ledger",
        "lead": "Verified cash prizes, not inflated directory headlines.",
        "cards": [
            ("Public & static", "Runs on GitHub Pages with the official browser runtime"),
            ("Grounded tools", "Models call read-only ledger tools for verified facts"),
            ("Cross-site bridge", "Other agent sites can query the public ledger"),
        ],
        "cap": "Award Ledger — an open agentic website separating verified cash from prize headlines",
        "tts": "Award Ledger is an open agentic website built for the Open Agentic Web Challenge. Directory badges often inflate prizes with service credits, or hide country and student restrictions. Award Ledger publishes verified cash facts for people and for other agents.",
        "weights": [1],
    },
    {
        "kind": "shots",
        "shots": ["cards_default.png", "cards_scrolled.png", "cards_cashonly.png"],
        "caps": [
            "Verified challenge cards: $93 verified cash vs $33,001 advertised for ForgeHacks.",
            "Every card links organizer rules and shows non-cash credit and eligibility notes.",
            "Filter to Verified cash pools only to hide credit-only prize pools.",
        ],
        "tts": "This is the public site hosted on GitHub Pages. The top cards show the gap between verified cash and the advertised headline. ForgeHacks advertises over thirty three thousand dollars, but its official prize table pays only ninety three dollars in cash. Zyrelyx advertises fifteen thousand dollars in cash, yet its rules allocate only API credits. Use the verified cash filter to compare real cash pools.",
        "weights": [0.36, 0.3, 0.34],
    },
    {
        "kind": "shots",
        "shots": ["settings_masked.png", "model_running.png", "model_answer.png"],
        "caps": [
            "BYOK setup: the API key input is password-masked and sent only to the model router.",
            "Live question on the public site: the agent calls read-only website tools.",
            "Completed real model answer: grounded $93 vs $33,001 facts with official rules link.",
        ],
        "tts": "The agent runs directly in the browser using the official Cognizant runtime and network definition. We configure an OpenAI compatible model in settings. The key stays masked, and testing confirmed it is sent only to the chosen model router, never embedded in the page or public manifest. Now we ask a live question. The model calls the website's read only ledger tools and answers with verified cash and the official rules link.",
        "weights": [0.27, 0.2, 0.53],
    },
    {
        "kind": "code",
        "kicker": "PUBLIC INTEROPERABILITY FILES",
        "title": "Discoverable & callable by other agents",
        "left_title": "agent-manifest.json (public HTTPS)",
        "left_code": '{\n  "brand": "Award Ledger",\n  "deployment": { "mode": "static" },\n  "networks": [{ "name": "awards",\n    "front_man": "award_reader" }],\n  "actions": { "agentTools": [\n    "list_challenges", "get_challenge" ] }\n}',
        "right_title": "Cross-site bridge shares reads",
        "right_lines": [
            "bridge/action-bridge.html — public HTTPS 200",
            "bridge/bridge-actions.js — read-only tools",
            "callerOrigins: ['*'] for public facts only",
            "Access-Control-Allow-Origin: * verified",
            "Visitor keys stay in localStorage only",
        ],
        "cap": "Other agentic websites can query Award Ledger's public read tools via the bridge",
        "tts": "Other agent websites can also call this ledger's public read actions through its cross-origin action bridge. And every manifest, resolved network file and runtime asset is served publicly over HTTPS, conforming to the open agentic web specification.",
        "weights": [1],
    },
    {
        "kind": "slide",
        "kicker": "OPEN SOURCE · APACHE 2.0",
        "title": "Try Award Ledger",
        "lead": "Explore the live site and inspect the source.",
        "cards": [
            ("Live site", "https://2776709994.github.io/award-ledger/"),
            ("Source code", "https://github.com/2776709994/award-ledger"),
            ("Public files", "agent-manifest.json · awards.network.json · bridge/"),
        ],
        "cap": "Live on GitHub Pages · Apache 2.0 open source",
        "tts": "Try the live site and inspect the Apache licensed source code at the links shown.",
        "weights": [1],
    },
]

SLIDE_CSS = """
*{box-sizing:border-box}body{margin:0;width:1280px;height:720px;padding:48px 70px 130px;background:radial-gradient(circle at 80% 15%,#d8efe3,#f5f3eb 55%);color:#172923;font-family:Segoe UI,Arial,sans-serif}
.k{font:bold 18px Consolas,monospace;letter-spacing:3px;color:#14573b;margin-bottom:18px}
h1{font:900 64px Georgia,serif;margin:0 0 14px;letter-spacing:-2px}
h2{font:900 40px Georgia,serif;margin:0 0 24px;letter-spacing:-1px}
.lead{font-size:29px;color:#2b4c3e;margin:0 0 32px}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.c{background:#fffefa;border:1px solid #bfd4c7;border-radius:16px;padding:22px}
.c b{display:block;font-size:23px;color:#14573b;margin-bottom:10px}
.c span{font-size:20px;line-height:1.4;color:#263b32;word-break:break-word}
.cols{display:grid;grid-template-columns:1fr 1.15fr;gap:22px}
.box{background:#0f241a;color:#e7f5ec;border-radius:16px;padding:20px 22px}
.box.r{background:#fffefa;color:#172923;border:1px solid #bfd4c7}
.box small{display:block;font:bold 17px Consolas,monospace;color:#2c6e4c;margin-bottom:10px}
.box pre{margin:0;font:18px/1.42 Consolas,monospace;white-space:pre-wrap}
.box ul{margin:0;padding-left:22px;font-size:19px;line-height:1.65}
"""


def compose_caption(shot_path, out_path, caption):
    shot = Image.open(shot_path).convert("RGB")
    # fit screenshot into 1280x600 preserving ratio (center on dark green)
    canvas = Image.new("RGB", (1280, 720), (16, 41, 29))
    ratio = min(1200 / shot.width, 590 / shot.height, 1.35)
    nw, nh = int(shot.width * ratio), int(shot.height * ratio)
    resized = shot.resize((nw, nh), Image.LANCZOS)
    canvas.paste(resized, ((1280 - nw) // 2, (600 - nh) // 2))
    d = ImageDraw.Draw(canvas)
    d.rectangle((0, 600, 1280, 604), fill=(20, 110, 74))
    font = ImageFont.truetype(FONT_B, 26)
    words = caption.split()
    lines, cur = [], ""
    for w in words:
        if len(cur) + len(w) + 1 > 72:
            lines.append(cur)
            cur = w
        else:
            cur = (cur + " " + w).strip()
    if cur:
        lines.append(cur)
    y = 622 if len(lines) > 1 else 646
    for ln in lines[:2]:
        tw = d.textlength(ln, font=font)
        d.text(((1280 - tw) / 2, y), ln, font=font, fill=(242, 248, 244))
        y += 38
    canvas.save(out_path)


def render_slide_imgs():
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel="chrome")
        p = b.new_page(viewport={"width": 1280, "height": 720})
        for i, s in enumerate(SEGMENTS):
            if s["kind"] == "slide":
                cards = "".join(f'<div class="c"><b>{a}</b><span>{c}</span></div>' for a, c in s["cards"])
                html = f'<!doctype html><meta charset="utf-8"><style>{SLIDE_CSS}</style><body><div class="k">{s["kicker"]}</div><h1>{s["title"]}</h1><p class="lead">{s["lead"]}</p><div class="grid">{cards}</div></body>'
            elif s["kind"] == "code":
                ul = "".join(f"<li>{x}</li>" for x in s["right_lines"])
                html = f'<!doctype html><meta charset="utf-8"><style>{SLIDE_CSS}</style><body><div class="k">{s["kicker"]}</div><h2>{s["title"]}</h2><div class="cols"><div class="box"><small>{s["left_title"]}</small><pre>{s["left_code"]}</pre></div><div class="box r"><small>Interoperability verified</small><ul>{ul}</ul></div></div></body>'
            else:
                continue
            hp = WORK / f"slide_{i}.html"
            hp.write_text(html, encoding="utf-8")
            p.goto(hp.as_uri())
            p.screenshot(path=str(WORK / f"raw_slide_{i}.png"))
            compose_caption(WORK / f"raw_slide_{i}.png", WORK / f"final_{i}_0.png", s["cap"])
        b.close()


def capture_live():
    with sync_playwright() as pw:
        b = pw.chromium.launch(channel="chrome", proxy=PROXY)
        ctx = b.new_context(viewport={"width": 1280, "height": 900})
        p = ctx.new_page()
        p.goto(URL, wait_until="domcontentloaded", timeout=60000)
        p.wait_for_selector("#agent-app #ns-key", state="attached", timeout=60000)
        p.locator('article details summary').first.click()
        p.locator('.board').screenshot(path=str(WORK / "el_cards_default.png"))
        p.locator('article details summary').first.evaluate('d=>d.open=false')
        p.locator('.board').screenshot(path=str(WORK / "el_cards_scrolled.png"))
        p.locator('#cash-only').check()
        p.locator('.board').screenshot(path=str(WORK / "el_cards_cashonly.png"))
        p.locator('#cash-only').uncheck()

        p.evaluate("document.querySelector('details.ns-settings-advanced').open=true")
        p.locator('#ns-key').fill(API_KEY)
        p.locator('#ns-model').fill('qwen-flash')
        p.locator('#ns-router').fill('https://dashscope.aliyuncs.com/compatible-mode/v1')
        p.wait_for_timeout(500)
        # capture only the settings body element (compact, no blank scroll gaps)
        p.locator('.ns-settings-body').screenshot(path=str(WORK / "el_settings_masked.png"))
        p.locator('#ns-apply').evaluate('el=>el.click()')
        time.sleep(6)
        p.evaluate("document.querySelector('details.ns-settings').open=false")
        q = "How much verified cash does ForgeHacks December 2026 have compared with its advertised headline, and what is the main reason for the difference? Cite the official rules link."
        p.locator('#ns-input').evaluate('(el,v)=>{el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}))}', q)
        p.locator('#ns-input').press('Enter')
        # open Developer log toggle to capture tool activity cleanly after finish
        time.sleep(2)
        for _ in range(50):
            time.sleep(1.5)
            active = p.evaluate("document.querySelector('#agent-app .ns-inputbar')?.getAttribute('data-turn-active')")
            if active == 'false':
                break
        time.sleep(3)
        # chat panel element screenshot: find container holding bubbles
        sel = p.evaluate("""(()=>{
          const inp=document.querySelector('#ns-input');
          let el=inp; for(let i=0;i<6&&el;i++){el=el.parentElement; if(el && el.innerText.includes('Website') && el.getBoundingClientRect().height<760) break;}
          return el ? (el.id ? '#'+el.id : '.ns-chat-capture') : null;
        })()""")
        if sel and sel.startswith('.'):
            p.evaluate("document.querySelector('#ns-input').closest('div').parentElement.classList.add('ns-chat-capture')")
        chat_loc = p.locator('#agent-app').locator('xpath=..')  # fallback full card
        # capture just messages area + header by locating element containing question bubble with smallest size
        box = p.evaluate("""(()=>{
          const all=Array.from(document.querySelectorAll('#agent-app div, #agent-app section'));
          const cand=all.filter(e=>e.innerText.includes('ForgeHacks') && e.innerText.includes('Official') && !e.innerText.includes('AGENTS WORKING'));
          cand.sort((a,b)=>a.getBoundingClientRect().height-b.getBoundingClientRect().height);
          if(!cand.length) return null;
          const r=cand[0].getBoundingClientRect();
          return {x:r.x,y:r.y,width:r.width,height:Math.min(r.height,600)};
        })()""")
        if box and box['width']>300:
            clip={'x':max(0,box['x']-8),'y':max(0,box['y']-90),'width':min(1280,box['width']+16),'height':min(720,max(260,box['height']+100))}
            p.screenshot(path=str(WORK / "el_model_answer.png"), clip=clip)
        else:
            p.locator('#agent-app').screenshot(path=str(WORK / "el_model_answer.png"))
        # for tool activity shot: screenshot page log area or agent working status region; use trace/log section if visible, else reuse clean chat region scrolled to show top of answer
        box2 = p.evaluate("""(()=>{
          const all=Array.from(document.querySelectorAll('#agent-app div'));
          const cand=all.filter(e=>e.innerText.includes('qwen-flash') && e.innerText.includes('website_list_challenges'));
          cand.sort((a,b)=>a.getBoundingClientRect().height-b.getBoundingClientRect().height);
          if(!cand.length) return null;
          const r=cand[0].getBoundingClientRect();
          return {x:r.x,y:r.y,width:r.width,height:Math.min(r.height,600)};
        })()""")
        if box2 and box2['width']>300:
            clip={'x':max(0,box2['x']-8),'y':max(0,box2['y']-20),'width':min(1280,box2['width']+16),'height':min(720,box2['height']+40)}
            p.screenshot(path=str(WORK / "el_model_running.png"), clip=clip)
        else:
            # capture agent working-for-you + model badge header region
            r = p.locator('#agent-app').bounding_box()
            clip={'x':r['x'],'y':max(0,r['y']-40),'width':min(1280,r['width']),'height':300}
            p.screenshot(path=str(WORK / "el_model_running.png"), clip=clip)
        ctx.close()
        b.close()
    mapping = {
        "cards_default.png": "el_cards_default.png",
        "cards_scrolled.png": "el_cards_scrolled.png",
        "cards_cashonly.png": "el_cards_cashonly.png",
        "settings_masked.png": "el_settings_masked.png",
        "model_running.png": "el_model_running.png",
        "model_answer.png": "el_model_answer.png",
    }
    for seg_i, s in enumerate(SEGMENTS):
        for k, name in enumerate(s.get("shots", [])):
            raw = WORK / mapping[name]
            compose_caption(raw, WORK / f"final_{seg_i}_{k}.png", s["caps"][k])


def tts_all():
    lines = ["Add-Type -AssemblyName System.Speech", "$s = New-Object System.Speech.Synthesis.SpeechSynthesizer", "$s.SelectVoice('Microsoft Zira Desktop')", "$s.Rate = 0", "$s.Volume = 100"]
    for i, s in enumerate(SEGMENTS):
        txt = WORK / f"tts_{i}.txt"
        txt.write_text(s["tts"], encoding="utf-8")
        lines.append(f"$s.SetOutputToWaveFile('{WORK / f'tts_{i}.wav'}')")
        lines.append(f"$s.Speak([System.IO.File]::ReadAllText('{txt}'))")
    lines.append("$s.Dispose()")
    ps1 = WORK / "tts.ps1"
    ps1.write_text("\n".join(lines), encoding="utf-8")
    subprocess.run(["powershell.exe", "-NoProfile", "-File", str(ps1)], check=True)


def wav_sec(i):
    with wave.open(str(WORK / f"tts_{i}.wav"), "rb") as w:
        return w.getnframes() / w.getframerate()


def build_video():
    parts = []
    for i, s in enumerate(SEGMENTS):
        d = wav_sec(i) + 0.5
        # build video-only concat of image clips for this segment
        sub_clips = []
        w = s["weights"]
        for k, weight in enumerate(w):
            dt = d * weight
            img = WORK / f"final_{i}_{k}.png"
            sub = WORK / f"sub_{i}_{k}.mp4"
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-loop", "1", "-framerate", "25", "-i", str(img), "-t", f"{dt:.3f}", "-vf", "scale=1280:720,format=yuv420p", "-r", "25", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", str(sub)], check=True)
            sub_clips.append(sub)
        clst = WORK / f"c_{i}.txt"
        clst.write_text("\n".join("file '" + str(p).replace("\\", "/") + "'" for p in sub_clips), encoding="utf-8")
        vpart = WORK / f"v_{i}.mp4"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(clst), "-c", "copy", str(vpart)], check=True)
        seg = WORK / f"seg_{i}.mp4"
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(vpart), "-i", str(WORK / f"tts_{i}.wav"), "-t", f"{d:.3f}", "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-af", "apad", str(seg)], check=True)
        parts.append(seg)
        print(f"seg {i} {d:.2f}s built", flush=True)
    lst = WORK / "all.txt"
    lst.write_text("\n".join("file '" + str(p).replace("\\", "/") + "'" for p in parts), encoding="utf-8")
    out = ROOT / "Award-Ledger-Demo.mp4"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-c:v", "libx264", "-preset", "fast", "-crf", "20", "-pix_fmt", "yuv420p", "-r", "25", "-c:a", "aac", "-b:a", "160k", "-ar", "48000", "-movflags", "+faststart", str(out)], check=True)
    info = subprocess.run(["ffmpeg", "-i", str(out), "-hide_banner"], capture_output=True, text=True).stderr
    for l in info.splitlines():
        if "Duration" in l:
            print(l.strip(), flush=True)
    print("WROTE", out, out.stat().st_size, flush=True)


if __name__ == "__main__":
    render_slide_imgs()
    tts_all()
    capture_live()
    build_video()
