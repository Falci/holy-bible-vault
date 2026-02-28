---
type: chapter
book: Deuteronomy 
book_id: 5 
chapter: 19
verses: 21
---
# Deuteronomy 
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
## Chapter 19
When Yahweh your God shall cut off the nations, whose land Yahweh your God gives you, and you succeed them, and dwell in their cities, and in their houses; ^1

you shall set apart three cities for you in the midst of your land, which Yahweh your God gives you to possess it. ^2

You shall prepare you the way, and divide the borders of your land, which Yahweh your God causes you to inherit, into three parts, that every manslayer may flee there. ^3

This is the case of the manslayer, that shall flee there and live: whoever kills his neighbor unawares, and didn't hate him in time past; ^4

as when a man goes into the forest with his neighbor to hew wood, and his hand fetches a stroke with the axe to cut down the tree, and the head slips from the handle, and lights on his neighbor, so that he dies; he shall flee to one of these cities and live: ^5

lest the avenger of blood pursue the manslayer, while his heart is hot, and overtake him, because the way is long, and strike him mortally; whereas he was not worthy of death, inasmuch as he didn't hate him in time past. ^6

Therefore I command you, saying, You shall set apart three cities for you. ^7

If Yahweh your God enlarge your border, as he has sworn to your fathers, and give you all the land which he promised to give to your fathers; ^8

if you shall keep all this commandment to do it, which I command you this day, to love Yahweh your God, and to walk ever in his ways; then shall you add three cities more for you, besides these three: ^9

that innocent blood not be shed in the midst of your land, which Yahweh your God gives you for an inheritance, and so blood be on you. ^10

But if any man hate his neighbor, and lie in wait for him, and rise up against him, and strike him mortally so that he dies, and he flee into one of these cities; ^11

then the elders of his city shall send and bring him there, and deliver him into the hand of the avenger of blood, that he may die. ^12

Your eye shall not pity him, but you shall put away the innocent blood from Israel, that it may go well with you. ^13

You shall not remove your neighbor's landmark, which they of old time have set, in your inheritance which you shall inherit, in the land that Yahweh your God gives you to possess it. ^14

One witness shall not rise up against a man for any iniquity, or for any sin, in any sin that he sins:  at the mouth of two witnesses, or at the mouth of three witnesses, shall a matter be established. ^15

If an unrighteous witness rise up against any man to testify against him of wrong-doing, ^16

then both the men, between whom the controversy is, shall stand before Yahweh, before the priests and the judges who shall be in those days; ^17

and the judges shall make diligent inquisition:  and, behold, if the witness is a false witness, and has testified falsely against his brother; ^18

then shall you do to him, as he had thought to do to his brother: so shall you put away the evil from the midst of you. ^19

Those who remain shall hear, and fear, and shall henceforth commit no more any such evil in the midst of you. ^20

Your eyes shall not pity; life [shall go] for life, eye for eye, tooth for tooth, hand for hand, foot for foot. ^21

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