#!/usr/bin/env python3
"""Fill GitHub's device-code form, which splits the code across nine fields.

    python3 scripts/authorize_device.py <user_code>

The browser it drives is the Chrome copy the owner is signed in to. It prints
what the page said, never the token.
"""
import json
import sys
import time
import websocket

TAB = "/tmp/cdp_tab.json"


class Page:
    def __init__(self):
        tab = json.load(open(TAB))
        self.ws = websocket.create_connection(tab["webSocketDebuggerUrl"], timeout=30)
        self.n = [0]

    def cmd(self, method, params=None):
        self.n[0] += 1
        msg = {"id": self.n[0], "method": method}
        if params:
            msg["params"] = params
        self.ws.send(json.dumps(msg))
        while True:
            reply = json.loads(self.ws.recv())
            if reply.get("id") == self.n[0]:
                return reply

    def js(self, expression):
        reply = self.cmd("Runtime.evaluate", {"expression": expression, "returnByValue": True,
                                              "awaitPromise": True})
        try:
            return reply["result"]["result"].get("value")
        except Exception:
            return None

    def open(self, url, wait=6):
        self.js("location.href=%r" % url)
        time.sleep(wait)


def fill(page, code):
    """Put one character in each of the nine fields, in order."""
    chars = list(code.replace(" ", ""))
    page.js("""
(() => {
  const ids=[];
  for (let i=0;i<12;i++){ const el=document.getElementById('user-code-'+i); if(el) ids.push(el); }
  window.__ids = ids.map(e=>e.id);
  return ids.length;
})()
""")
    return page.js("""
(() => {
  const ids=window.__ids||[];
  const chars=%r;
  const set=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
  for (const id of ids) {
    const el=document.getElementById(id);
    set.call(el,'');
    el.dispatchEvent(new Event('input',{bubbles:true}));
  }
  chars.forEach((c,i)=>{
    const el=document.getElementById(ids[i]);
    if(!el) return;
    set.call(el,c);
    el.dispatchEvent(new Event('input',{bubbles:true}));
    el.dispatchEvent(new Event('change',{bubbles:true}));
  });
  return ids.map(id=>document.getElementById(id).value).join('');
})()
""" % json.dumps(chars))


def main():
    code = sys.argv[1]
    page = Page()
    page.cmd("Page.enable")
    page.open("https://github.com/login/device")

    if page.js("document.querySelectorAll('input[name=user_code]').length") == 0:
        # the page asks for the code in one field first
        page.js("""
        (() => { const i=document.querySelector('input[name=user_code], #user_code');
          if(!i) return 'none'; i.focus();
          const s=Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set;
          s.call(i,''); i.dispatchEvent(new Event('input',{bubbles:true})); return 'ok'; })()
        """)
        time.sleep(0.3)
        page.cmd("Input.insertText", {"text": code})
        time.sleep(0.8)
        page.js("""
        (() => { const b=[...document.querySelectorAll('button[type=submit],input[type=submit]')]
          .find(x=>/continue/i.test((x.innerText||x.value||''))&&!x.disabled);
          if(b) b.click(); return 'submitted'; })()
        """)
        time.sleep(5)

    print("the fields filled with:", fill(page, code))
    time.sleep(0.5)
    print("the submit:", page.js("""
    (() => { const b=[...document.querySelectorAll('button[type=submit],input[type=submit]')]
      .find(x=>/continue|verify|authorize/i.test((x.innerText||x.value||''))&&!x.disabled);
      if(!b) return 'no enabled submit';
      b.click(); return 'clicked: '+(b.innerText||b.value||'').trim(); })()
    """))
    time.sleep(6)
    print("the page:", page.js("document.title"))
    print("the body:", page.js("document.body.innerText.replace(/\\n+/g,' | ').slice(0,600)"))


if __name__ == "__main__":
    main()
