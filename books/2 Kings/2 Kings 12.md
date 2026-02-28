---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 12
verses: 21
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
## Chapter 12
In the seventh year of [[people/Jehu_2|Jehu]] began [[people/Joash_3|Jehoash]] to reign; and he reigned forty years in Jerusalem:  and his mother's name was [[people/Zibiah|Zibiah]] of Beersheba. ^1

[[people/Joash_3|Jehoash]] did that which was right in the eyes of Yahweh all his days in which [[people/Jehoiada_2|Jehoiada]] the priest instructed him. ^2

However the high places were not taken away; the people still sacrificed and burnt incense in the high places. ^3

[[people/Joash_3|Jehoash]] said to the priests, All the money of the holy things that is brought into the house of Yahweh, in current money, the money of the persons for whom each man is rated, and all the money that it comes into any man's heart to bring into the house of Yahweh, ^4

let the priests take it to them, every man from his acquaintance; and they shall repair the breaches of the house, wherever any breach shall be found. ^5

But it was so, that in the three and twentieth year of king Jehoash the priests had not repaired the breaches of the house. ^6

Then king Jehoash called for [[people/Jehoiada_2|Jehoiada]] the priest, and for the [other] priests, and said to them, Why don't you repair the breaches of the house? now therefore take no [more] money from your acquaintance, but deliver it for the breaches of the house. ^7

The priests consented that they should take no [more] money from the people, neither repair the breaches of the house. ^8

But [[people/Jehoiada_2|Jehoiada]] the priest took a chest, and bored a hole in the lid of it, and set it beside the altar, on the right side as one comes into the house of Yahweh: and the priests who kept the threshold put therein all the money that was brought into the house of Yahweh. ^9

It was so, when they saw that there was much money in the chest, that the king's scribe and the high priest came up, and they put up in bags and counted the money that was found in the house of Yahweh. ^10

They gave the money that was weighed out into the hands of those who did the work, who had the oversight of the house of Yahweh: and they paid it out to the carpenters and the builders, who worked on the house of Yahweh, ^11

and to the masons and the stone cutters, and for buying timber and hewn stone to repair the breaches of the house of Yahweh, and for all that was laid out for the house to repair it. ^12

But there were not made for the house of Yahweh cups of silver, snuffers, basins, trumpets, any vessels of gold, or vessels of silver, of the money that was brought into the house of Yahweh; ^13

for they gave that to those who did the work, and repaired therewith the house of Yahweh. ^14

Moreover they didn't demand an accounting from the men into whose hand they delivered the money to give to those who did the work; for they dealt faithfully. ^15

The money for the trespass offerings, and the money for the sin offerings, was not brought into the house of Yahweh: it was the priests'. ^16

Then [[people/Hazael|Hazael]] king of Syria went up, and fought against Gath, and took it; and Hazael set his face to go up to Jerusalem. ^17

[[people/Joash_3|Jehoash]] king of Judah took all the holy things that [[people/Jehoshaphat_3|Jehoshaphat]] and [[people/Jehoram|Jehoram]] and [[people/Ahaziah_2|Ahaziah]], his fathers, kings of Judah, had dedicated, and his own holy things, and all the gold that was found in the treasures of the house of Yahweh, and of the king's house, and sent it to [[people/Hazael|Hazael]] king of Syria: and he went away from Jerusalem. ^18

Now the rest of the acts of [[people/Joash_3|Joash]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah? ^19

His servants arose, and made a conspiracy, and struck [[people/Joash_3|Joash]] at the house of Millo, [on the way] that goes down to Silla. ^20

For [[people/Jozacar|Jozacar]] the son of [[people/Shimeath|Shimeath]], and [[people/Jehozabad|Jehozabad]] the son of [[people/Shomer|Shomer]], his servants, struck him, and he died; and they buried him with his fathers in the city of [[people/David|David]]: and [[people/Amaziah|Amaziah]] his son reigned in his place. ^21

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