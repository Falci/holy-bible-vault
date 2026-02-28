---
type: chapter
book: John 
book_id: 43 
chapter: 21
verses: 25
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
## Chapter 21
After these things, [[people/YHVH|Jesus]] revealed himself again to the disciples at the sea of Tiberias.  He revealed himself this way. ^1

[[people/Simon|Simon Peter]], [[people/Thomas|Thomas]] called [[people/Thomas|Didymus]], [[people/Bartholomew|Nathanael]] of Cana in Galilee, and the sons of [[people/Zebedee|Zebedee]], and two others of his disciples were together. ^2

[[people/Simon|Simon Peter]] said to them, "I'm going fishing." They told him, "We are also coming with you." They immediately went out, and entered into the boat. That night, they caught nothing. ^3

But when day had already come, [[people/YHVH|Jesus]] stood on the beach, yet the disciples didn't know that it was Jesus. ^4

[[people/YHVH|Jesus]] therefore said to them, "Children, have you anything to eat?" They answered him, "No." ^5

He said to them, "Cast the net on the right side of the boat, and you will find some."  They cast it therefore, and now they weren't able to draw it in for the multitude of fish. ^6

That disciple therefore whom [[people/YHVH|Jesus]] loved said to [[people/Simon|Peter]], "It's the [[people/YHVH|Lord]]!"  So when [[people/Simon|Simon Peter]] heard that it was the Lord, he wrapped his coat around him (for he was naked), and threw himself into the sea. ^7

But the other disciples came in the little boat (for they were not far from the land, but about two hundred cubits{200 cubits is about 100 yards or about 91 meters} away), dragging the net full of fish. ^8

So when they got out on the land, they saw a fire of coals there, and fish laid on it, and bread. ^9

[[people/YHVH|Jesus]] said to them, "Bring some of the fish which you have just caught." ^10

[[people/Simon|Simon Peter]] went up, and drew the net to land, full of great fish, one hundred fifty-three; and even though there were so many, the net wasn't torn. ^11

[[people/YHVH|Jesus]] said to them, "Come and eat breakfast." None of the disciples dared inquire of him, "Who are you?" knowing that it was the [[people/YHVH|Lord]]. ^12

Then [[people/YHVH|Jesus]] came and took the bread, gave it to them, and the fish likewise. ^13

This is now the third time that [[people/YHVH|Jesus]] was revealed to his disciples, after he had risen from the dead. ^14

So when they had eaten their breakfast, [[people/YHVH|Jesus]] said to [[people/Simon|Simon]] Peter, "Simon, son of Jonah, do you love me more than these?" He said to him, "Yes, [[people/YHVH|Lord]]; you know that I have affection for you." He said to him, "Feed my lambs." ^15

He said to him again a second time, "[[people/Simon|Simon]], son of Jonah, do you love me?"  He said to him, "Yes, [[people/YHVH|Lord]]; you know that I have affection for you."  He said to him, "Tend my sheep." ^16

He said to him the third time, "[[people/Simon|Simon]], son of Jonah, do you have affection for me?"  [[people/Simon|Peter]] was grieved because he asked him the third time, "Do you have affection for me?" He said to him, "[[people/YHVH|Lord]], you know everything.  You know that I have affection for you."  [[people/YHVH|Jesus]] said to him, "Feed my sheep. ^17

Most certainly I tell you, when you were young, you dressed yourself, and walked where you wanted to.  But when you are old, you will stretch out your hands, and another will dress you, and carry you where you don't want to go." ^18

Now he said this, signifying by what kind of death he would glorify [[people/YHVH|God]].  When he had said this, he said to him, "Follow me." ^19

Then [[people/Simon|Peter]], turning around, saw a disciple following. This was the disciple whom [[people/YHVH|Jesus]] sincerely loved, the one who had also leaned on Jesus' breast at the supper and asked, "[[people/YHVH|Lord]], who is going to betray You?" ^20

[[people/Simon|Peter]] seeing him, said to [[people/YHVH|Jesus]], "[[people/YHVH|Lord]], what about this man?" ^21

[[people/YHVH|Jesus]] said to him, "If I desire that he stay until I come, what is that to you?  You follow me." ^22

This saying therefore went out among the brothers{The word for "brothers" here may be also correctly translated "brothers and sisters" or "siblings."}, that this disciple wouldn't die. Yet [[people/YHVH|Jesus]] didn't say to him that he wouldn't die, but, "If I desire that he stay until I come, what is that to you?" ^23

This is the disciple who testifies about these things, and wrote these things.  We know that his witness is true. ^24

There are also many other things which [[people/YHVH|Jesus]] did, which if they would all be written, I suppose that even the world itself wouldn't have room for the books that would be written. ^25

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