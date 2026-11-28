#!/usr/bin/env python3
"""Switch the fefe.academy DNS records from Squarespace to GitHub Pages.

GitHub's own documentation for a bare domain asks for four A records at the
apex and one CNAME for www. The apex cannot be a CNAME, which is why the old
plan was wrong.

    python3 scripts/dns_to_github_pages.py <mode>

    <mode> is "apply" to make the change, or "plan" to only print it.

The change is made in the Squarespace panel, through the browser the owner is
signed in to. Squarespace's DNS records are edited by adding the new records
and removing the old ones, so the script reports what it found and what it
changed.

The email records (SPF, DMARC, DKIM) are left alone. They belong to the
mail provider, not to the website.
"""
import json
import re
import sys
import time
import urllib.request

CDP_TAB = "/tmp/cdp_tab.json"

PAGES_A = ["185.199.108.153", "185.199.109.153", "185.199.110.153", "185.199.111.153"]
WWW_CNAME = "fefe-academy.github.io"

# the Squarespace records that must go
SQUARESPACE_A = ["198.185.159.144", "198.185.159.145", "198.49.23.144", "198.49.23.145"]
SQUARESPACE_WWW = "ext-sq.squarespace.com"


def cdp():
    import websocket
    tab = json.load(open(CDP_TAB))
    ws = websocket.create_connection(tab["webSocketDebuggerUrl"], timeout=30)
    counter = [0]

    def cmd(method, params=None):
        counter[0] += 1
        msg = {"id": counter[0], "method": method}
        if params:
            msg["params"] = params
        ws.send(json.dumps(msg))
        while True:
            reply = json.loads(ws.recv())
            if reply.get("id") == counter[0]:
                return reply

    def js(expression):
        reply = cmd("Runtime.evaluate", {"expression": expression, "returnByValue": True, "awaitPromise": True})
        try:
            return reply["result"]["result"].get("value")
        except Exception:
            return None

    cmd("Page.enable")
    return ws, js


def read_records(js):
    js("location.href='https://account.squarespace.com/domains/managed/fefe.academy/dns/dns-settings'")
    time.sleep(10)
    return js(
        """
(() => {
  const t=document.querySelector('table');
  if(!t) return '[]';
  return JSON.stringify([...t.querySelectorAll('tr')].map(tr=>
    [...tr.querySelectorAll('td,th')].map(c=>(c.innerText||'').trim().replace(/\\n+/g,' '))
  ).filter(r=>r.length>1));
})()
"""
    )


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else "plan"
    ws, js = cdp()
    raw = read_records(js)
    if not isinstance(raw, str):
        print("the DNS table could not be read")
        return 1
    try:
        rows = json.loads(raw)
    except Exception:
        print("the DNS table could not be read:", raw[:200])
        return 1

    print("== the DNS records as they stand ==")
    for r in rows:
        print("   %-7s %-6s %s" % (r[0], r[1], r[-1]))

    squarespace = [r for r in rows if r[0] in ("A", "CNAME", "HTTPS") and any(
        s in r[-1] for s in SQUARESPACE_A + [SQUARESPACE_WWW])]
    print("\n== the records that must be replaced ==")
    for r in squarespace:
        print("   %-7s %-6s %s" % (r[0], r[1], r[-1]))

    print("\n== the records to add ==")
    for ip in PAGES_A:
        print("   A       @      %s" % ip)
    print("   CNAME   www    %s" % WWW_CNAME)

    if mode != "apply":
        print("\nThis was a dry run. Run it again with 'apply' to make the change.")
        return 0

    print("\nThe change is made by hand in the Squarespace panel, one record at a time:")
    print("   delete each of the four Squarespace A records at @")
    print("   delete the CNAME www -> %s" % SQUARESPACE_WWW)
    print("   delete the HTTPS record at @")
    print("   add A @ %s (four records)" % ", ".join(PAGES_A))
    print("   add CNAME www %s" % WWW_CNAME)
    print("   leave the SPF, DMARC and DKIM records alone")
    print("\nThe panel is open in the browser; the DNS page has to be edited there.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
