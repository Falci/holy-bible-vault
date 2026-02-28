---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 41
verses: 18
---
# Jeremiah 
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
## Chapter 41
Now it happened in the seventh month, that [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]], the son of [[people/Elishama_3|Elishama]], of the seed royal and [one of] the chief officers of the king, and ten men with him, came to [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] to Mizpah; and there they ate bread together in Mizpah. ^1

Then arose [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]], and the ten men who were with him, and struck [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] the son of [[people/Shaphan|Shaphan]] with the sword, and killed him, whom the king of Babylon had made governor over the land. ^2

[[people/Ishmael_2|Ishmael]] also killed all the Jews who were with him, [to wit], with [[people/Gedaliah|Gedaliah]], at Mizpah, and the Chaldeans who were found there, the men of war. ^3

It happened the second day after he had killed [[people/Gedaliah|Gedaliah]], and no man knew it, ^4

that there came men from Shechem, from Shiloh, and from Samaria, even eighty men, having their beards shaved and their clothes torn, and having cut themselves, with meal offerings and frankincense in their hand, to bring them to the house of Yahweh. ^5

[[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]] went forth from Mizpah to meet them, weeping all along as he went:  and it happened, as he met them, he said to them, Come to [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]]. ^6

It was so, when they came into the midst of the city, that [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]] killed them, [and cast them] into the midst of the pit, he, and the men who were with him. ^7

But ten men were found among those who said to [[people/Ishmael_2|Ishmael]], Don't kill us; for we have stores hidden in the field, of wheat, and of barley, and of oil, and of honey.  So he stopped, and didn't kill them among their brothers. ^8

Now the pit in which [[people/Ishmael_2|Ishmael]] cast all the dead bodies of the men whom he had killed, by the side of [[people/Gedaliah|Gedaliah]] (the same was who which Asa the king had made for fear of [[people/Baasha|Baasha]] king of Israel), Ishmael the son of [[people/Nethaniah|Nethaniah]] filled it with those who were killed. ^9

Then [[people/Ishmael_2|Ishmael]] carried away captive all the residue of the people who were in Mizpah, even the king's daughters, and all the people who remained in Mizpah, whom [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard had committed to [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]]; Ishmael the son of [[people/Nethaniah|Nethaniah]] carried them away captive, and departed to go over to the children of [[people/Ben-ammi|Ammon]]. ^10

But when [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the captains of the forces who were with him, heard of all the evil that [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]] had done, ^11

then they took all the men, and went to fight with [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]], and found him by the great waters that are in Gibeon. ^12

Now it happened that, when all the people who were with [[people/Ishmael_2|Ishmael]] saw [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the captains of the forces who were with him, then they were glad. ^13

So all the people who [[people/Ishmael_2|Ishmael]] had carried away captive from Mizpah turned about and came back, and went to [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]]. ^14

But [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]] escaped from [[people/Johanan|Johanan]] with eight men, and went to the children of [[people/Ben-ammi|Ammon]]. ^15

Then took [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the captains of the forces who were with him, all the remnant of the people whom he had recovered from [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]], from Mizpah, after that he had killed [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]], [to wit], the men of war, and the women, and the children, and the eunuchs, whom he had brought back from Gibeon: ^16

and they departed, and lived in Geruth Chimham, which is by Bethlehem, to go to enter into Egypt, ^17

because of the Chaldeans; for they were afraid of them, because [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]] had killed [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]], whom the king of Babylon made governor over the land. ^18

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