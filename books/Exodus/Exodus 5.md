---
type: chapter
book: Exodus 
book_id: 2 
chapter: 5
verses: 23
---
# Exodus 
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
## Chapter 5
Afterward [[people/Moses|Moses]] and [[people/Aaron|Aaron]] came, and said to [[people/Pharaoh_4|Pharaoh]], "This is what Yahweh, the God of Israel, says, 'Let my people go, that they may hold a feast to me in the wilderness.'" ^1

[[people/Pharaoh_4|Pharaoh]] said, "Who is Yahweh, that I should listen to his voice to let Israel go?  I don't know Yahweh, and moreover I will not let Israel go." ^2

They said, "The [[people/YHVH|God]] of the Hebrews has met with us. Please let us go three days' journey into the wilderness, and sacrifice to Yahweh, our God, lest he fall on us with pestilence, or with the sword." ^3

The king of Egypt said to them, "Why do you, [[people/Moses|Moses]] and [[people/Aaron|Aaron]], take the people from their work?  Get back to your burdens!" ^4

[[people/Pharaoh_4|Pharaoh]] said, "Behold, the people of the land are now many, and you make them rest from their burdens." ^5

The same day [[people/Pharaoh_4|Pharaoh]] commanded the taskmasters of the people, and their officers, saying, ^6

"You shall no longer give the people straw to make brick, as before. Let them go and gather straw for themselves. ^7

The number of the bricks, which they made before, you require from them.  You shall not diminish anything of it, for they are idle; therefore they cry, saying, 'Let us go and sacrifice to our [[people/YHVH|God]].' ^8

Let heavier work be laid on the men, that they may labor therein; and don't let them pay any attention to lying words." ^9

The taskmasters of the people went out, and their officers, and they spoke to the people, saying, This is what [[people/Pharaoh_4|Pharaoh]] says: "I will not give you straw. ^10

Go yourselves, get straw where you can find it, for nothing of your work shall be diminished." ^11

So the people were scattered abroad throughout all the land of Egypt to gather stubble for straw. ^12

The taskmasters were urgent saying, "Fulfill your work quota daily, as when there was straw!" ^13

The officers of the children of [[people/Jacob|Israel]], whom [[people/Pharaoh_4|Pharaoh]]'s taskmasters had set over them, were beaten, and demanded, "Why haven't you fulfilled your quota both yesterday and today, in making brick as before?" ^14

Then the officers of the children of [[people/Jacob|Israel]] came and cried to [[people/Pharaoh_4|Pharaoh]], saying, "Why do you deal this way with your servants? ^15

No straw is given to your servants, and they tell us, 'Make brick!' and behold, your servants are beaten; but the fault is in your own people." ^16

But he said, "You are idle!  You are idle!  Therefore you say, 'Let us go and sacrifice to Yahweh.' ^17

Go therefore now, and work, for no straw shall be given to you, yet shall you deliver the same number of bricks!" ^18

The officers of the children of [[people/Jacob|Israel]] saw that they were in trouble, when it was said, "You shall not diminish anything from your daily quota of bricks!" ^19

They met [[people/Moses|Moses]] and [[people/Aaron|Aaron]], who stood in the way, as they came forth from [[people/Pharaoh_4|Pharaoh]]: ^20

and they said to them, "May Yahweh look at you, and judge, because you have made us a stench to be abhorred in the eyes of [[people/Pharaoh_4|Pharaoh]], and in the eyes of his servants, to put a sword in their hand to kill us." ^21

[[people/Moses|Moses]] returned to Yahweh, and said, "Lord, why have you brought trouble on this people?  Why is it that you have sent me? ^22

For since I came to [[people/Pharaoh_4|Pharaoh]] to speak in your name, he has brought trouble on this people; neither have you delivered your people at all." ^23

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