---
type: chapter
book: Matthew 
book_id: 40 
chapter: 16
verses: 28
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
## Chapter 16
The Pharisees and Sadducees came, and testing him, asked him to show them a sign from heaven. ^1

But he answered them, "When it is evening, you say, 'It will be fair weather, for the sky is red.' ^2

In the morning, 'It will be foul weather today, for the sky is red and threatening.'  Hypocrites!  You know how to discern the appearance of the sky, but you can't discern the signs of the times! ^3

An evil and adulterous generation seeks after a sign, and there will be no sign given to it, except the sign of the prophet [[people/Jonah|Jonah]]." He left them, and departed. ^4

The disciples came to the other side and had forgotten to take bread. ^5

[[people/YHVH|Jesus]] said to them, "Take heed and beware of the yeast of the Pharisees and Sadducees." ^6

They reasoned among themselves, saying, "We brought no bread." ^7

[[people/YHVH|Jesus]], perceiving it, said, "Why do you reason among yourselves, you of little faith, 'because you have brought no bread?' ^8

Don't you yet perceive, neither remember the five loaves for the five thousand, and how many baskets you took up? ^9

Nor the seven loaves for the four thousand, and how many baskets you took up? ^10

How is it that you don't perceive that I didn't speak to you concerning bread?  But beware of the yeast of the Pharisees and Sadducees." ^11

Then they understood that he didn't tell them to beware of the yeast of bread, but of the teaching of the Pharisees and Sadducees. ^12

Now when [[people/YHVH|Jesus]] came into the parts of Caesarea Philippi, he asked his disciples, saying, "Who do men say that I, the [[people/YHVH|Son of Man]], am?" ^13

They said, "Some say John the Baptizer, some, [[people/Elijah|Elijah]], and others, [[people/Jeremiah_6|Jeremiah]], or one of the prophets." ^14

He said to them, "But who do you say that I am?" ^15

[[people/Simon|Simon Peter]] answered, "You are the [[people/YHVH|Christ]], the Son of the living God." ^16

[[people/YHVH|Jesus]] answered him, "Blessed are you, Simon Bar Jonah, for flesh and blood has not revealed this to you, but my Father who is in heaven. ^17

I also tell you that you are [[people/Simon|Peter]],{Peter's name, Petros in Greek, is the word for a specific rock or stone.} and on this rock{Greek, petra, a rock mass or bedrock.} I will build my assembly, and the gates of Hades{or, Hell} will not prevail against it. ^18

I will give to you the keys of the Kingdom of Heaven, and whatever you bind on earth will have been bound in heaven; and whatever you release on earth will have been released in heaven." ^19

Then he charged the disciples that they should tell no one that he is Jesus the [[people/YHVH|Christ]]. ^20

From that time, [[people/YHVH|Jesus]] began to show his disciples that he must go to Jerusalem and suffer many things from the elders, chief priests, and scribes, and be killed, and the third day be raised up. ^21

Peter took him aside, and began to rebuke him, saying, "Far be it from you, [[people/YHVH|Lord]]!  This will never be done to you." ^22

But he turned, and said to [[people/Simon|Peter]], "Get behind me, [[people/Satan|Satan]]!  You are a stumbling block to me, for you are not setting your mind on the things of [[people/YHVH|God]], but on the things of men." ^23

Then [[people/YHVH|Jesus]] said to his disciples, "If anyone desires to come after me, let him deny himself, and take up his cross, and follow me. ^24

For whoever desires to save his life will lose it, and whoever will lose his life for my sake will find it. ^25

For what will it profit a man, if he gains the whole world, and forfeits his life?  Or what will a man give in exchange for his life? ^26

For the [[people/YHVH|Son of Man]] will come in the glory of his [[people/YHVH_2|Father]] with his angels, and then he will render to everyone according to his deeds. ^27

Most certainly I tell you, there are some standing here who will in no way taste of death, until they see the [[people/YHVH|Son of Man]] coming in his Kingdom." ^28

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