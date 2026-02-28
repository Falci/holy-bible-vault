---
type: chapter
book: 2 Chronicles 
book_id: 14 
chapter: 22
verses: 12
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
## Chapter 22
The inhabitants of Jerusalem made [[people/Ahaziah_2|Ahaziah]] his youngest son king in his place; for the band of men who came with the Arabians to the camp had slain all the eldest. So Ahaziah the son of [[people/Jehoram|Jehoram]] king of Judah reigned. ^1

Forty-two years old was [[people/Ahaziah_2|Ahaziah]] when he began to reign; and he reigned one year in Jerusalem:  and his mother's name was [[people/Athaliah|Athaliah]] the daughter of [[people/Omri|Omri]]. ^2

He also walked in the ways of the house of [[people/Ahab|Ahab]]; for his mother was his counselor to do wickedly. ^3

He did that which was evil in the sight of Yahweh, as did the house of [[people/Ahab|Ahab]]; for they were his counselors after the death of his father, to his destruction. ^4

He walked also after their counsel, and went with [[people/Jehoram_2|Jehoram]] the son of [[people/Ahab|Ahab]] king of Israel to war against [[people/Hazael|Hazael]] king of Syria at Ramoth Gilead:  and the Syrians wounded [[people/Jehoram_2|Joram]]. ^5

He returned to be healed in Jezreel of the wounds which they had given him at Ramah, when he fought against [[people/Hazael|Hazael]] king of Syria. [[people/Ahaziah_2|Azariah]] the son of [[people/Jehoram|Jehoram]] king of Judah went down to see [[people/Jehoram_2|Jehoram]] the son of [[people/Ahab|Ahab]] in Jezreel, because he was sick. ^6

Now the destruction of [[people/Ahaziah_2|Ahaziah]] was of [[people/YHVH|God]], in that he went to [[people/Jehoram_2|Joram]]: for when he was come, he went out with [[people/Jehoram_2|Jehoram]] against [[people/Jehu_2|Jehu]] the son of [[people/Nimshi|Nimshi]], whom Yahweh had anointed to cut off the house of [[people/Ahab|Ahab]]. ^7

It happened, when [[people/Jehu_2|Jehu]] was executing judgment on the house of [[people/Ahab|Ahab]], that he found the princes of Judah, and the sons of the brothers of [[people/Ahaziah_2|Ahaziah]], ministering to Ahaziah, and killed them. ^8

He sought [[people/Ahaziah_2|Ahaziah]], and they caught him (now he was hiding in Samaria), and they brought him to [[people/Jehu_2|Jehu]], and killed him; and they buried him, for they said, He is the son of [[people/Jehoshaphat_3|Jehoshaphat]], who sought Yahweh with all his heart. The house of Ahaziah had no power to hold the kingdom. ^9

Now when [[people/Athaliah|Athaliah]] the mother of [[people/Ahaziah_2|Ahaziah]] saw that her son was dead, she arose and destroyed all the royal seed of the house of Judah. ^10

But [[people/Jehosheba|Jehoshabeath]], the daughter of the king, took [[people/Joash_3|Joash]] the son of [[people/Ahaziah_2|Ahaziah]], and stole him away from among the king's sons who were slain, and put him and his nurse in the bedchamber. So Jehoshabeath, the daughter of king Jehoram, the wife of [[people/Jehoiada_2|Jehoiada]] the priest (for she was the sister of Ahaziah), hid him from [[people/Athaliah|Athaliah]], so that she didn't kill him. ^11

He was with them hid in the house of [[people/YHVH|God]] six years: and [[people/Athaliah|Athaliah]] reigned over the land. ^12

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