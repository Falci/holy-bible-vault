---
type: chapter
book: Acts 
book_id: 44 
chapter: 3
verses: 26
---
# Acts 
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
[[people/Simon|Peter]] and [[people/John_2|John]] were going up into the temple at the hour of prayer, the ninth hour{3:00 PM}. ^1

A certain man who was lame from his mother's womb was being carried, whom they laid daily at the door of the temple which is called Beautiful, to ask gifts for the needy of those who entered into the temple. ^2

Seeing [[people/Simon|Peter]] and [[people/John_2|John]] about to go into the temple, he asked to receive gifts for the needy. ^3

[[people/Simon|Peter]], fastening his eyes on him, with [[people/John_2|John]], said, "Look at us." ^4

He listened to them, expecting to receive something from them. ^5

But [[people/Simon|Peter]] said, "Silver and gold have I none, but what I have, that I give you.  In the name of [[people/YHVH|Jesus Christ]] of Nazareth, get up and walk!" ^6

He took him by the right hand, and raised him up. Immediately his feet and his ankle bones received strength. ^7

Leaping up, he stood, and began to walk.  He entered with them into the temple, walking, leaping, and praising [[people/YHVH|God]]. ^8

All the people saw him walking and praising [[people/YHVH|God]]. ^9

They recognized him, that it was he who used to sit begging for gifts for the needy at the Beautiful Gate of the temple. They were filled with wonder and amazement at what had happened to him. ^10

As the lame man who was healed held on to [[people/Simon|Peter]] and [[people/John_2|John]], all the people ran together to them in the porch that is called [[people/Solomon|Solomon]]'s, greatly wondering. ^11

When [[people/Simon|Peter]] saw it, he responded to the people, "You men of Israel, why do you marvel at this man?  Why do you fasten your eyes on us, as though by our own power or godliness we had made him walk? ^12

The [[people/YHVH|God of Abraham, Isaac, and Jacob]], the God of our fathers, has glorified his Servant [[people/YHVH|Jesus]], whom you delivered up, and denied in the presence of [[people/Pilate|Pilate]], when he had determined to release him. ^13

But you denied the Holy and [[people/YHVH|Righteous One]], and asked for a murderer to be granted to you, ^14

and killed the Prince of life, whom [[people/YHVH|God]] raised from the dead, to which we are witnesses. ^15

By faith in his name has his name made this man strong, whom you see and know.  Yes, the faith which is through him has given him this perfect soundness in the presence of you all. ^16

"Now, brothers{The word for "brothers" here may be also correctly translated "brothers and sisters" or "siblings."}, I know that you did this in ignorance, as did also your rulers. ^17

But the things which [[people/YHVH|God]] announced by the mouth of all his prophets, that [[people/YHVH|Christ]] should suffer, he thus fulfilled. ^18

"Repent therefore, and turn again, that your sins may be blotted out, so that there may come times of refreshing from the presence of the [[people/YHVH|Lord]], ^19

and that he may send [[people/YHVH|Christ]] [[people/YHVH|Jesus]], who was ordained for you before, ^20

whom heaven must receive until the times of restoration of all things, which [[people/YHVH|God]] spoke long ago by the mouth of his holy prophets. ^21

For [[people/Moses|Moses]] indeed said to the fathers, 'The Lord God will raise up a prophet for you from among your brothers, like me. You shall listen to him in all things whatever he says to you. ^22

It will be, that every soul that will not listen to that prophet will be utterly destroyed from among the people.'{Deuteronomy 18:15,18-19} ^23

Yes, and all the prophets from [[people/Samuel_2|Samuel]] and those who followed after, as many as have spoken, they also told of these days. ^24

You are the children of the prophets, and of the covenant which [[people/YHVH|God]] made with our fathers, saying to [[people/Abram|Abraham]], 'In your seed will all the families of the earth be blessed.'{Genesis 22:18; 26:4} ^25

[[people/YHVH|God]], having raised up his servant, Jesus, sent him to you first, to bless you, in turning away everyone of you from your wickedness." ^26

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