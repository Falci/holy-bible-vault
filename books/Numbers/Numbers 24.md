---
type: chapter
book: Numbers 
book_id: 4 
chapter: 24
verses: 25
---
# Numbers 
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
## Chapter 24
When [[people/Balaam|Balaam]] saw that it pleased Yahweh to bless Israel, he didn't go, as at the other times, to meet with enchantments, but he set his face toward the wilderness. ^1

[[people/Balaam|Balaam]] lifted up his eyes, and he saw Israel dwelling according to their tribes; and the Spirit of [[people/YHVH|God]] came on him. ^2

He took up his parable, and said, [[people/Balaam|Balaam]] the son of [[people/Beor_2|Beor]] says, the man whose eye was closed says; ^3

he says, who hears the words of [[people/YHVH|God]], who sees the vision of the [[people/YHVH|Almighty]], falling down, and having his eyes open: ^4

How goodly are your tents, Jacob, and your tents, Israel! ^5

As valleys they are spread forth, as gardens by the riverside, as aloes which Yahweh has planted, as cedar trees beside the waters. ^6

Water shall flow from his buckets.  His seed shall be in many waters.  His king shall be higher than [[people/Agag|Agag]]. His kingdom shall be exalted. ^7

[[people/YHVH|God]] brings him out of Egypt.  He has as it were the strength of the wild ox.  He shall eat up the nations his adversaries, shall break their bones in pieces, and pierce them with his arrows. ^8

He couched, he lay down as a lion, as a lioness; who shall rouse him up?  Everyone who blesses you is blessed. Everyone who curses you is cursed. ^9

[[people/Balak|Balak]]'s anger was kindled against [[people/Balaam|Balaam]], and he struck his hands together; and Balak said to Balaam, I called you to curse my enemies, and, behold, you have altogether blessed them these three times. ^10

Therefore now flee you to your place:  I thought to promote you to great honor; but, behold, Yahweh has kept you back from honor. ^11

[[people/Balaam|Balaam]] said to [[people/Balak|Balak]], Didn't I also tell your messengers who you sent to me, saying, ^12

If [[people/Balak|Balak]] would give me his house full of silver and gold, I can't go beyond the word of Yahweh, to do either good or bad of my own mind; what Yahweh speaks, that will I speak? ^13

Now, behold, I go to my people:  come, [and] I will advertise you what this people shall do to your people in the latter days. ^14

He took up his parable, and said, [[people/Balaam|Balaam]] the son of [[people/Beor_2|Beor]] says, the man whose eye was closed says; ^15

he says, who hears the words of [[people/YHVH|God]], knows the knowledge of [[people/YHVH|the Most High]], and who sees the vision of the [[people/YHVH|Almighty]], Falling down, and having his eyes open: ^16

I see him, but not now.  I see him, but not near. A star will come out of [[people/Jacob|Jacob]].  A scepter will rise out of Israel, and shall strike through the corners of Moab, and break down all the sons of Sheth. ^17

Edom shall be a possession.  Seir, his enemies, also shall be a possession, while Israel does valiantly. ^18

Out of [[people/Jacob|Jacob]] shall one have dominion, and shall destroy the remnant from the city. ^19

He looked at Amalek, and took up his parable, and said, Amalek was the first of the nations, But his latter end shall come to destruction. ^20

He looked at the Kenite, and took up his parable, and said, Your dwelling place is strong.  Your nest is set in the rock. ^21

Nevertheless Kain shall be wasted, until Asshur carries you away captive. ^22

He took up his parable, and said, Alas, who shall live when [[people/YHVH|God]] does this? ^23

But ships [shall come] from the coast of Kittim. They shall afflict Asshur, and shall afflict Eber. He also shall come to destruction. ^24

[[people/Balaam|Balaam]] rose up, and went and returned to his place; and [[people/Balak|Balak]] also went his way. ^25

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