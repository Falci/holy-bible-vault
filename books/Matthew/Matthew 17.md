---
type: chapter
book: Matthew 
book_id: 40 
chapter: 17
verses: 27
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
## Chapter 17
After six days, [[people/YHVH|Jesus]] took with him [[people/Simon|Peter]], [[people/James|James]], and [[people/John_2|John]] his brother, and brought them up into a high mountain by themselves. ^1

He was transfigured before them.  His face shone like the sun, and his garments became as white as the light. ^2

Behold, [[people/Moses|Moses]] and [[people/Elijah|Elijah]] appeared to them talking with him. ^3

[[people/Simon|Peter]] answered, and said to [[people/YHVH|Jesus]], "[[people/YHVH|Lord]], it is good for us to be here.  If you want, let's make three tents here: one for you, one for [[people/Moses|Moses]], and one for [[people/Elijah|Elijah]]." ^4

While he was still speaking, behold, a bright cloud overshadowed them.  Behold, a voice came out of the cloud, saying, "This is my beloved Son, in whom I am well pleased. Listen to him." ^5

When the disciples heard it, they fell on their faces, and were very afraid. ^6

[[people/YHVH|Jesus]] came and touched them and said, "Get up, and don't be afraid." ^7

Lifting up their eyes, they saw no one, except [[people/YHVH|Jesus]] alone. ^8

As they were coming down from the mountain, [[people/YHVH|Jesus]] commanded them, saying, "Don't tell anyone what you saw, until the [[people/YHVH|Son of Man]] has risen from the dead." ^9

His disciples asked him, saying, "Then why do the scribes say that [[people/Elijah|Elijah]] must come first?" ^10

Jesus answered them, "[[people/Elijah|Elijah]] indeed comes first, and will restore all things, ^11

but I tell you that [[people/Elijah|Elijah]] has come already, and they didn't recognize him, but did to him whatever they wanted to. Even so the [[people/YHVH|Son of Man]] will also suffer by them." ^12

Then the disciples understood that he spoke to them of John the Baptizer. ^13

When they came to the multitude, a man came to him, kneeling down to him, saying, ^14

"[[people/YHVH|Lord]], have mercy on my son, for he is epileptic, and suffers grievously; for he often falls into the fire, and often into the water. ^15

So I brought him to your disciples, and they could not cure him." ^16

[[people/YHVH|Jesus]] answered, "Faithless and perverse generation! How long will I be with you?  How long will I bear with you? Bring him here to me." ^17

[[people/YHVH|Jesus]] rebuked him, the demon went out of him, and the boy was cured from that hour. ^18

Then the disciples came to [[people/YHVH|Jesus]] privately, and said, "Why weren't we able to cast it out?" ^19

He said to them, "Because of your unbelief.  For most certainly I tell you, if you have faith as a grain of mustard seed, you will tell this mountain, 'Move from here to there,' and it will move; and nothing will be impossible for you. ^20

But this kind doesn't go out except by prayer and fasting." ^21

While they were staying in Galilee, [[people/YHVH|Jesus]] said to them, "The [[people/YHVH|Son of Man]] is about to be delivered up into the hands of men, ^22

and they will kill him, and the third day he will be raised up." They were exceedingly sorry. ^23

When they had come to Capernaum, those who collected the didrachma coins{A didrachma is a Greek silver coin worth 2 drachmas, about as much as 2 Roman denarii, or about 2 days' wages. It was commonly used to pay the half-shekel temple tax, because 2 drachmas were worth one half shekel of silver.} came to [[people/Simon|Peter]], and said, "Doesn't your teacher pay the didrachma?" ^24

He said, "Yes." When he came into the house, [[people/YHVH|Jesus]] anticipated him, saying, "What do you think, [[people/Simon|Simon]]?  From whom do the kings of the earth receive toll or tribute?  From their children, or from strangers?" ^25

[[people/Simon|Peter]] said to him, "From strangers."  [[people/YHVH|Jesus]] said to him, "Therefore the children are exempt. ^26

But, lest we cause them to stumble, go to the sea, cast a hook, and take up the first fish that comes up. When you have opened its mouth, you will find a stater coin.{A stater is a silver coin equivalent to four Attic or two Alexandrian drachmas, or a Jewish shekel: just exactly enough to cover the half-shekel temple tax for two people.} Take that, and give it to them for me and you." ^27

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