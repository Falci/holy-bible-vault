---
type: chapter
book: John 
book_id: 43 
chapter: 20
verses: 31
---
# John 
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
## Chapter 20
Now on the first day of the week, [[people/Mary_2|Mary Magdalene]] went early, while it was still dark, to the tomb, and saw the stone taken away from the tomb. ^1

Therefore she ran and came to [[people/Simon|Simon Peter]], and to the other disciple whom [[people/YHVH|Jesus]] loved, and said to them, "They have taken away the [[people/YHVH|Lord]] out of the tomb, and we don't know where they have laid him!" ^2

Therefore [[people/Simon|Peter]] and the other disciple went out, and they went toward the tomb. ^3

They both ran together.  The other disciple outran [[people/Simon|Peter]], and came to the tomb first. ^4

Stooping and looking in, he saw the linen cloths lying, yet he didn't enter in. ^5

Then [[people/Simon|Simon Peter]] came, following him, and entered into the tomb. He saw the linen cloths lying, ^6

and the cloth that had been on his head, not lying with the linen cloths, but rolled up in a place by itself. ^7

So then the other disciple who came first to the tomb also entered in, and he saw and believed. ^8

For as yet they didn't know the Scripture, that he must rise from the dead. ^9

So the disciples went away again to their own homes. ^10

But [[people/Mary_2|Mary]] was standing outside at the tomb weeping.  So, as she wept, she stooped and looked into the tomb, ^11

and she saw two angels in white sitting, one at the head, and one at the feet, where the body of [[people/YHVH|Jesus]] had lain. ^12

They told her, "Woman, why are you weeping?"  She said to them, "Because they have taken away my [[people/YHVH|Lord]], and I don't know where they have laid him." ^13

When she had said this, she turned around and saw [[people/YHVH|Jesus]] standing, and didn't know that it was Jesus. ^14

[[people/YHVH|Jesus]] said to her, "Woman, why are you weeping? Who are you looking for?"  She, supposing him to be the gardener, said to him, "Sir, if you have carried him away, tell me where you have laid him, and I will take him away." ^15

[[people/YHVH|Jesus]] said to her, "[[people/Mary_2|Mary]]." She turned and said to him, "Rhabbouni!" which is to say, "[[people/YHVH|Teacher]]!" ^16

[[people/YHVH|Jesus]] said to her, "Don't touch me, for I haven't yet ascended to my [[people/YHVH_2|Father]]; but go to my brothers, and tell them, 'I am ascending to my Father and your Father, to my [[people/YHVH_2|God]] and your God.'" ^17

[[people/Mary_2|Mary Magdalene]] came and told the disciples that she had seen the [[people/YHVH|Lord]], and that he had said these things to her. ^18

When therefore it was evening, on that day, the first day of the week, and when the doors were locked where the disciples were assembled, for fear of the Jews, [[people/YHVH|Jesus]] came and stood in the midst, and said to them, "Peace be to you." ^19

When he had said this, he showed them his hands and his side. The disciples therefore were glad when they saw the [[people/YHVH|Lord]]. ^20

[[people/YHVH|Jesus]] therefore said to them again, "Peace be to you. As the [[people/YHVH_2|Father]] has sent me, even so I send you." ^21

When he had said this, he breathed on them, and said to them, "Receive the Holy Spirit! ^22

Whoever's sins you forgive, they are forgiven them. Whoever's sins you retain, they have been retained." ^23

But [[people/Thomas|Thomas]], one of the twelve, called [[people/Thomas|Didymus]], wasn't with them when [[people/YHVH|Jesus]] came. ^24

The other disciples therefore said to him, "We have seen the [[people/YHVH|Lord]]!"  But he said to them, "Unless I see in his hands the print of the nails, and put my hand into his side, I will not believe." ^25

After eight days again his disciples were inside, and [[people/Thomas|Thomas]] was with them.  [[people/YHVH|Jesus]] came, the doors being locked, and stood in the midst, and said, "Peace be to you." ^26

Then he said to [[people/Thomas|Thomas]], "Reach here your finger, and see my hands.  Reach here your hand, and put it into my side. Don't be unbelieving, but believing." ^27

[[people/Thomas|Thomas]] answered him, "My [[people/YHVH|Lord]] and my [[people/YHVH|God]]!" ^28

[[people/YHVH|Jesus]] said to him, "Because you have seen me,{TR adds " Thomas,"} you have believed.  Blessed are those who have not seen, and have believed." ^29

Therefore [[people/YHVH|Jesus]] did many other signs in the presence of his disciples, which are not written in this book; ^30

but these are written, that you may believe that [[people/YHVH|Jesus]] is the [[people/YHVH|Christ]], the [[people/YHVH|Son of God]], and that believing you may have life in his name. ^31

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