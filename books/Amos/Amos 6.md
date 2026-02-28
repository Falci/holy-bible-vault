---
type: chapter
book: Amos 
book_id: 30 
chapter: 6
verses: 14
---
# Amos 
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
## Chapter 6
Woe to those who are at ease in Zion, and to those who are secure on the mountain of Samaria, the notable men of the chief of the nations, to whom the house of [[people/Jacob|Israel]] come! ^1

Go to Calneh, and see; and from there go to Hamath the great; then go down to Gath of the Philistines.  are they better than these kingdoms? or is their border greater than your border? ^2

Those who put far away the evil day, and cause the seat of violence to come near; ^3

Who lie on beds of ivory, and stretch themselves on their couches, and eat the lambs out of the flock, and the calves out of the midst of the stall; ^4

who strum on the strings of a harp; who invent for themselves instruments of music, like [[people/David|David]]; ^5

who drink wine in bowls, and anoint themselves with the best oils; but they are not grieved for the affliction of Joseph. ^6

Therefore they will now go captive with the first who go captive; and the feasting and lounging will end. ^7

"The Lord Yahweh has sworn by himself," says Yahweh, the God of Armies:  "I abhor the pride of Jacob, and detest his fortresses. Therefore I will deliver up the city with all that is in it. ^8

It will happen, if there remain ten men in one house, that they shall die. ^9

"When a man's relative carries him, even he who burns him, to bring bodies out of the house, and asks him who is in the innermost parts of the house, 'Is there yet any with you?' And he says, 'No;' then he will say, 'Hush!  Indeed we must not mention the name of Yahweh.' ^10

"For, behold, Yahweh commands, and the great house will be smashed to pieces, and the little house into bits. ^11

Do horses run on the rocky crags?  Does one plow there with oxen? But you have turned justice into poison, and the fruit of righteousness into bitterness; ^12

you who rejoice in a thing of nothing, who say, 'Haven't we taken for ourselves horns by our own strength?' ^13

For, behold, I will raise up against you a nation, house of [[people/Jacob|Israel]]," says Yahweh, the God of Armies; "and they will afflict you from the entrance of Hamath to the brook of the Arabah." ^14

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