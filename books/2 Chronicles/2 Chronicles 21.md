---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 21
verses: 20
---
# 2 Chronicles 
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
## Chapter 21
[[people/Jehoshaphat_3|Jehoshaphat]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]]:  and [[people/Jehoram|Jehoram]] his son reigned in his place. ^1

He had brothers, the sons of [[people/Jehoshaphat_3|Jehoshaphat]]:  [[people/Azariah_9|Azariah]], and [[people/Jehiel_3|Jehiel]], and [[people/Zechariah_11|Zechariah]], and Azariah, and [[people/Michael_7|Michael]], and Shephatiah; all these were the sons of Jehoshaphat king of Israel. ^2

Their father gave them great gifts, of silver, and of gold, and of precious things, with fortified cities in Judah: but the kingdom gave he to [[people/Jehoram|Jehoram]], because he was the firstborn. ^3

Now when [[people/Jehoram|Jehoram]] was risen up over the kingdom of his father, and had strengthened himself, he killed all his brothers with the sword, and various also of the princes of Israel. ^4

[[people/Jehoram|Jehoram]] was thirty-two years old when he began to reign; and he reigned eight years in Jerusalem. ^5

He walked in the way of the kings of Israel, as did the house of [[people/Ahab|Ahab]]; for he had the daughter of Ahab as wife: and he did that which was evil in the sight of Yahweh. ^6

However Yahweh would not destroy the house of [[people/David|David]], because of the covenant that he had made with David, and as he promised to give a lamp to him and to his children always. ^7

In his days Edom revolted from under the hand of Judah, and made a king over themselves. ^8

Then [[people/Jehoram|Jehoram]] passed over with his captains, and all his chariots with him:  and he rose up by night, and struck the Edomites who surrounded him, along with the captains of the chariots. ^9

So Edom revolted from under the hand of Judah to this day: then did Libnah revolt at the same time from under his hand, because he had forsaken Yahweh, the God of his fathers. ^10

Moreover he made high places in the mountains of Judah, and made the inhabitants of Jerusalem to play the prostitute, and led Judah astray. ^11

There came a writing to him from [[people/Elijah|Elijah]] the prophet, saying, Thus says Yahweh, the God of [[people/David|David]] your father, Because you have not walked in the ways of [[people/Jehoshaphat_3|Jehoshaphat]] your father, nor in the ways of [[people/Asa|Asa]] king of Judah, ^12

but have walked in the way of the kings of Israel, and have made Judah and the inhabitants of Jerusalem to play the prostitute, like as the house of [[people/Ahab|Ahab]] did, and also have slain your brothers of your father's house, who were better than yourself: ^13

behold, Yahweh will strike with a great plague your people, and your children, and your wives, and all your substance; ^14

and you shall have great sickness by disease of your bowels, until your bowels fall out by reason of the sickness, day by day. ^15

Yahweh stirred up against [[people/Jehoram|Jehoram]] the spirit of the Philistines, and of the Arabians who are beside the Ethiopians: ^16

and they came up against Judah, and broke into it, and carried away all the substance that was found in the king's house, and his sons also, and his wives; so that there was never a son left him, save [[people/Ahaziah_2|Jehoahaz]], the youngest of his sons. ^17

After all this Yahweh struck him in his bowels with an incurable disease. ^18

It happened, in process of time, at the end of two years, that his bowels fell out by reason of his sickness, and he died of sore diseases.  His people made no burning for him, like the burning of his fathers. ^19

Thirty-two years old was he when he began to reign, and he reigned in Jerusalem eight years:  and he departed without being desired; and they buried him in the city of [[people/David|David]], but not in the tombs of the kings. ^20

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