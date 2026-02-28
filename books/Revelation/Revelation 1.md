---
type: chapter
book: Revelation 
book_id: 66 
chapter: 1
verses: 20
---
# Revelation 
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
This is the Revelation of [[people/YHVH|Jesus Christ]], which [[people/YHVH_2|God]] gave him to show to his servants the things which must happen soon, which he sent and made known by his angel{or, messenger (here and wherever angel is mentioned)} to his servant, [[people/John_2|John]], ^1

who testified to [[people/YHVH|God]]'s word, and of the testimony of [[people/YHVH|Jesus Christ]], about everything that he saw. ^2

Blessed is he who reads and those who hear the words of the prophecy, and keep the things that are written in it, for the time is at hand. ^3

[[people/John_2|John]], to the seven assemblies that are in Asia:  Grace to you and peace, from God, who is and who was and who is to come; and from the seven Spirits who are before his throne; ^4

and from [[people/YHVH|Jesus Christ]], the faithful witness, the firstborn of the dead, and the ruler of the kings of the earth. To him who loves us, and washed us from our sins by his blood; ^5

and he made us to be a Kingdom, priests{Exodus 19:6; Isaiah 61:6} to his [[people/YHVH_2|God]] and [[people/YHVH_2|Father]]; to him be the glory and the dominion forever and ever.  Amen. ^6

Behold, he is coming with the clouds, and every eye will see him, including those who pierced him.  All the tribes of the earth will mourn over him.  Even so, Amen. ^7

"I am the Alpha and the Omega,{TR adds "the Beginning and the End"}" says the Lord God,{TR omits "God"} "who is and who was and who is to come, the [[people/YHVH|Almighty]]." ^8

I [[people/John_2|John]], your brother and partner with you in oppression, Kingdom, and perseverance in Christ [[people/YHVH|Jesus]], was on the isle that is called Patmos because of [[people/YHVH|God]]'s Word and the testimony of Jesus Christ. ^9

I was in the Spirit on the [[people/YHVH|Lord]]'s day, and I heard behind me a loud voice, like a trumpet ^10

saying, "{TR adds "I am the Alpha and the Omega, the First and the Last."}What you see, write in a book and send to the seven assemblies{TR adds "which are in Asia"}: to Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and to Laodicea." ^11

I turned to see the voice that spoke with me.  Having turned, I saw seven golden lampstands. ^12

And among the lampstands was one like a son of man,{Daniel 7:13} clothed with a robe reaching down to his feet, and with a golden sash around his chest. ^13

His head and his hair were white as white wool, like snow. His eyes were like a flame of fire. ^14

His feet were like burnished brass, as if it had been refined in a furnace.  His voice was like the voice of many waters. ^15

He had seven stars in his right hand.  Out of his mouth proceeded a sharp two-edged sword.  His face was like the sun shining at its brightest. ^16

When I saw him, I fell at his feet like a dead man. He laid his right hand on me, saying, "Don't be afraid. I am the first and the last, ^17

and the Living one.  I was dead, and behold, I am alive forevermore.  Amen.  I have the keys of Death and of Hades{or, Hell}. ^18

Write therefore the things which you have seen, and the things which are, and the things which will happen hereafter; ^19

the mystery of the seven stars which you saw in my right hand, and the seven golden lampstands.  The seven stars are the angels{or, messengers (here and wherever angels are mentioned)} of the seven assemblies.  The seven lampstands are seven assemblies. ^20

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