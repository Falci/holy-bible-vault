---
type: chapter
book: Mark 
book_id: 41 
chapter: 8
verses: 38
---
# Mark 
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
In those days, when there was a very great multitude, and they had nothing to eat, [[people/YHVH|Jesus]] called his disciples to himself, and said to them, ^1

"I have compassion on the multitude, because they have stayed with me now three days, and have nothing to eat. ^2

If I send them away fasting to their home, they will faint on the way, for some of them have come a long way." ^3

His disciples answered him, "From where could one satisfy these people with bread here in a deserted place?" ^4

He asked them, "How many loaves do you have?"  They said, "Seven." ^5

He commanded the multitude to sit down on the ground, and he took the seven loaves.  Having given thanks, he broke them, and gave them to his disciples to serve, and they served the multitude. ^6

They had a few small fish.  Having blessed them, he said to serve these also. ^7

They ate, and were filled.  They took up seven baskets of broken pieces that were left over. ^8

Those who had eaten were about four thousand. Then he sent them away. ^9

Immediately he entered into the boat with his disciples, and came into the region of Dalmanutha. ^10

The Pharisees came out and began to question him, seeking from him a sign from heaven, and testing him. ^11

He sighed deeply in his spirit, and said, "Why does this generation{The word translated "generation" here (genea) could also be translated "people," "race," or "family."} seek a sign? Most certainly I tell you, no sign will be given to this generation." ^12

He left them, and again entering into the boat, departed to the other side. ^13

They forgot to take bread; and they didn't have more than one loaf in the boat with them. ^14

He charged them, saying, "Take heed:  beware of the yeast of the Pharisees and the yeast of [[people/Herod_2|Herod]]." ^15

They reasoned with one another, saying, "It's because we have no bread." ^16

[[people/YHVH|Jesus]], perceiving it, said to them, "Why do you reason that it's because you have no bread?  Don't you perceive yet, neither understand?  Is your heart still hardened? ^17

Having eyes, don't you see?  Having ears, don't you hear? Don't you remember? ^18

When I broke the five loaves among the five thousand, how many baskets full of broken pieces did you take up?" They told him, "Twelve." ^19

"When the seven loaves fed the four thousand, how many baskets full of broken pieces did you take up?" They told him, "Seven." ^20

He asked them, "Don't you understand, yet?" ^21

He came to Bethsaida.  They brought a blind man to him, and begged him to touch him. ^22

He took hold of the blind man by the hand, and brought him out of the village.  When he had spit on his eyes, and laid his hands on him, he asked him if he saw anything. ^23

He looked up, and said, "I see men; for I see them like trees walking." ^24

Then again he laid his hands on his eyes.  He looked intently, and was restored, and saw everyone clearly. ^25

He sent him away to his house, saying, "Don't enter into the village, nor tell anyone in the village." ^26

[[people/YHVH|Jesus]] went out, with his disciples, into the villages of Caesarea Philippi.  On the way he asked his disciples, "Who do men say that I am?" ^27

They told him, "John the Baptizer, and others say [[people/Elijah|Elijah]], but others: one of the prophets." ^28

He said to them, "But who do you say that I am?" [[people/Simon|Peter]] answered, "You are the [[people/YHVH|Christ]]." ^29

He charged them that they should tell no one about him. ^30

He began to teach them that the [[people/YHVH|Son of Man]] must suffer many things, and be rejected by the elders, the chief priests, and the scribes, and be killed, and after three days rise again. ^31

He spoke to them openly.  [[people/Simon|Peter]] took him, and began to rebuke him. ^32

But he, turning around, and seeing his disciples, rebuked [[people/Simon|Peter]], and said, "Get behind me, [[people/Satan|Satan]]!  For you have in mind not the things of [[people/YHVH|God]], but the things of men." ^33

He called the multitude to himself with his disciples, and said to them, "Whoever wants to come after me, let him deny himself, and take up his cross, and follow me. ^34

For whoever wants to save his life will lose it; and whoever will lose his life for my sake and the sake of the Good News will save it. ^35

For what does it profit a man, to gain the whole world, and forfeit his life? ^36

For what will a man give in exchange for his life? ^37

For whoever will be ashamed of me and of my words in this adulterous and sinful generation, the [[people/YHVH|Son of Man]] also will be ashamed of him, when he comes in the glory of his [[people/YHVH_2|Father]] with the holy angels." ^38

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