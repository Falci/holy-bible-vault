---
type: chapter
book: Song of Solomon 
book_id: 22 
chapter: 8
verses: 14
---
# Song of Solomon 
---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```
---
## Chapter 8
Oh that you were like my brother, who sucked the breasts of my mother!  If I found you outside, I would kiss you; yes, and no one would despise me. ^1

I would lead you, bringing you into my mother's house, who would instruct me.  I would have you drink spiced wine, of the juice of my pomegranate. ^2

His left hand would be under my head.  His right hand would embrace me. ^3

I adjure you, daughters of Jerusalem, that you not stir up, nor awaken love, until it so desires.  Friends ^4

Who is this who comes up from the wilderness, leaning on her beloved?  Under the apple tree I aroused you. There your mother conceived you.  There she was in labor and bore you. ^5

Set me as a seal on your heart, as a seal on your arm; for love is strong as death.  Jealousy is as cruel as Sheol. Its flashes are flashes of fire, a very flame of Yahweh. ^6

Many waters can't quench love, neither can floods drown it. If a man would give all the wealth of his house for love, he would be utterly scorned.  Friends ^7

We have a little sister.  She has no breasts.  What shall we do for our sister in the day when she is to be spoken for? ^8

If she is a wall, we will build on her a turret of silver. if she is a door, we will enclose her with boards of cedar. Beloved ^9

I am a wall, and my breasts like towers, then I was in his eyes like one who found peace. ^10

[[people/Solomon|Solomon]] had a vineyard at Baal Hamon.  He leased out the vineyard to keepers.  Each was to bring a thousand shekels of silver for its fruit. ^11

My own vineyard is before me.  The thousand are for you, [[people/Solomon|Solomon]]; two hundred for those who tend its fruit.  Lover ^12

You who dwell in the gardens, with friends in attendance, let me hear your voice!  Beloved ^13

Come away, my beloved!  Be like a gazelle or a young stag on the mountains of spices! ^14

---
```dataviewjs  
const page = dv.current();  
  
// All canon chapters sorted globally  
const chapters = dv.pages('"books"')  
.where(p => p.type === "chapter" && p.book === page.book)  
.sort(p => [p.chapter]);  
  
// Find current index  
const idx = chapters.findIndex(p => p.file.path === page.file.path);  
  
let prev = idx > 0 ? chapters[idx - 1] : null;  
let next = idx < chapters.length - 1 ? chapters[idx + 1] : null;  
  
// Book MOC  
const book = dv.pages('"books"')  
.where(p => p.type === "book" && p.name === page.book)  
.first();  
  
let nav = [];  
  
if (prev) nav.push(dv.fileLink(prev.file.path, false, "← Previous Chapter"));  
if (book) nav.push(dv.fileLink(book.file.path, false, page.book));  
if (next) nav.push(dv.fileLink(next.file.path, false, "Next Chapter →"));  
  
dv.paragraph(nav.join(" | "));
```