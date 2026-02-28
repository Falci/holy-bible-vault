---
type: chapter
book: 1 Kings 
book_id: 11 
chapter: 16
verses: 34
---
# 1 Kings 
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
## Chapter 16
The word of Yahweh came to [[people/Jehu|Jehu]] the son of [[people/Hanani|Hanani]] against [[people/Baasha|Baasha]], saying, ^1

Because I exalted you out of the dust, and made you prince over my people Israel, and you have walked in the way of [[people/Jeroboam|Jeroboam]], and have made my people Israel to sin, to provoke me to anger with their sins; ^2

behold, I will utterly sweep away [[people/Baasha|Baasha]] and his house; and I will make your house like the house of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]]. ^3

Him who dies of [[people/Baasha|Baasha]] in the city shall the dogs eat; and him who dies of his in the field shall the birds of the sky eat. ^4

Now the rest of the acts of [[people/Baasha|Baasha]], and what he did, and his might, aren't they written in the book of the chronicles of the kings of Israel? ^5

[[people/Baasha|Baasha]] slept with his fathers, and was buried in Tirzah; and [[people/Elah_2|Elah]] his son reigned in his place. ^6

Moreover by the prophet [[people/Jehu|Jehu]] the son of [[people/Hanani|Hanani]] came the word of Yahweh against [[people/Baasha|Baasha]], and against his house, both because of all the evil that he did in the sight of Yahweh, to provoke him to anger with the work of his hands, in being like the house of [[people/Jeroboam|Jeroboam]], and because he struck him. ^7

In the twenty-sixth year of [[people/Asa|Asa]] king of Judah began [[people/Elah_2|Elah]] the son of [[people/Baasha|Baasha]] to reign over Israel in Tirzah, [and reigned] two years. ^8

His servant [[people/Zimri_2|Zimri]], captain of half his chariots, conspired against him.  Now he was in Tirzah, drinking himself drunk in the house of [[people/Arza|Arza]], who was over the household in Tirzah: ^9

and [[people/Zimri_2|Zimri]] went in and struck him, and killed him, in the twenty-seventh year of [[people/Asa|Asa]] king of Judah, and reigned in his place. ^10

It happened, when he began to reign, as soon as he sat on his throne, that he struck all the house of [[people/Baasha|Baasha]]: he didn't leave him a single one who urinates on a wall,{or, male} neither of his relatives, nor of his friends. ^11

Thus did [[people/Zimri_2|Zimri]] destroy all the house of [[people/Baasha|Baasha]], according to the word of Yahweh, which he spoke against Baasha by [[people/Jehu|Jehu]] the prophet, ^12

for all the sins of [[people/Baasha|Baasha]], and the sins of [[people/Elah_2|Elah]] his son, which they sinned, and with which they made Israel to sin, to provoke Yahweh, the God of Israel, to anger with their vanities. ^13

Now the rest of the acts of [[people/Elah_2|Elah]], and all that he did, aren't they written in the book of the chronicles of the kings of Israel? ^14

In the twenty-seventh year of [[people/Asa|Asa]] king of Judah did [[people/Zimri_2|Zimri]] reign seven days in Tirzah.  Now the people were encamped against Gibbethon, which belonged to the Philistines. ^15

The people who were encamped heard say, [[people/Zimri_2|Zimri]] has conspired, and has also struck the king:  therefore all Israel made [[people/Omri|Omri]], the captain of the army, king over Israel that day in the camp. ^16

[[people/Omri|Omri]] went up from Gibbethon, and all Israel with him, and they besieged Tirzah. ^17

It happened, when [[people/Zimri_2|Zimri]] saw that the city was taken, that he went into the castle of the king's house, and burnt the king's house over him with fire, and died, ^18

for his sins which he sinned in doing that which was evil in the sight of Yahweh, in walking in the way of [[people/Jeroboam|Jeroboam]], and in his sin which he did, to make Israel to sin. ^19

Now the rest of the acts of [[people/Zimri_2|Zimri]], and his treason that he did, aren't they written in the book of the chronicles of the kings of Israel? ^20

Then were the people of Israel divided into two parts: half of the people followed [[people/Tibni|Tibni]] the son of [[people/Ginath|Ginath]], to make him king; and half followed [[people/Omri|Omri]]. ^21

But the people who followed [[people/Omri|Omri]] prevailed against the people who followed [[people/Tibni|Tibni]] the son of [[people/Ginath|Ginath]]:  so Tibni died, and Omri reigned. ^22

In the thirty-first year of [[people/Asa|Asa]] king of Judah began [[people/Omri|Omri]] to reign over Israel, [and reigned] twelve years: six years reigned he in Tirzah. ^23

He bought the hill Samaria of [[people/Shemer|Shemer]] for two talents of silver; and he built on the hill, and called the name of the city which he built, after the name of Shemer, the owner of the hill, Samaria. ^24

[[people/Omri|Omri]] did that which was evil in the sight of Yahweh, and dealt wickedly above all who were before him. ^25

For he walked in all the way of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], and in his sins with which he made Israel to sin, to provoke Yahweh, the God of Israel, to anger with their vanities. ^26

Now the rest of the acts of [[people/Omri|Omri]] which he did, and his might that he shown, aren't they written in the book of the chronicles of the kings of Israel? ^27

So [[people/Omri|Omri]] slept with his fathers, and was buried in Samaria; and [[people/Ahab|Ahab]] his son reigned in his place. ^28

In the thirty-eighth year of [[people/Asa|Asa]] king of Judah began [[people/Ahab|Ahab]] the son of [[people/Omri|Omri]] to reign over Israel:  and Ahab the son of Omri reigned over Israel in Samaria twenty-two years. ^29

[[people/Ahab|Ahab]] the son of [[people/Omri|Omri]] did that which was evil in the sight of Yahweh above all that were before him. ^30

It happened, as if it had been a light thing for him to walk in the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], that he took as wife [[people/Jezebel|Jezebel]] the daughter of [[people/Ethbaal|Ethbaal]] [[people/Ethbaal|king of the Sidonians]], and went and served Baal, and worshiped him. ^31

He reared up an altar for Baal in the house of Baal, which he had built in Samaria. ^32

[[people/Ahab|Ahab]] made the Asherah; and Ahab did yet more to provoke Yahweh, the God of Israel, to anger than all the kings of Israel who were before him. ^33

In his days did [[people/Hiel|Hiel]] the Bethelite build Jericho:  he laid the foundation of it with the loss of [[people/Abiram_2|Abiram]] his firstborn, and set up the gates of it with the loss of his youngest son [[people/Segub|Segub]], according to the word of Yahweh, which he spoke by [[people/Joshua|Joshua]] the son of [[people/Nun|Nun]]. ^34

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