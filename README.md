# XINZUI.LABS

Frontend static GitHub Pages: https://raisproject17.github.io/xinzui-labs/
Frontend Vercel: https://xinzui-labs.vercel.app/xinzui-labs/

API, login, payment, Panel Admin API, dan SIS tetap Cloudflare Worker
`https://portal.weare.web.id`. Domain user belum dicutover; frontend
Worker tetap hidup sebagai fallback sampai parity Vercel/Pages + tes HP lulus.

Build dari source Worker:

```bash
python3 ~/workspace/xinzui-labs-cloudflare/tools/build-github-pages.py
```
