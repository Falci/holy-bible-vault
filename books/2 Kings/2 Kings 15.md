---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 15
verses: 38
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
## Chapter 15
In the twenty-seventh year of [[people/Jeroboam_2|Jeroboam]] king of Israel began [[people/Azariah_3|Azariah]] son of [[people/Amaziah|Amaziah]] king of Judah to reign. ^1

Sixteen years old was he when he began to reign; and he reigned fifty-two years in Jerusalem:  and his mother's name was [[people/Jecoliah|Jecoliah]] of Jerusalem. ^2

He did that which was right in the eyes of Yahweh, according to all that his father [[people/Amaziah|Amaziah]] had done. ^3

However the high places were not taken away:  the people still sacrificed and burnt incense in the high places. ^4

Yahweh struck the king, so that he was a leper to the day of his death, and lived in a separate house.  [[people/Jotham_2|Jotham]] the king's son was over the household, judging the people of the land. ^5

Now the rest of the acts of [[people/Azariah_3|Azariah]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah? ^6

[[people/Azariah_3|Azariah]] slept with his fathers; and they buried him with his fathers in the city of [[people/David|David]]:  and [[people/Jotham_2|Jotham]] his son reigned in his place. ^7

In the thirty-eighth year of [[people/Azariah_3|Azariah]] king of Judah did [[people/Zechariah|Zechariah]] the son of [[people/Jeroboam_2|Jeroboam]] reign over Israel in Samaria six months. ^8

He did that which was evil in the sight of Yahweh, as his fathers had done:  he didn't depart from the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin. ^9

[[people/Shallum|Shallum]] the son of [[people/Jabesh|Jabesh]] conspired against him, and struck him before the people, and killed him, and reigned in his place. ^10

Now the rest of the acts of [[people/Zechariah|Zechariah]], behold, they are written in the book of the chronicles of the kings of Israel. ^11

This was the word of Yahweh which he spoke to [[people/Jehu_2|Jehu]], saying, Your sons to the fourth generation shall sit on the throne of Israel. So it came to pass. ^12

[[people/Shallum|Shallum]] the son of [[people/Jabesh|Jabesh]] began to reign in the nine and thirtieth year of [[people/Azariah_3|Uzziah]] king of Judah; and he reigned the space of a month in Samaria. ^13

Menahem the son of [[people/Gadi|Gadi]] went up from Tirzah, and came to Samaria, and struck [[people/Shallum|Shallum]] the son of [[people/Jabesh|Jabesh]] in Samaria, and killed him, and reigned in his place. ^14

Now the rest of the acts of [[people/Shallum|Shallum]], and his conspiracy which he made, behold, they are written in the book of the chronicles of the kings of Israel. ^15

Then Menahem struck Tiphsah, and all who were therein, and the borders of it, from Tirzah:  because they didn't open to him, therefore he struck it; and all the women therein who were with child he ripped up. ^16

In the nine and thirtieth year of [[people/Azariah_3|Azariah]] king of Judah began Menahem the son of [[people/Gadi|Gadi]] to reign over Israel, [and reigned] ten years in Samaria. ^17

He did that which was evil in the sight of Yahweh: he didn't depart all his days from the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin. ^18

There came against the land [[people/Pul|Pul]] the king of Assyria; and Menahem gave Pul one thousand talents of silver, that his hand might be with him to confirm the kingdom in his hand. ^19

Menahem exacted the money of Israel, even of all the mighty men of wealth, of each man fifty shekels of silver, to give to the king of Assyria.  So the king of Assyria turned back, and didn't stay there in the land. ^20

Now the rest of the acts of Menahem, and all that he did, aren't they written in the book of the chronicles of the kings of Israel? ^21

Menahem slept with his fathers; and [[people/Pekahiah|Pekahiah]] his son reigned in his place. ^22

In the fiftieth year of [[people/Azariah_3|Azariah]] king of Judah [[people/Pekahiah|Pekahiah]] the son of Menahem began to reign over Israel in Samaria, [and reigned] two years. ^23

He did that which was evil in the sight of Yahweh: he didn't depart from the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin. ^24

[[people/Pekah|Pekah]] the son of [[people/Remaliah|Remaliah]], his captain, conspired against him, and struck him in Samaria, in the castle of the king's house, with [[people/Argob|Argob]] and [[people/Arieh|Arieh]]; and with him were fifty men of the Gileadites: and he killed him, and reigned in his place. ^25

Now the rest of the acts of [[people/Pekahiah|Pekahiah]], and all that he did, behold, they are written in the book of the chronicles of the kings of Israel. ^26

In the two and fiftieth year of [[people/Azariah_3|Azariah]] king of Judah Pekah the son of Remaliah began to reign over Israel in Samaria, [and reigned] twenty years. ^27

He did that which was evil in the sight of Yahweh: he didn't depart from the sins of Jeroboam the son of Nebat, with which he made Israel to sin. ^28

In the days of [[people/Pekah|Pekah]] king of Israel came Tiglath Pileser king of Assyria, and took Ijon, and Abel Beth Maacah, and Janoah, and Kedesh, and Hazor, and Gilead, and Galilee, all the land of Naphtali; and he carried them captive to Assyria. ^29

[[people/Hoshea|Hoshea]] the son of [[people/Elah_3|Elah]] made a conspiracy against [[people/Pekah|Pekah]] the son of [[people/Remaliah|Remaliah]], and struck him, and killed him, and reigned in his place, in the twentieth year of [[people/Jotham_2|Jotham]] the son of [[people/Azariah_3|Uzziah]]. ^30

Now the rest of the acts of [[people/Pekah|Pekah]], and all that he did, behold, they are written in the book of the chronicles of the kings of Israel. ^31

In the second year of [[people/Pekah|Pekah]] the son of [[people/Remaliah|Remaliah]] king of Israel began [[people/Jotham_2|Jotham]] the son of [[people/Azariah_3|Uzziah]] king of Judah to reign. ^32

He was twenty-five years old when he began to reign; and he reigned sixteen years in Jerusalem:  and his mother's name was [[people/Jerusha|Jerusha]] the daughter of [[people/Zadok_2|Zadok]]. ^33

He did that which was right in the eyes of Yahweh; he did according to all that his father [[people/Azariah_3|Uzziah]] had done. ^34

However the high places were not taken away:  the people still sacrificed and burned incense in the high places. He built the upper gate of the house of Yahweh. ^35

Now the rest of the acts of [[people/Jotham_2|Jotham]], and all that he did, aren't they written in the book of the chronicles of the kings of Judah? ^36

In those days Yahweh began to send against Judah [[people/Rezin|Rezin]] the king of Syria, and [[people/Pekah|Pekah]] the son of [[people/Remaliah|Remaliah]]. ^37

[[people/Jotham_2|Jotham]] slept with his fathers, and was buried with his fathers in the city of [[people/David|David]] his father:  and [[people/Ahaz|Ahaz]] his son reigned in his place. ^38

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