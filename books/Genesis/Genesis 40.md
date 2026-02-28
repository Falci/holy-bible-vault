---
type: chapter
book: Genesis 
book_id: 1 
chapter: 40
verses: 23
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
## Chapter 40
It happened after these things, that the butler of the king of Egypt and his baker offended their lord, the king of Egypt. ^1

[[people/Pharaoh_2|Pharaoh]] was angry with his two officers, the chief cupbearer and the chief baker. ^2

He put them in custody in the house of the captain of the guard, into the prison, the place where [[people/Joseph|Joseph]] was bound. ^3

The captain of the guard assigned them to [[people/Joseph|Joseph]], and he took care of them.  They stayed in prison many days. ^4

They both dreamed a dream, each man his dream, in one night, each man according to the interpretation of his dream, the cupbearer and the baker of the king of Egypt, who were bound in the prison. ^5

[[people/Joseph|Joseph]] came in to them in the morning, and saw them, and saw that they were sad. ^6

He asked [[people/Pharaoh_2|Pharaoh]]'s officers who were with him in custody in his master's house, saying, "Why do you look so sad today?" ^7

They said to him, "We have dreamed a dream, and there is no one who can interpret it."  [[people/Joseph|Joseph]] said to them, "Don't interpretations belong to [[people/YHVH|God]]?  Please tell it to me." ^8

The chief cupbearer told his dream to [[people/Joseph|Joseph]], and said to him, "In my dream, behold, a vine was in front of me, ^9

and in the vine were three branches.  It was as though it budded, its blossoms shot forth, and the clusters of it brought forth ripe grapes. ^10

[[people/Pharaoh_2|Pharaoh]]'s cup was in my hand; and I took the grapes, and pressed them into Pharaoh's cup, and I gave the cup into Pharaoh's hand." ^11

[[people/Joseph|Joseph]] said to him, "This is the interpretation of it: the three branches are three days. ^12

Within three more days, [[people/Pharaoh_2|Pharaoh]] will lift up your head, and restore you to your office.  You will give Pharaoh's cup into his hand, the way you did when you were his cupbearer. ^13

But remember me when it will be well with you, and show kindness, please, to me, and make mention of me to [[people/Pharaoh_2|Pharaoh]], and bring me out of this house. ^14

For indeed, I was stolen away out of the land of the Hebrews, and here also have I done nothing that they should put me into the dungeon." ^15

When the chief baker saw that the interpretation was good, he said to [[people/Joseph|Joseph]], "I also was in my dream, and behold, three baskets of white bread were on my head. ^16

In the uppermost basket there was all kinds of baked food for [[people/Pharaoh_2|Pharaoh]], and the birds ate them out of the basket on my head." ^17

[[people/Joseph|Joseph]] answered, "This is the interpretation of it. The three baskets are three days. ^18

Within three more days, [[people/Pharaoh_2|Pharaoh]] will lift up your head from off you, and will hang you on a tree; and the birds will eat your flesh from off you." ^19

It happened the third day, which was [[people/Pharaoh_2|Pharaoh]]'s birthday, that he made a feast for all his servants, and he lifted up the head of the chief cupbearer and the head of the chief baker among his servants. ^20

He restored the chief cupbearer to his position again, and he gave the cup into [[people/Pharaoh_2|Pharaoh]]'s hand; ^21

but he hanged the chief baker, as [[people/Joseph|Joseph]] had interpreted to them. ^22

Yet the chief cupbearer didn't remember [[people/Joseph|Joseph]], but forgot him. ^23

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