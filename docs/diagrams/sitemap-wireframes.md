# Sitemap and low-fidelity wireframes (T3)

## Sitemap
```
/                       → redirects to /kk/, /ru/ or /en/ (browser language, default kk)
/{kk|ru|en}/            Home
├── about/              Journey (school → KBTU → now → future plans)
├── learning/           Learning (this semester + completed subjects by area)
├── projects/           Projects (cards → GitHub)
├── beyond/             Beyond class (bookbinding, reading, volleyball, football)
└── contact/            Contact (GitHub) + #privacy statement
/404.html               Not found (kk + ru + en on one page)
```
Every page: header (name → Home, 6 nav links, ҚАЗ/РУС/ENG switcher) and footer (privacy, source code).

## Desktop (≥ 70 rem / 1120 px)
```
+--------------------------------------------------------------------------+
| Adilkhan Baitursyn   Home Journey Learning Projects Beyond Contact [ҚАЗ|РУС|ENG] |
+--------------------------------------------------------------------------+
|  SOFTWARE ENGINEERING STUDENT · KBTU · ALMATY            (ornament)       |
|  ADILKHAN                                                 .-----.         |
|  BAITURSYN                                               | photo |        |
|  Intro paragraph (serif, large)                          '-----'#        |
|  Outside-class line                                                      |
|  ───────────────────────────── ❦ ─────────────────────────────            |
|  [01 Journey ] [02 Learning ] [03 Projects ] [04 Beyond ]                |
|  [05 Contact ]                                                           |
+--------------------------------------------------------------------------+
| © 2026 …   Privacy statement   Source code                               |
+--------------------------------------------------------------------------+

Inner page (e.g. Journey):
|  01                                                                       |
|  Journey  (h1)                                                            |
|  Lead paragraph                                                           |
|  ───────────── ❦ ─────────────                                            |
|  ◆ School years   | Bilim-Innovation Lyceum / TALDYKORGAN / text          |
|  ◆ 2024 – present | KBTU / ALMATY / text                                  |
|  ◆ Now            | Third year … / KBTU / text                            |
|  [ dark block: Future plans ]                                             |
```

## Mobile (375 px)
```
+---------------------------+
| Adilkhan     [ҚАЗ|РУС|ENG] [Menu] |
| Baitursyn                 |
+---------------------------+
| .---.                     |
| |pic|#                    |
| '---'                     |
| STUDENT · KBTU · ALMATY   |
| ADILKHAN                  |
| BAITURSYN                 |
| Intro …                   |
| ──────── ❦ ────────       |
| [01 Journey        ]      |
| [02 Learning       ]      |
| [03 Projects       ]      |
| [04 Beyond class   ]      |
| [05 Contact        ]      |
| footer                    |
+---------------------------+
Menu opens a dropdown list of the 6 pages (<details>, works without JS).
```
