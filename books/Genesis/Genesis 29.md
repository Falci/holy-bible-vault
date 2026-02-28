---
type: chapter
book: Genesis 
book_id: 1 
chapter: 29
verses: 35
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
## Chapter 29
Then [[people/Jacob|Jacob]] went on his journey, and came to the land of the children of the east. ^1

He looked, and behold, a well in the field, and, behold, three flocks of sheep lying there by it.  For out of that well they watered the flocks.  The stone on the well's mouth was large. ^2

There all the flocks were gathered.  They rolled the stone from the well's mouth, and watered the sheep, and put the stone again on the well's mouth in its place. ^3

[[people/Jacob|Jacob]] said to them, "My relatives, where are you from?" They said, "We are from Haran." ^4

He said to them, "Do you know [[people/Laban|Laban]], the son of [[people/Nahor|Nahor]]?"  They said, "We know him." ^5

He said to them, "Is it well with him?"  They said, "It is well. See, [[people/Rachel|Rachel]], his daughter, is coming with the sheep." ^6

He said, "Behold, it is still the middle of the day, not time to gather the livestock together.  Water the sheep, and go and feed them." ^7

They said, "We can't, until all the flocks are gathered together, and they roll the stone from the well's mouth. Then we water the sheep." ^8

While he was yet speaking with them, [[people/Rachel|Rachel]] came with her father's sheep, for she kept them. ^9

It happened, when [[people/Jacob|Jacob]] saw [[people/Rachel|Rachel]] the daughter of [[people/Laban|Laban]], his mother's brother, and the sheep of Laban, his mother's brother, that Jacob went near, and rolled the stone from the well's mouth, and watered the flock of Laban his mother's brother. ^10

[[people/Jacob|Jacob]] kissed [[people/Rachel|Rachel]], and lifted up his voice, and wept. ^11

[[people/Jacob|Jacob]] told [[people/Rachel|Rachel]] that he was her father's brother, and that he was [[people/Rebekah|Rebekah]]'s son.  She ran and told her father. ^12

It happened, when [[people/Laban|Laban]] heard the news of [[people/Jacob|Jacob]], his sister's son, that he ran to meet Jacob, and embraced him, and kissed him, and brought him to his house.  Jacob told Laban all these things. ^13

[[people/Laban|Laban]] said to him, Surely you are my bone and my flesh. He lived with him for a month. ^14

[[people/Laban|Laban]] said to [[people/Jacob|Jacob]], "Because you are my brother, should you therefore serve me for nothing?  Tell me, what will your wages be?" ^15

[[people/Laban|Laban]] had two daughters.  The name of the elder was [[people/Leah|Leah]], and the name of the younger was [[people/Rachel|Rachel]]. ^16

[[people/Leah|Leah]]'s eyes were weak, but [[people/Rachel|Rachel]] was beautiful in form and attractive. ^17

[[people/Jacob|Jacob]] loved [[people/Rachel|Rachel]].  He said, "I will serve you seven years for Rachel, your younger daughter." ^18

[[people/Laban|Laban]] said, "It is better that I give her to you, than that I should give her to another man.  Stay with me." ^19

[[people/Jacob|Jacob]] served seven years for [[people/Rachel|Rachel]].  They seemed to him but a few days, for the love he had for her. ^20

[[people/Jacob|Jacob]] said to [[people/Laban|Laban]], "Give me my wife, for my days are fulfilled, that I may go in to her." ^21

[[people/Laban|Laban]] gathered together all the men of the place, and made a feast. ^22

It happened in the evening, that he took [[people/Leah|Leah]] his daughter, and brought her to him.  He went in to her. ^23

[[people/Laban|Laban]] gave [[people/Zilpah|Zilpah]] his handmaid to his daughter [[people/Leah|Leah]] for a handmaid. ^24

It happened in the morning that, behold, it was [[people/Leah|Leah]]. He said to [[people/Laban|Laban]], "What is this you have done to me? Didn't I serve with you for [[people/Rachel|Rachel]]?  Why then have you deceived me?" ^25

[[people/Laban|Laban]] said, "It is not done so in our place, to give the younger before the firstborn. ^26

Fulfill the week of this one, and we will give you the other also for the service which you will serve with me yet seven other years." ^27

[[people/Jacob|Jacob]] did so, and fulfilled her week.  He gave him [[people/Rachel|Rachel]] his daughter as wife. ^28

[[people/Laban|Laban]] gave to [[people/Rachel|Rachel]] his daughter [[people/Bilhah|Bilhah]], his handmaid, to be her handmaid. ^29

He went in also to [[people/Rachel|Rachel]], and he loved also Rachel more than [[people/Leah|Leah]], and served with him yet seven other years. ^30

Yahweh saw that [[people/Leah|Leah]] was hated, and he opened her womb, but [[people/Rachel|Rachel]] was barren. ^31

[[people/Leah|Leah]] conceived, and bore a son, and she named him [[people/Reuben|Reuben]]. For she said, "Because Yahweh has looked at my affliction. For now my husband will love me." ^32

She conceived again, and bore a son, and said, "Because Yahweh has heard that I am hated, he has therefore given me this son also." She named him [[people/Simeon|Simeon]]. ^33

She conceived again, and bore a son.  Said, "Now this time will my husband be joined to me, because I have borne him three sons." Therefore was his name called [[people/Levi|Levi]]. ^34

She conceived again, and bore a son.  She said, "This time will I praise Yahweh."  Therefore she named him [[people/Judah|Judah]]. Then she stopped bearing. ^35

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