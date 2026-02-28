---
type: chapter
book: 2 Kings 
book_id: 12 
chapter: 13
verses: 25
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
## Chapter 13
In the three and twentieth year of [[people/Joash_3|Joash]] the son of [[people/Ahaziah_2|Ahaziah]], king of Judah, [[people/Jehoahaz|Jehoahaz]] the son of [[people/Jehu_2|Jehu]] began to reign over Israel in Samaria, [and reigned] seventeen years. ^1

He did that which was evil in the sight of Yahweh, and followed the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin; he didn't depart from it. ^2

The anger of Yahweh was kindled against Israel, and he delivered them into the hand of [[people/Hazael|Hazael]] king of Syria, and into the hand of Benhadad the son of Hazael, continually. ^3

[[people/Jehoahaz|Jehoahaz]] begged Yahweh, and Yahweh listened to him; for he saw the oppression of Israel, how that the king of Syria oppressed them. ^4

(Yahweh gave Israel a savior, so that they went out from under the hand of the Syrians; and the children of Israel lived in their tents as before. ^5

Nevertheless they didn't depart from the sins of the house of [[people/Jeroboam|Jeroboam]], with which he made Israel to sin, but walked therein: and there remained the Asherah also in Samaria.) ^6

For he didn't leave to [[people/Jehoahaz|Jehoahaz]] of the people save fifty horsemen, and ten chariots, and ten thousand footmen; for the king of Syria destroyed them, and made them like the dust in threshing. ^7

Now the rest of the acts of [[people/Jehoahaz|Jehoahaz]], and all that he did, and his might, aren't they written in the book of the chronicles of the kings of Israel? ^8

[[people/Jehoahaz|Jehoahaz]] slept with his fathers; and they buried him in Samaria: and [[people/Joash_4|Joash]] his son reigned in his place. ^9

In the thirty-seventh year of [[people/Joash_3|Joash]] king of Judah began [[people/Joash_4|Jehoash]] the son of [[people/Jehoahaz|Jehoahaz]] to reign over Israel in Samaria, [and reigned] sixteen years. ^10

He did that which was evil in the sight of Yahweh; he didn't depart from all the sins of [[people/Jeroboam|Jeroboam]] the son of [[people/Nebat|Nebat]], with which he made Israel to sin; but he walked therein. ^11

Now the rest of the acts of [[people/Joash_4|Joash]], and all that he did, and his might with which he fought against [[people/Amaziah|Amaziah]] king of Judah, aren't they written in the book of the chronicles of the kings of Israel? ^12

[[people/Joash_4|Joash]] slept with his fathers; and [[people/Jeroboam_2|Jeroboam]] sat on his throne: and Joash was buried in Samaria with the kings of Israel. ^13

Now [[people/Elisha|Elisha]] was fallen sick of his sickness of which he died: and [[people/Joash_4|Joash]] the king of Israel came down to him, and wept over him, and said, My father, my father, the chariots of Israel and the horsemen of it! ^14

[[people/Elisha|Elisha]] said to him, Take bow and arrows; and he took to him bow and arrows. ^15

He said to the king of Israel, Put your hand on the bow; and he put his hand [on it]. [[people/Elisha|Elisha]] laid his hands on the king's hands. ^16

He said, Open the window eastward; and he opened it. Then [[people/Elisha|Elisha]] said, Shoot; and he shot.  He said, Yahweh's arrow of victory, even the arrow of victory over Syria; for you shall strike the Syrians in Aphek, until you have consumed them. ^17

He said, Take the arrows; and he took them.  He said to the king of Israel, Smite on the ground; and he struck thrice, and stayed. ^18

The [[people/Elisha|man of God]] was angry with him, and said, You should have struck five or six times:  then had you struck Syria until you had consumed it, whereas now you shall strike Syria but thrice. ^19

[[people/Elisha|Elisha]] died, and they buried him.  Now the bands of the Moabites invaded the land at the coming in of the year. ^20

It happened, as they were burying a man, that behold, they spied a band; and they cast the man into the tomb of [[people/Elisha|Elisha]]: and as soon as the man touched the bones of Elisha, he revived, and stood up on his feet. ^21

[[people/Hazael|Hazael]] king of Syria oppressed Israel all the days of [[people/Jehoahaz|Jehoahaz]]. ^22

But Yahweh was gracious to them, and had compassion on them, and had respect to them, because of his covenant with [[people/Abram|Abraham]], [[people/Isaac|Isaac]], and Jacob, and would not destroy them, neither cast he them from his presence as yet. ^23

[[people/Hazael|Hazael]] king of Syria died; and Benhadad his son reigned in his place. ^24

[[people/Joash_4|Jehoash]] the son of [[people/Jehoahaz|Jehoahaz]] took again out of the hand of Benhadad the son of [[people/Hazael|Hazael]] the cities which he had taken out of the hand of Jehoahaz his father by war.  Three times did [[people/Joash_4|Joash]] strike him, and recovered the cities of Israel. ^25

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