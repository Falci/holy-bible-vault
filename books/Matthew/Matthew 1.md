---
type: chapter
book: Matthew 
book_id: 40 
chapter: 1
verses: 25
---
# Matthew 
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
## Chapter 1
The book of the genealogy of [[people/YHVH|Jesus]] Christ{Christ (Greek) and Messiah (Hebrew) both mean "Anointed One"}, the son of David, the son of Abraham. ^1

[[people/Abram|Abraham]] became the father of [[people/Isaac|Isaac]].  Isaac became the father of [[people/Jacob|Jacob]].  Jacob became the father of [[people/Judah|Judah]] and his brothers. ^2

[[people/Judah|Judah]] became the father of [[people/Perez|Perez]] and [[people/Zerah_3|Zerah]] by [[people/Tamar|Tamar]]. Perez became the father of [[people/Hezron_2|Hezron]].  Hezron became the father of [[people/Ram|Ram]]. ^3

[[people/Ram|Ram]] became the father of [[people/Amminadab|Amminadab]].  Amminadab became the father of [[people/Nahshon|Nahshon]].  Nahshon became the father of [[people/Salmon|Salmon]]. ^4

[[people/Salmon|Salmon]] became the father of [[people/Boaz|Boaz]] by [[people/Rahab|Rahab]].  Boaz became the father of [[people/Obed|Obed]] by [[people/Ruth|Ruth]].  Obed became the father of [[people/Jesse|Jesse]]. ^5

[[people/Jesse|Jesse]] became the father of [[people/David|David]] the king.  David became the father of [[people/Solomon|Solomon]] by her who had been the wife of [[people/Uriah|Uriah]]. ^6

[[people/Solomon|Solomon]] became the father of [[people/Rehoboam|Rehoboam]].  Rehoboam became the father of [[people/Abijam|Abijah]].  Abijah became the father of [[people/Asa|Asa]]. ^7

[[people/Asa|Asa]] became the father of [[people/Jehoshaphat_3|Jehoshaphat]].  Jehoshaphat became the father of [[people/Jehoram|Joram]].  Joram became the father of [[people/Azariah_3|Uzziah]]. ^8

[[people/Azariah_3|Uzziah]] became the father of [[people/Jotham_2|Jotham]].  Jotham became the father of [[people/Ahaz|Ahaz]].  Ahaz became the father of [[people/Hezekiah|Hezekiah]]. ^9

[[people/Hezekiah|Hezekiah]] became the father of [[people/Manasseh_3|Manasseh]].  Manasseh became the father of [[people/Amon_2|Amon]].  Amon became the father of [[people/Josiah|Josiah]]. ^10

[[people/Josiah|Josiah]] became the father of Jechoniah and his brothers, at the time of the exile to Babylon. ^11

After the exile to Babylon, Jechoniah became the father of [[people/Shealtiel|Shealtiel]]. Shealtiel became the father of [[people/Zerubbabel_2|Zerubbabel]]. ^12

[[people/Zerubbabel_2|Zerubbabel]] became the father of Abiud.  Abiud became the father of [[people/Eliakim_4|Eliakim]].  Eliakim became the father of [[people/Azor|Azor]]. ^13

[[people/Azor|Azor]] became the father of Sadoc.  Sadoc became the father of [[people/Achim|Achim]]. Achim became the father of [[people/Eliud|Eliud]]. ^14

[[people/Eliud|Eliud]] became the father of [[people/Eleazar_9|Eleazar]].  Eleazar became the father of [[people/Matthan|Matthan]].  Matthan became the father of [[people/Jacob_2|Jacob]]. ^15

[[people/Jacob_2|Jacob]] became the father of [[people/Joseph_6|Joseph]], the husband of [[people/Mary|Mary]], from whom was born [[people/YHVH|Jesus]]{"Jesus" means "Salvation."}, who is called Christ. ^16

So all the generations from [[people/Abram|Abraham]] to [[people/David|David]] are fourteen generations; from David to the exile to Babylon fourteen generations; and from the carrying away to Babylon to the Christ, fourteen generations. ^17

Now the birth of [[people/YHVH|Jesus Christ]] was like this; for after his mother, [[people/Mary|Mary]], was engaged to [[people/Joseph_6|Joseph]], before they came together, she was found pregnant by the Holy Spirit. ^18

[[people/Joseph_6|Joseph]], her husband, being a righteous man, and not willing to make her a public example, intended to put her away secretly. ^19

But when he thought about these things, behold, an angel of the [[people/YHVH|Lord]] appeared to him in a dream, saying, "[[people/Joseph_6|Joseph]], son of David, don't be afraid to take to yourself [[people/Mary|Mary]], your wife, for that which is conceived in her is of the Holy Spirit. ^20

She shall bring forth a son.  You shall call his name [[people/YHVH|Jesus]], for it is he who shall save his people from their sins." ^21

Now all this has happened, that it might be fulfilled which was spoken by the [[people/YHVH|Lord]] through the prophet, saying, ^22

"Behold, the virgin shall be with child, and shall bring forth a son. They shall call his name [[people/YHVH|Immanuel]];" which is, being interpreted, "God with us."{Isaiah 7:14} ^23

[[people/Joseph_6|Joseph]] arose from his sleep, and did as the angel of the [[people/YHVH|Lord]] commanded him, and took his wife to himself; ^24

and didn't know her sexually until she had brought forth her firstborn son.  He named him [[people/YHVH|Jesus]]. ^25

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