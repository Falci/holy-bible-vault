---
type: chapter
book: Exodus 
book_id: 2 
chapter: 2
verses: 25
---
# Exodus 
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
## Chapter 2
A man of the house of [[people/Levi|Levi]] went and took a daughter of Levi as his wife. ^1

The woman conceived, and bore a son.  When she saw that he was a fine child, she hid him three months. ^2

When she could no longer hide him, she took a papyrus basket for him, and coated it with tar and with pitch. She put the child in it, and laid it in the reeds by the river's bank. ^3

His sister stood far off, to see what would be done to him. ^4

[[people/Pharaoh_3|Pharaoh]]'s daughter came down to bathe at the river. Her maidens walked along by the riverside.  She saw the basket among the reeds, and sent her handmaid to get it. ^5

She opened it, and saw the child, and behold, the baby cried. She had compassion on him, and said, "This is one of the Hebrews' children." ^6

Then his sister said to [[people/Pharaoh_3|Pharaoh]]'s daughter, "Should I go and call a nurse for you from the Hebrew women, that she may nurse the child for you?" ^7

[[people/Pharaoh_3|Pharaoh]]'s daughter said to her, "Go." The maiden went and called the child's mother. ^8

[[people/Pharaoh_3|Pharaoh]]'s daughter said to her, "Take this child away, and nurse him for me, and I will give you your wages." The woman took the child, and nursed it. ^9

The child grew, and she brought him to [[people/Pharaoh_3|Pharaoh]]'s daughter, and he became her son.  She named him [[people/Moses|Moses]],{"Moses" sounds like the Hebrew for "draw out".} and said, "Because I drew him out of the water." ^10

It happened in those days, when [[people/Moses|Moses]] had grown up, that he went out to his brothers, and looked at their burdens. He saw an Egyptian striking a Hebrew, one of his brothers. ^11

He looked this way and that way, and when he saw that there was no one, he killed the Egyptian, and hid him in the sand. ^12

He went out the second day, and behold, two men of the Hebrews were fighting with each other.  He said to him who did the wrong, "Why do you strike your fellow?" ^13

He said, "Who made you a prince and a judge over us?  Do you plan to kill me, as you killed the Egyptian?"  [[people/Moses|Moses]] was afraid, and said, "Surely this thing is known." ^14

Now when [[people/Pharaoh_3|Pharaoh]] heard this thing, he sought to kill [[people/Moses|Moses]]. But Moses fled from the face of Pharaoh, and lived in the land of Midian, and he sat down by a well. ^15

Now the priest of Midian had seven daughters. They came and drew water, and filled the troughs to water their father's flock. ^16

The shepherds came and drove them away; but [[people/Moses|Moses]] stood up and helped them, and watered their flock. ^17

When they came to [[people/Reuel_2|Reuel]], their father, he said, "How is it that you have returned so early today?" ^18

They said, "An Egyptian delivered us out of the hand of the shepherds, and moreover he drew water for us, and watered the flock." ^19

He said to his daughters, "Where is he?  Why is it that you have left the man?  Call him, that he may eat bread." ^20

[[people/Moses|Moses]] was content to dwell with the man.  He gave Moses [[people/Zipporah|Zipporah]], his daughter. ^21

She bore a son, and he named him [[people/Gershom|Gershom]],{"Gershom" sounds like the Hebrew for "an alien there."} for he said, "I have lived as a foreigner in a foreign land." ^22

It happened in the course of those many days, that the king of Egypt died, and the children of [[people/Jacob|Israel]] sighed because of the bondage, and they cried, and their cry came up to [[people/YHVH|God]] because of the bondage. ^23

[[people/YHVH|God]] heard their groaning, and God remembered his covenant with [[people/Abram|Abraham]], with [[people/Isaac|Isaac]], and with [[people/Jacob|Jacob]]. ^24

[[people/YHVH|God]] saw the children of [[people/Jacob|Israel]], and God was concerned about them. ^25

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