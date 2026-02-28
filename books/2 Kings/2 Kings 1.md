---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 1
verses: 18
---
# 2 Kings 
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
## Chapter 1
Moab rebelled against Israel after the death of [[people/Ahab|Ahab]]. ^1

[[people/Ahaziah|Ahaziah]] fell down through the lattice in his upper chamber that was in Samaria, and was sick:  and he sent messengers, and said to them, Go, inquire of Baal Zebub, the god of Ekron, whether I shall recover of this sickness. ^2

But the angel of Yahweh said to [[people/Elijah|Elijah]] the Tishbite, Arise, go up to meet the messengers of the king of Samaria, and tell them, Is it because there is no [[people/YHVH|God]] in Israel, that you go to inquire of Baal Zebub, the god of Ekron? ^3

Now therefore thus says Yahweh, You shall not come down from the bed where you are gone up, but shall surely die. [[people/Elijah|Elijah]] departed. ^4

The messengers returned to him, and he said to them, Why is it that you have returned? ^5

They said to him, There came up a man to meet us, and said to us, Go, turn again to the king who sent you, and tell him, Thus says Yahweh, Is it because there is no [[people/YHVH|God]] in Israel, that you send to inquire of Baal Zebub, the god of Ekron? therefore you shall not come down from the bed where you are gone up, but shall surely die. ^6

He said to them, What manner of man was he who came up to meet you, and told you these words? ^7

They answered him, He was a hairy man, and girt with a belt of leather about his waist.  He said, It is [[people/Elijah|Elijah]] the Tishbite. ^8

Then [the king] sent to him a captain of fifty with his fifty. He went up to him:  and behold, he was sitting on the top of the hill.  He spoke to him, [[people/Elijah|man of God]], the king has said, Come down. ^9

[[people/Elijah|Elijah]] answered to the captain of fifty, If I be a man of [[people/YHVH|God]], let fire come down from the sky, and consume you and your fifty. Fire came down from the sky, and consumed him and his fifty. ^10

Again he sent to him another captain of fifty and his fifty. He answered him, [[people/Elijah|man of God]], thus has the king said, Come down quickly. ^11

[[people/Elijah|Elijah]] answered them, If I be a man of [[people/YHVH|God]], let fire come down from the sky, and consume you and your fifty. The fire of God came down from the sky, and consumed him and his fifty. ^12

Again he sent the captain of a third fifty with his fifty. The third captain of fifty went up, and came and fell on his knees before [[people/Elijah|Elijah]], and begged him, and said to him, [[people/Elijah|man of God]], please let my life, and the life of these fifty your servants, be precious in your sight. ^13

Behold, fire came down from the sky, and consumed the two former captains of fifty with their fifties; but now let my life be precious in your sight. ^14

The angel of Yahweh said to [[people/Elijah|Elijah]], Go down with him: don't be afraid of him.  He arose, and went down with him to the king. ^15

He said to him, Thus says Yahweh, Because you have sent messengers to inquire of Baal Zebub, the god of Ekron, is it because there is no [[people/YHVH|God]] in Israel to inquire of his word? therefore you shall not come down from the bed where you are gone up, but shall surely die. ^16

So he died according to the word of Yahweh which [[people/Elijah|Elijah]] had spoken. [[people/Jehoram|Jehoram]] began to reign in his place in the second year of [[people/Jehoram_2|Jehoram]] the son of [[people/Jehoshaphat_3|Jehoshaphat]] king of Judah; because he had no son. ^17

Now the rest of the acts of [[people/Ahaziah|Ahaziah]] which he did, aren't they written in the book of the chronicles of the kings of Israel? ^18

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