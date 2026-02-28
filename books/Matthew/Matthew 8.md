---
type: chapter
book: Matthew 
book_id: 40 
chapter: 8
verses: 34
---
# Matthew 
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
## Chapter 8
When he came down from the mountain, great multitudes followed him. ^1

Behold, a leper came to him and worshiped him, saying, "[[people/YHVH|Lord]], if you want to, you can make me clean." ^2

[[people/YHVH|Jesus]] stretched out his hand, and touched him, saying, "I want to. Be made clean."  Immediately his leprosy was cleansed. ^3

[[people/YHVH|Jesus]] said to him, "See that you tell nobody, but go, show yourself to the priest, and offer the gift that [[people/Moses|Moses]] commanded, as a testimony to them." ^4

When he came into Capernaum, a centurion came to him, asking him, ^5

and saying, "[[people/YHVH|Lord]], my servant lies in the house paralyzed, grievously tormented." ^6

[[people/YHVH|Jesus]] said to him, "I will come and heal him." ^7

The centurion answered, "[[people/YHVH|Lord]], I'm not worthy for you to come under my roof.  Just say the word, and my servant will be healed. ^8

For I am also a man under authority, having under myself soldiers. I tell this one, 'Go,' and he goes; and tell another, 'Come,' and he comes; and tell my servant, 'Do this,' and he does it." ^9

When [[people/YHVH|Jesus]] heard it, he marveled, and said to those who followed, "Most certainly I tell you, I haven't found so great a faith, not even in Israel. ^10

I tell you that many will come from the east and the west, and will sit down with [[people/Abram|Abraham]], [[people/Isaac|Isaac]], and [[people/Jacob|Jacob]] in the Kingdom of Heaven, ^11

but the children of the Kingdom will be thrown out into the outer darkness.  There will be weeping and gnashing of teeth." ^12

[[people/YHVH|Jesus]] said to the centurion, "Go your way.  Let it be done for you as you have believed."  His servant was healed in that hour. ^13

When [[people/YHVH|Jesus]] came into [[people/Simon|Peter]]'s house, he saw his wife's mother lying sick with a fever. ^14

He touched her hand, and the fever left her.  She got up and served him.{TR reads "them" instead of "him"} ^15

When evening came, they brought to him many possessed with demons. He cast out the spirits with a word, and healed all who were sick; ^16

that it might be fulfilled which was spoken through [[people/Isaiah|Isaiah]] the prophet, saying:  "He took our infirmities, and bore our diseases."{Isaiah 53:4} ^17

Now when [[people/YHVH|Jesus]] saw great multitudes around him, he gave the order to depart to the other side. ^18

A scribe came, and said to him, "[[people/YHVH|Teacher]], I will follow you wherever you go." ^19

[[people/YHVH|Jesus]] said to him, "The foxes have holes, and the birds of the sky have nests, but the [[people/YHVH|Son of Man]] has nowhere to lay his head." ^20

Another of his disciples said to him, "[[people/YHVH|Lord]], allow me first to go and bury my father." ^21

But [[people/YHVH|Jesus]] said to him, "Follow me, and leave the dead to bury their own dead." ^22

When he got into a boat, his disciples followed him. ^23

Behold, a violent storm came up on the sea, so much that the boat was covered with the waves, but he was asleep. ^24

They came to him, and woke him up, saying, "Save us, [[people/YHVH|Lord]]! We are dying!" ^25

He said to them, "Why are you fearful, O you of little faith?" Then he got up, rebuked the wind and the sea, and there was a great calm. ^26

The men marveled, saying, "What kind of man is this, that even the wind and the sea obey him?" ^27

When he came to the other side, into the country of the Gergesenes,{NU reads "Gadarenes"} two people possessed by demons met him there, coming out of the tombs, exceedingly fierce, so that nobody could pass that way. ^28

Behold, they cried out, saying, "What do we have to do with you, Jesus, [[people/YHVH|Son of God]]?  Have you come here to torment us before the time?" ^29

Now there was a herd of many pigs feeding far away from them. ^30

The demons begged him, saying, "If you cast us out, permit us to go away into the herd of pigs." ^31

He said to them, "Go!"  They came out, and went into the herd of pigs:  and behold, the whole herd of pigs rushed down the cliff into the sea, and died in the water. ^32

Those who fed them fled, and went away into the city, and told everything, including what happened to those who were possessed with demons. ^33

Behold, all the city came out to meet [[people/YHVH|Jesus]].  When they saw him, they begged that he would depart from their borders. ^34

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