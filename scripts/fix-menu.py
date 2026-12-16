import re, pathlib

p = pathlib.Path('lotolab-luxury.css')
s = p.read_text(encoding='utf-8')

TOGGLE = """/* Nút 3 gạch mở ngăn kéo menu bên trái */
html body#lotoApp .app.app .menu-toggle,
html body#lotoApp #menuToggle{
  display:flex!important;align-items:center!important;justify-content:center!important;
  flex:0 0 42px!important;width:42px!important;height:42px!important;min-height:42px!important;
  margin:0!important;padding:0!important;
  border:1px solid rgba(212,175,106,.34)!important;border-radius:12px!important;
  background:rgba(212,175,106,.10)!important;color:#e8c987!important;
  font-size:21px!important;line-height:1!important;box-shadow:none!important;
}
html body#lotoApp #menuToggle:hover,
html body#lotoApp #menuToggle:focus-visible,
html body#lotoApp #menuToggle[aria-expanded="true"]{
  background:rgba(212,175,106,.18)!important;border-color:rgba(212,175,106,.5)!important;color:#f5e3b8!important;
}
html body#lotoApp .app.app.drawer-open:before{
  content:""!important;display:block!important;position:fixed!important;inset:0!important;
  background:rgba(3,8,6,.62)!important;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);
  z-index:110!important;
}"""

DRAWER = """/* ---------- Ngăn kéo menu bên trái (3 gạch) ---------- */
html body#lotoApp .app.app .sidebar,
html body#lotoApp .app.app.menu-collapsed .sidebar{
  position:fixed!important;left:max(0px,calc(50% - 260px))!important;right:auto!important;top:0!important;bottom:auto!important;
  transform:translateX(-110%)!important;visibility:hidden!important;opacity:1!important;
  width:min(300px,84vw)!important;max-width:300px!important;height:100dvh!important;
  z-index:120!important;box-sizing:border-box!important;
  padding:18px 14px calc(18px + env(safe-area-inset-bottom))!important;
  background:linear-gradient(170deg,#141f19 0%,#0c1411 100%)!important;
  border:0!important;border-right:1px solid rgba(212,175,106,.24)!important;
  box-shadow:18px 0 50px rgba(0,0,0,.55)!important;
  overflow-x:hidden!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;
  transition:transform .24s ease,visibility .24s ease!important;
}
html body#lotoApp .app.app.drawer-open .sidebar{
  transform:translateX(0)!important;visibility:visible!important;
}
html body#lotoApp .app.app .sidebar .brand,
html body#lotoApp .app.app.menu-collapsed .sidebar .brand{
  display:flex!important;align-items:center!important;gap:10px!important;
  margin:0 0 8px!important;padding:0 6px 14px!important;
  border-bottom:1px solid rgba(212,175,106,.16)!important;
}
html body#lotoApp .app.app .sidebar .brand>div{display:block!important}
html body#lotoApp .app.app .sidebar .brand .brand-logo{width:38px!important;height:38px!important;flex:0 0 38px!important;object-fit:contain!important}
html body#lotoApp .app.app .sidebar .brand b{color:#f5f1e5!important;font-size:16px!important}
html body#lotoApp .app.app .sidebar .brand small{color:#a98c56!important;font-size:10px!important;letter-spacing:1.4px!important}
html body#lotoApp .app.app .sidebar .navlabel,
html body#lotoApp .app.app.menu-collapsed .sidebar .navlabel{
  display:block!important;padding:10px 8px 6px!important;margin:0!important;
  color:#a98c56!important;font-size:10px!important;font-weight:800!important;letter-spacing:1.6px!important;
}
html body#lotoApp .app.app .sidebar .sidebottom,
html body#lotoApp .app.app.menu-collapsed .sidebar .sidebottom{
  display:block!important;position:static!important;left:auto!important;right:auto!important;bottom:auto!important;
  margin:14px 6px 0!important;padding-top:12px!important;
  border-top:1px solid rgba(212,175,106,.14)!important;
  color:#7f9087!important;font-size:11px!important;line-height:1.5!important;
}
html body#lotoApp .app.app .sidebar .nav,
html body#lotoApp .app.app.menu-collapsed .sidebar .nav{
  display:grid!important;grid-template-columns:1fr!important;gap:3px!important;
  max-height:none!important;height:auto!important;
  overflow:visible!important;padding:0!important;margin:0!important;
}
html body#lotoApp .app.app .sidebar .nav button,
html body#lotoApp .app.app.menu-collapsed .sidebar .nav button{
  flex:none!important;width:100%!important;min-width:0!important;height:auto!important;min-height:44px!important;
  display:flex!important;flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:12px!important;
  position:relative;margin:0!important;padding:10px 12px!important;
  background:transparent!important;border:1px solid transparent!important;border-radius:11px!important;
  color:#b9c4bd!important;font-size:14.5px!important;font-weight:600!important;line-height:1.25!important;
  letter-spacing:0;text-align:left!important;white-space:normal!important;
  box-shadow:none!important;
}
html body#lotoApp .app.app .sidebar .nav button i,
html body#lotoApp .app.app.menu-collapsed .sidebar .nav button i{
  display:inline-flex!important;align-items:center!important;justify-content:center!important;
  width:22px!important;font-size:17px!important;line-height:1!important;
  color:inherit!important;flex:0 0 22px!important;font-style:normal;
}
html body#lotoApp .app.app .sidebar .nav button:hover,
html body#lotoApp .app.app .sidebar .nav button:focus-visible{
  color:#e8c987!important;background:rgba(212,175,106,.07)!important;border-color:rgba(212,175,106,.16)!important;
}
html body#lotoApp .app.app .sidebar .nav button.active,
html body#lotoApp .app.app.menu-collapsed .sidebar .nav button.active{
  color:#e8c987!important;background:linear-gradient(90deg,rgba(212,175,106,.18),rgba(212,175,106,.05))!important;
  border-color:rgba(212,175,106,.26)!important;font-weight:700!important;
  box-shadow:inset 3px 0 0 #d4af6a!important;
}
html body#lotoApp .app.app .sidebar .nav button.active:after{display:none!important}"""

# 1. main bottom padding back to normal
old = "padding:0 14px calc(116px + env(safe-area-inset-bottom))!important;"
new = "padding:0 14px calc(28px + env(safe-area-inset-bottom))!important;"
assert s.count(old) == 1, 'main padding'
s = s.replace(old, new)

# 2. hamburger button + drawer backdrop
pat = re.compile(r"html body#lotoApp \.app\.app \.menu-toggle,\nhtml body#lotoApp #menuToggle\{display:none!important\}\nhtml body#lotoApp \.app\.app\.drawer-open:before\{display:none!important\}")
s, n = pat.subn(lambda m: TOGGLE, s, count=1)
assert n == 1, 'toggle block'

# 3. bottom nav -> left drawer
pat = re.compile(r"/\* ---------- Thanh điều hướng dưới ---------- \*/.*?(?=/\* ---------- Lưới & thẻ ---------- \*/)", re.S)
s, n = pat.subn(lambda m: DRAWER + "\n\n", s, count=1)
assert n == 1, 'drawer block'

# 4. toast bottom offset
old = "bottom:calc(86px + env(safe-area-inset-bottom))!important;"
new = "bottom:calc(18px + env(safe-area-inset-bottom))!important;"
assert s.count(old) == 1, 'toast bottom'
s = s.replace(old, new)

# 5. very small screens nav button
old = "html body#lotoApp .app.app .sidebar .nav button{min-width:58px!important;padding:6px 8px!important;font-size:10px!important}\n  html body#lotoApp .app.app .sidebar .nav button i{font-size:17px!important}"
new = "html body#lotoApp .app.app .sidebar .nav button{padding:9px 10px!important;font-size:13.5px!important}\n  html body#lotoApp .app.app .sidebar .nav button i{font-size:16px!important}"
assert s.count(old) == 1, 'small screen'
s = s.replace(old, new)

assert s.count('{') == s.count('}'), 'brace mismatch'
p.write_text(s, encoding='utf-8')
print('patched OK, bytes', len(s.encode('utf-8')))
