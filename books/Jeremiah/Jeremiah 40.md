---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 40
verses: 16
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
## Chapter 40
The word which came to [[people/Jeremiah_6|Jeremiah]] from Yahweh, after that [[people/Nebuzaradan|Nebuzaradan]] the captain of the guard had let him go from Ramah, when he had taken him being bound in chains among all the captives of Jerusalem and Judah, who were carried away captive to Babylon. ^1

The captain of the guard took [[people/Jeremiah_6|Jeremiah]], and said to him, Yahweh your God pronounced this evil on this place; ^2

and Yahweh has brought it, and done according as he spoke: because you have sinned against Yahweh, and have not obeyed his voice, therefore this thing is come on you. ^3

Now, behold, I loose you this day from the chains which are on your hand.  If it seems good to you to come with me into Babylon, come, and I will take care of you; but if it seems bad to you to come with me into Babylon, don't: behold, all the land is before you; where it seems good and right to you to go, there go. ^4

Now while he was not yet gone back, Go back then, [said he], to [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]], the son of [[people/Shaphan|Shaphan]], whom the king of Babylon has made governor over the cities of Judah, and dwell with him among the people; or go wherever it seems right to you to go.  So the captain of the guard gave him food and a present, and let him go. ^5

Then went [[people/Jeremiah_6|Jeremiah]] to [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] to Mizpah, and lived with him among the people who were left in the land. ^6

Now when all the captains of the forces who were in the fields, even they and their men, heard that the king of Babylon had made [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] governor in the land, and had committed to him men, and women, and children, and of the poorest of the land, of those who were not carried away captive to Babylon; ^7

then they came to [[people/Gedaliah|Gedaliah]] to Mizpah, [to wit], [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]], and [[people/Johanan|Johanan]] and [[people/Jonathan_14|Jonathan]] the sons of [[people/Kareah|Kareah]], and [[people/Seraiah_3|Seraiah]] the son of [[people/Tanhumeth|Tanhumeth]], and the sons of [[people/Ephai|Ephai]] the Netophathite, and [[people/Jaazaniah|Jezaniah]] the son of the Maacathite, they and their men. ^8

[[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] the son of [[people/Shaphan|Shaphan]] swore to them and to their men, saying, Don't be afraid to serve the Chaldeans: dwell in the land, and serve the king of Babylon, and it shall be well with you. ^9

As for me, behold, I will dwell at Mizpah, to stand before the Chaldeans who shall come to us:  but you, gather you wine and summer fruits and oil, and put them in your vessels, and dwell in your cities that you have taken. ^10

Likewise when all the Jews who were in Moab, and among the children of [[people/Ben-ammi|Ammon]], and in Edom, and who were in all the countries, heard that the king of Babylon had left a remnant of Judah, and that he had set over them [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]], the son of [[people/Shaphan|Shaphan]]; ^11

then all the Jews returned out of all places where they were driven, and came to the land of Judah, to [[people/Gedaliah|Gedaliah]], to Mizpah, and gathered wine and summer fruits very much. ^12

Moreover [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], and all the captains of the forces who were in the fields, came to [[people/Gedaliah|Gedaliah]] to Mizpah, ^13

and said to him, Do you know that [[people/Baalis|Baalis]] the king of the children of Ammon has sent [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]] to take your life? But [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] didn't believe them. ^14

Then [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]] spoke to [[people/Gedaliah|Gedaliah]] in Mizpah secretly, saying, Please let me go, and I will kill [[people/Ishmael_2|Ishmael]] the son of [[people/Nethaniah|Nethaniah]], and no man shall know it: why should he take your life, that all the Jews who are gathered to you should be scattered, and the remnant of Judah perish? ^15

But [[people/Gedaliah|Gedaliah]] the son of [[people/Ahikam|Ahikam]] said to [[people/Johanan|Johanan]] the son of [[people/Kareah|Kareah]], You shall not do this thing; for you speak falsely of [[people/Ishmael_2|Ishmael]]. ^16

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