---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 3
verses: 21
---
# 1 Samuel 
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
The child [[people/Samuel_2|Samuel]] ministered to Yahweh before [[people/Eli|Eli]]. The word of Yahweh was precious in those days; there was no frequent vision. ^1

It happened at that time, when [[people/Eli|Eli]] was laid down in his place (now his eyes had begun to grow dim, so that he could not see), ^2

and the lamp of [[people/YHVH|God]] hadn't yet gone out, and [[people/Samuel_2|Samuel]] had laid down [to sleep], in the temple of Yahweh, where the ark of God was; ^3

that Yahweh called [[people/Samuel_2|Samuel]]; and he said, Here am I. ^4

He ran to [[people/Eli|Eli]], and said, Here am I; for you called me. He said, I didn't call; lie down again.  He went and lay down. ^5

Yahweh called yet again, [[people/Samuel_2|Samuel]].  Samuel arose and went to [[people/Eli|Eli]], and said, Here am I; for you called me.  He answered, I didn't call, my son; lie down again. ^6

Now [[people/Samuel_2|Samuel]] didn't yet know Yahweh, neither was the word of Yahweh yet revealed to him. ^7

Yahweh called [[people/Samuel_2|Samuel]] again the third time.  He arose and went to [[people/Eli|Eli]], and said, Here am I; for you called me. Eli perceived that Yahweh had called the child. ^8

Therefore [[people/Eli|Eli]] said to [[people/Samuel_2|Samuel]], Go, lie down:  and it shall be, if he call you, that you shall say, Speak, Yahweh; for your servant hears.  So Samuel went and lay down in his place. ^9

Yahweh came, and stood, and called as at other times, [[people/Samuel_2|Samuel]], Samuel. Then Samuel said, Speak; for your servant hears. ^10

Yahweh said to [[people/Samuel_2|Samuel]], Behold, I will do a thing in Israel, at which both the ears of everyone who hears it shall tingle. ^11

In that day I will perform against [[people/Eli|Eli]] all that I have spoken concerning his house, from the beginning even to the end. ^12

For I have told him that I will judge his house forever, for the iniquity which he knew, because his sons did bring a curse on themselves, and he didn't restrain them. ^13

Therefore I have sworn to the house of [[people/Eli|Eli]], that the iniquity of Eli's house shall not be expiated with sacrifice nor offering forever. ^14

[[people/Samuel_2|Samuel]] lay until the morning, and opened the doors of the house of Yahweh.  Samuel feared to show [[people/Eli|Eli]] the vision. ^15

Then [[people/Eli|Eli]] called [[people/Samuel_2|Samuel]], and said, Samuel, my son. He said, Here am I. ^16

He said, "What is the thing that [Yahweh] has spoken to you? Please don't hide it from me.  [[people/YHVH|God]] do so to you, and more also, if you hide anything from me of all the things that he spoke to you." ^17

[[people/Samuel_2|Samuel]] told him every whit, and hid nothing from him. He said, It is Yahweh:  let him do what seems him good. ^18

[[people/Samuel_2|Samuel]] grew, and Yahweh was with him, and did let none of his words fall to the ground. ^19

All Israel from Dan even to Beersheba knew that [[people/Samuel_2|Samuel]] was established to be a prophet of Yahweh. ^20

Yahweh appeared again in Shiloh; for Yahweh revealed himself to [[people/Samuel_2|Samuel]] in Shiloh by the word of Yahweh. ^21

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