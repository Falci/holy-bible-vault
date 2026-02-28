---
type: chapter
book: Genesis 
book_id: 1 
chapter: 48
verses: 22
---
# Genesis 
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
## Chapter 48
It happened after these things, that someone said to [[people/Joseph|Joseph]], "Behold, your father is sick."  He took with him his two sons, [[people/Manasseh|Manasseh]] and [[people/Ephraim|Ephraim]]. ^1

Someone told [[people/Jacob|Jacob]], and said, "Behold, your son [[people/Joseph|Joseph]] comes to you," and [[people/Jacob|Israel]] strengthened himself, and sat on the bed. ^2

[[people/Jacob|Jacob]] said to [[people/Joseph|Joseph]], "[[people/YHVH|God Almighty]] appeared to me at Luz in the land of Canaan, and blessed me, ^3

and said to me, 'Behold, I will make you fruitful, and multiply you, and I will make of you a company of peoples, and will give this land to your seed after you for an everlasting possession.' ^4

Now your two sons, who were born to you in the land of Egypt before I came to you into Egypt, are mine; [[people/Ephraim|Ephraim]] and [[people/Manasseh|Manasseh]], even as [[people/Reuben|Reuben]] and [[people/Simeon|Simeon]], will be mine. ^5

Your issue, who you become the father of after them, will be yours. They will be called after the name of their brothers in their inheritance. ^6

As for me, when I came from Paddan, [[people/Rachel|Rachel]] died by me in the land of Canaan in the way, when there was still some distance to come to Ephrath, and I buried her there in the way to Ephrath (the same is Bethlehem)." ^7

[[people/Jacob|Israel]] saw [[people/Joseph|Joseph]]'s sons, and said, "Who are these?" ^8

[[people/Joseph|Joseph]] said to his father, "They are my sons, whom [[people/YHVH|God]] has given me here."  He said, "Please bring them to me, and I will bless them." ^9

Now the eyes of [[people/Jacob|Israel]] were dim for age, so that he couldn't see. He brought them near to him; and he kissed them, and embraced them. ^10

[[people/Jacob|Israel]] said to [[people/Joseph|Joseph]], "I didn't think I would see your face, and behold, [[people/YHVH|God]] has let me see your seed also." ^11

[[people/Joseph|Joseph]] brought them out from between his knees, and he bowed himself with his face to the earth. ^12

[[people/Joseph|Joseph]] took them both, [[people/Ephraim|Ephraim]] in his right hand toward [[people/Jacob|Israel]]'s left hand, and [[people/Manasseh|Manasseh]] in his left hand toward Israel's right hand, and brought them near to him. ^13

[[people/Jacob|Israel]] stretched out his right hand, and laid it on [[people/Ephraim|Ephraim]]'s head, who was the younger, and his left hand on [[people/Manasseh|Manasseh]]'s head, guiding his hands knowingly, for Manasseh was the firstborn. ^14

He blessed [[people/Joseph|Joseph]], and said, "The [[people/YHVH|God]] before whom my fathers [[people/Abram|Abraham]] and [[people/Isaac|Isaac]] did walk, the God who has fed me all my life long to this day, ^15

the angel who has redeemed me from all evil, bless the lads, and let my name be named on them, and the name of my fathers [[people/Abram|Abraham]] and [[people/Isaac|Isaac]].  Let them grow into a multitude in the midst of the earth." ^16

When [[people/Joseph|Joseph]] saw that his father laid his right hand on the head of [[people/Ephraim|Ephraim]], it displeased him.  He held up his father's hand, to remove it from Ephraim's head to [[people/Manasseh|Manasseh]]'s head. ^17

[[people/Joseph|Joseph]] said to his father, "Not so, my father; for this is the firstborn; put your right hand on his head." ^18

His father refused, and said, "I know, my son, I know. He also will become a people, and he also will be great. However, his younger brother will be greater than he, and his seed will become a multitude of nations." ^19

He blessed them that day, saying, "In you will [[people/Jacob|Israel]] bless, saying, '[[people/YHVH|God]] make you as [[people/Ephraim|Ephraim]] and as [[people/Manasseh|Manasseh]]'" He set Ephraim before Manasseh. ^20

[[people/Jacob|Israel]] said to [[people/Joseph|Joseph]], "Behold, I am dying, but God will be with you, and bring you again to the land of your fathers. ^21

Moreover I have given to you one portion above your brothers, which I took out of the hand of the Amorite with my sword and with my bow." ^22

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