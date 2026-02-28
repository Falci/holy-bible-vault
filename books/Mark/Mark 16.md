---
type: chapter
book: Mark 
book_id: 41 
chapter: 16
verses: 20
---
# Mark 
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
When the Sabbath was past, [[people/Mary|Mary]] Magdalene, and Mary the mother of [[people/James_3|James]], and [[people/Salome|Salome]], bought spices, that they might come and anoint him. ^1

Very early on the first day of the week, they came to the tomb when the sun had risen. ^2

They were saying among themselves, "Who will roll away the stone from the door of the tomb for us?" ^3

for it was very big.  Looking up, they saw that the stone was rolled back. ^4

Entering into the tomb, they saw a young man sitting on the right side, dressed in a white robe, and they were amazed. ^5

He said to them, "Don't be amazed.  You seek [[people/YHVH|Jesus]], the [[people/YHVH|Nazarene]], who has been crucified.  He has risen. He is not here.  Behold, the place where they laid him! ^6

But go, tell his disciples and [[people/Simon|Peter]], 'He goes before you into Galilee.  There you will see him, as he said to you.'" ^7

They went out,{TR adds "quickly"} and fled from the tomb, for trembling and astonishment had come on them. They said nothing to anyone; for they were afraid. ^8

Now when he had risen early on the first day of the week, he appeared first to [[people/Mary_2|Mary Magdalene]], from whom he had cast out seven demons. ^9

She went and told those who had been with him, as they mourned and wept. ^10

When they heard that he was alive, and had been seen by her, they disbelieved. ^11

After these things he was revealed in another form to two of them, as they walked, on their way into the country. ^12

They went away and told it to the rest.  They didn't believe them, either. ^13

Afterward he was revealed to the eleven themselves as they sat at the table, and he rebuked them for their unbelief and hardness of heart, because they didn't believe those who had seen him after he had risen. ^14

He said to them, "Go into all the world, and preach the Good News to the whole creation. ^15

He who believes and is baptized will be saved; but he who disbelieves will be condemned. ^16

These signs will accompany those who believe:  in my name they will cast out demons; they will speak with new languages; ^17

they will take up serpents; and if they drink any deadly thing, it will in no way hurt them; they will lay hands on the sick, and they will recover." ^18

So then the [[people/YHVH|Lord Jesus]], after he had spoken to them, was received up into heaven, and sat down at the right hand of [[people/YHVH|God]]. ^19

They went out, and preached everywhere, the [[people/YHVH|Lord]] working with them, and confirming the word by the signs that followed.  Amen. ^20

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