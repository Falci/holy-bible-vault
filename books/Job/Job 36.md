---
type: chapter
book: Job 
book_id: 18 
chapter: 36
verses: 33
---
# Job 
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
## Chapter 36
[[people/Elihu_5|Elihu]] also continued, and said, ^1

"Bear with me a little, and I will show you; for I still have something to say on [[people/YHVH|God]]'s behalf. ^2

I will get my knowledge from afar, and will ascribe righteousness to my [[people/YHVH|Maker]]. ^3

For truly my words are not false.  One who is perfect in knowledge is with you. ^4

"Behold, [[people/YHVH|God]] is mighty, and doesn't despise anyone. He is mighty in strength of understanding. ^5

He doesn't preserve the life of the wicked, but gives to the afflicted their right. ^6

He doesn't withdraw his eyes from the righteous, but with kings on the throne, he sets them forever, and they are exalted. ^7

If they are bound in fetters, and are taken in the cords of afflictions, ^8

then he shows them their work, and their transgressions, that they have behaved themselves proudly. ^9

He also opens their ears to instruction, and commands that they return from iniquity. ^10

If they listen and serve him, they shall spend their days in prosperity, and their years in pleasures. ^11

But if they don't listen, they shall perish by the sword; they shall die without knowledge. ^12

"But those who are godless in heart lay up anger. They don't cry for help when he binds them. ^13

They die in youth.  Their life perishes among the unclean. ^14

He delivers the afflicted by their affliction, and opens their ear in oppression. ^15

Yes, he would have allured you out of distress, into a broad place, where there is no restriction.  That which is set on your table would be full of fatness. ^16

"But you are full of the judgment of the wicked. Judgment and justice take hold of you. ^17

Don't let riches entice you to wrath, neither let the great size of a bribe turn you aside. ^18

Would your wealth sustain you in distress, or all the might of your strength? ^19

Don't desire the night, when people are cut off in their place. ^20

Take heed, don't regard iniquity; for you have chosen this rather than affliction. ^21

Behold, [[people/YHVH|God]] is exalted in his power.  Who is a teacher like him? ^22

Who has prescribed his way for him?  Or who can say, 'You have committed unrighteousness?' ^23

"Remember that you magnify his work, whereof men have sung. ^24

All men have looked thereon.  Man sees it afar off. ^25

Behold, [[people/YHVH|God]] is great, and we don't know him.  The number of his years is unsearchable. ^26

For he draws up the drops of water, which distill in rain from his vapor, ^27

Which the skies pour down and which drop on man abundantly. ^28

Yes, can any understand the spreading of the clouds, and the thunderings of his pavilion? ^29

Behold, he spreads his light around him.  He covers the bottom of the sea. ^30

For by these he judges the people.  He gives food in abundance. ^31

He covers his hands with the lightning, and commands it to strike the mark. ^32

Its noise tells about him, and the livestock also concerning the storm that comes up. ^33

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