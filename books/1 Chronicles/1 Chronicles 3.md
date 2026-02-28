---
type: chapter
book: 1 Chronicles 
book_id: 13 
chapter: 3
verses: 24
---
# 1 Chronicles 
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
## Chapter 3
Now these were the sons of [[people/David|David]], who were born to him in Hebron: the firstborn, [[people/Amnon|Amnon]], of [[people/Ahinoam_2|Ahinoam]] the Jezreelitess; the second, [[people/Chileab|Daniel]], of [[people/Abigail|Abigail]] the Carmelitess; ^1

the third, [[people/Absalom|Absalom]] the son of [[people/Maacah_2|Maacah]] the daughter of [[people/Talmai_2|Talmai]] king of Geshur; the fourth, [[people/Adonijah|Adonijah]] the son of [[people/Haggith|Haggith]]; ^2

the fifth, [[people/Shephatiah|Shephatiah]] of [[people/Abital|Abital]]; the sixth, [[people/Ithream|Ithream]] by [[people/Eglah|Eglah]] his wife: ^3

six were born to him in Hebron; and there he reigned seven years and six months.  In Jerusalem he reigned thirty-three years; ^4

and these were born to him in Jerusalem:  [[people/Shammua_2|Shimea]], and [[people/Shobab|Shobab]], and [[people/Nathan|Nathan]], and [[people/Solomon|Solomon]], four, of Bathshua the daughter of [[people/Eliam|Ammiel]]; ^5

and [[people/Ibhar|Ibhar]], and [[people/Elishua|Elishama]], and [[people/Eliphelet_3|Eliphelet]], ^6

and [[people/Nogah|Nogah]], and [[people/Nepheg_2|Nepheg]], and [[people/Japhia_2|Japhia]], ^7

and [[people/Elishama_2|Elishama]], and [[people/Eliada|Eliada]], and [[people/Eliphelet|Eliphelet]], nine. ^8

All these were the sons of [[people/David|David]], besides the sons of the concubines; and [[people/Tamar_2|Tamar]] was their sister. ^9

[[people/Solomon|Solomon]]'s son was [[people/Rehoboam|Rehoboam]], [[people/Abijam|Abijah]] his son, [[people/Asa|Asa]] his son, [[people/Jehoshaphat_3|Jehoshaphat]] his son, ^10

[[people/Jehoram|Joram]] his son, [[people/Ahaziah_2|Ahaziah]] his son, [[people/Joash_3|Joash]] his son, ^11

[[people/Amaziah|Amaziah]] his son, Azariah his son, Jotham his son, ^12

[[people/Ahaz|Ahaz]] his son, [[people/Hezekiah|Hezekiah]] his son, [[people/Manasseh_3|Manasseh]] his son, ^13

[[people/Amon_2|Amon]] his son, [[people/Josiah|Josiah]] his son. ^14

The sons of [[people/Josiah|Josiah]]:  the firstborn [[people/Jehoahaz_2|Johanan]], the second [[people/Eliakim_2|Jehoiakim]], the third [[people/Mattaniah|Zedekiah]], the fourth [[people/Shallum_4|Shallum]]. ^15

The sons of [[people/Eliakim_2|Jehoiakim]]:  [[people/Jehoiachin|Jeconiah]] his son, [[people/Zedekiah_2|Zedekiah]] his son. ^16

The sons of [[people/Jehoiachin|Jeconiah]], the captive:  [[people/Shealtiel|Shealtiel]] his son, ^17

and [[people/Malchiram|Malchiram]], and [[people/Pedaiah_2|Pedaiah]], and [[people/Shenazzar|Shenazzar]], [[people/Jekamiah_2|Jekamiah]], [[people/Hoshama|Hoshama]], and [[people/Nedabiah|Nedabiah]]. ^18

The sons of [[people/Pedaiah_2|Pedaiah]]:  [[people/Zerubbabel|Zerubbabel]], and [[people/Shimei_4|Shimei]].  The sons of Zerubbabel:  [[people/Meshullam_2|Meshullam]], and [[people/Hananiah|Hananiah]]; and [[people/Shelomith_2|Shelomith]] was their sister; ^19

and [[people/Hashubah|Hashubah]], and [[people/Ohel|Ohel]], and [[people/Berechiah|Berechiah]], and [[people/Hasadiah|Hasadiah]], Jushab Hesed, five. ^20

The sons of [[people/Hananiah|Hananiah]]:  [[people/Pelatiah|Pelatiah]], and [[people/Jeshaiah|Jeshaiah]]; the sons of [[people/Rephaiah|Rephaiah]], the sons of [[people/Arnan|Arnan]], the sons of [[people/Obadiah_2|Obadiah]], the sons of [[people/Shecaniah|Shecaniah]]. ^21

The sons of [[people/Shecaniah|Shecaniah]]:  [[people/Shemaiah_2|Shemaiah]].  The sons of Shemaiah:  [[people/Hattush|Hattush]], and [[people/Igal_3|Igal]], and [[people/Bariah|Bariah]], and [[people/Neariah|Neariah]], and [[people/Shaphat_3|Shaphat]], six. ^22

The sons of [[people/Neariah|Neariah]]:  [[people/Elioenai|Elioenai]], and [[people/Hizkiah|Hizkiah]], and [[people/Azrikam|Azrikam]], three. ^23

The sons of [[people/Elioenai|Elioenai]]:  [[people/Hodaviah|Hodaviah]], and [[people/Eliashib|Eliashib]], and [[people/Pelaiah|Pelaiah]], and [[people/Akkub|Akkub]], and [[people/Johanan_2|Johanan]], and [[people/Delaiah|Delaiah]], and [[people/Anani|Anani]], seven. ^24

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