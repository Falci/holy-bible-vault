---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 14
verses: 29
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
## Chapter 14
In the second year of [[people/Joash_3|Joash]] son of [[people/Jehoahaz|Joahaz]] king of Israel began [[people/Amaziah|Amaziah]] the son of [[people/Joash_4|Joash]] king of Judah to reign. ^1

He was twenty-five years old when he began to reign; and he reigned twenty-nine years in Jerusalem: and his mother's name was [[people/Jehoaddin|Jehoaddin]] of Jerusalem. ^2

He did that which was right in the eyes of Yahweh, yet not like [[people/David|David]] his father:  he did according to all that [[people/Joash_3|Joash]] his father had done. ^3

However the high places were not taken away:  the people still sacrificed and burnt incense in the high places. ^4

It happened, as soon as the kingdom was established in his hand, that he killed his servants who had slain the king his father: ^5

but the children of the murderers he didn't put to death; according to that which is written in the book of the law of [[people/Moses|Moses]], as Yahweh commanded, saying, The fathers shall not be put to death for the children, nor the children be put to death for the fathers; but every man shall die for his own sin. ^6

He killed of Edom in the Valley of Salt ten thousand, and took Sela by war, and called the name of it Joktheel, to this day. ^7

Then [[people/Amaziah|Amaziah]] sent messengers to [[people/Joash_4|Jehoash]], the son of [[people/Jehoahaz|Jehoahaz]] son of [[people/Jehu_2|Jehu]], king of Israel, saying, Come, let us look one another in the face. ^8

[[people/Joash_4|Jehoash]] the king of Israel sent to [[people/Amaziah|Amaziah]] king of Judah, saying, The thistle that was in Lebanon sent to the cedar that was in Lebanon, saying, Give your daughter to my son as wife: and there passed by a wild animal that was in Lebanon, and trod down the thistle. ^9

You have indeed struck Edom, and your heart has lifted you up: glory of it, and abide at home; for why should you meddle to [your] hurt, that you should fall, even you, and Judah with you? ^10

But [[people/Amaziah|Amaziah]] would not hear.  So [[people/Joash_4|Jehoash]] king of Israel went up; and he and Amaziah king of Judah looked one another in the face at Beth Shemesh, which belongs to Judah. ^11

Judah was put to the worse before Israel; and they fled every man to his tent. ^12

[[people/Joash_3|Jehoash]] king of Israel took [[people/Amaziah|Amaziah]] king of Judah, the son of [[people/Joash_4|Jehoash]] the son of [[people/Ahaziah_2|Ahaziah]], at Beth Shemesh, and came to Jerusalem, and broke down the wall of Jerusalem from the gate of Ephraim to the corner gate, four hundred cubits. ^13

He took all the gold and silver, and all the vessels that were found in the house of Yahweh, and in the treasures of the king's house, the hostages also, and returned to Samaria. ^14

Now the rest of the acts of [[people/Joash_4|Jehoash]] which he did, and his might, and how he fought with [[people/Amaziah|Amaziah]] king of Judah, aren't they written in the book of the chronicles of the kings of Israel? ^15

[[people/Joash_4|Jehoash]] slept with his fathers, and was buried in Samaria with the kings of Israel; and [[people/Jeroboam_2|Jeroboam]] his son reigned in his place. ^16

[[people/Amaziah|Amaziah]] the son of [[people/Joash_3|Joash]] king of Judah lived after the death of [[people/Joash_4|Jehoash]] son of [[people/Jehoahaz|Jehoahaz]] king of Israel fifteen years. ^17

Now the rest of the acts of [[people/Amaziah|Amaziah]], aren't they written in the book of the chronicles of the kings of Judah? ^18

They made a conspiracy against him in Jerusalem; and he fled to Lachish:  but they sent after him to Lachish, and killed him there. ^19

They brought him on horses; and he was buried at Jerusalem with his fathers in the city of [[people/David|David]]. ^20

All the people of Judah took [[people/Azariah_3|Azariah]], who was sixteen years old, and made him king in the room of his father [[people/Amaziah|Amaziah]]. ^21

He built Elath, and restored it to Judah, after that the king slept with his fathers. ^22

In the fifteenth year of [[people/Amaziah|Amaziah]] the son of [[people/Joash_3|Joash]] king of Judah [[people/Jeroboam_2|Jeroboam]] the son of [[people/Joash_4|Joash]] king of Israel began to reign in Samaria, [and reigned] forty-one years. ^23

He did that which was evil in the sight of Yahweh: he didn't depart from all the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin. ^24

He restored the border of Israel from the entrance of Hamath to the sea of the Arabah, according to the word of Yahweh, the God of Israel, which he spoke by his servant [[people/Jonah|Jonah]] the son of [[people/Amittai|Amittai]], the prophet, who was of Gath Hepher. ^25

For Yahweh saw the affliction of Israel, that it was very bitter; for there was none shut up nor left at large, neither was there any helper for Israel. ^26

Yahweh didn't say that he would blot out the name of Israel from under the sky; but he saved them by the hand of [[people/Jeroboam_2|Jeroboam]] the son of [[people/Joash_4|Joash]]. ^27

Now the rest of the acts of [[people/Jeroboam_2|Jeroboam]], and all that he did, and his might, how he warred, and how he recovered Damascus, and Hamath, [which had belonged] to Judah, for Israel, aren't they written in the book of the chronicles of the kings of Israel? ^28

[[people/Jeroboam_2|Jeroboam]] slept with his fathers, even with the kings of Israel; and [[people/Zechariah|Zechariah]] his son reigned in his place. ^29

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