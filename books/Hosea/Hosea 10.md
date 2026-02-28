---
type: chapter
book: Hosea 
book_id: 28 
chapter: 10
verses: 15
---
# Hosea 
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
## Chapter 10
[[people/Jacob|Israel]] is a luxuriant vine that puts forth his fruit. According to the abundance of his fruit he has multiplied his altars.  As their land has prospered, they have adorned their sacred stones. ^1

Their heart is divided.  Now they will be found guilty. He will demolish their altars.  He will destroy their sacred stones. ^2

Surely now they will say, "We have no king; for we don't fear Yahweh; and the king, what can he do for us?" ^3

They make promises, swearing falsely in making covenants. Therefore judgment springs up like poisonous weeds in the furrows of the field. ^4

The inhabitants of Samaria will be in terror for the calves of Beth Aven; for its people will mourn over it, Along with its priests who rejoiced over it, for its glory, because it has departed from it. ^5

It also will be carried to Assyria for a present to a great king. Ephraim will receive shame, and Israel will be ashamed of his own counsel. ^6

Samaria and her king float away, like a twig on the water. ^7

The high places also of Aven, the sin of Israel, will be destroyed. The thorn and the thistle will come up on their altars. They will tell the mountains, "Cover us!" and the hills, "Fall on us!" ^8

"Israel, you have sinned from the days of Gibeah. There they remained.  The battle against the children of iniquity doesn't overtake them in Gibeah. ^9

When it is my desire, I will chastise them; and the nations will be gathered against them, when they are bound to their two transgressions. ^10

Ephraim is a trained heifer that loves to thresh; so I will put a yoke on her beautiful neck.  I will set a rider on Ephraim. Judah will plow.  Jacob will break his clods. ^11

Sow to yourselves in righteousness, reap according to kindness. Break up your fallow ground; for it is time to seek Yahweh, until he comes and rains righteousness on you. ^12

You have plowed wickedness.  You have reaped iniquity. You have eaten the fruit of lies, for you trusted in your way, in the multitude of your mighty men. ^13

Therefore a battle roar will arise among your people, and all your fortresses will be destroyed, as Shalman destroyed Beth Arbel in the day of battle.  The mother was dashed in pieces with her children. ^14

So Bethel will do to you because of your great wickedness. At daybreak the king of Israel will be destroyed. ^15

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