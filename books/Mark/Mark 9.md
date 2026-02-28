---
type: chapter
book: Mark 
book_id: 41 
chapter: 9
verses: 50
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
## Chapter 9
He said to them, "Most certainly I tell you, there are some standing here who will in no way taste death until they see the Kingdom of [[people/YHVH|God]] come with power." ^1

After six days [[people/YHVH|Jesus]] took with him [[people/Simon|Peter]], [[people/James|James]], and [[people/John_2|John]], and brought them up onto a high mountain privately by themselves, and he was changed into another form in front of them. ^2

His clothing became glistening, exceedingly white, like snow, such as no launderer on earth can whiten them. ^3

[[people/Elijah|Elijah]] and [[people/Moses|Moses]] appeared to them, and they were talking with [[people/YHVH|Jesus]]. ^4

[[people/Simon|Peter]] answered [[people/YHVH|Jesus]], "[[people/YHVH|Rabbi]], it is good for us to be here. Let's make three tents:  one for you, one for [[people/Moses|Moses]], and one for [[people/Elijah|Elijah]]." ^5

For he didn't know what to say, for they were very afraid. ^6

A cloud came, overshadowing them, and a voice came out of the cloud, "This is my beloved Son.  Listen to him." ^7

Suddenly looking around, they saw no one with them any more, except [[people/YHVH|Jesus]] only. ^8

As they were coming down from the mountain, he charged them that they should tell no one what things they had seen, until after the [[people/YHVH|Son of Man]] had risen from the dead. ^9

They kept this saying to themselves, questioning what the "rising from the dead" meant. ^10

They asked him, saying, "Why do the scribes say that [[people/Elijah|Elijah]] must come first?" ^11

He said to them, "[[people/Elijah|Elijah]] indeed comes first, and restores all things. How is it written about the [[people/YHVH|Son of Man]], that he should suffer many things and be despised? ^12

But I tell you that [[people/Elijah|Elijah]] has come, and they have also done to him whatever they wanted to, even as it is written about him." ^13

Coming to the disciples, he saw a great multitude around them, and scribes questioning them. ^14

Immediately all the multitude, when they saw him, were greatly amazed, and running to him greeted him. ^15

He asked the scribes, "What are you asking them?" ^16

One of the multitude answered, "[[people/YHVH|Teacher]], I brought to you my son, who has a mute spirit; ^17

and wherever it seizes him, it throws him down, and he foams at the mouth, and grinds his teeth, and wastes away. I asked your disciples to cast it out, and they weren't able." ^18

He answered him, "Unbelieving generation, how long shall I be with you?  How long shall I bear with you? Bring him to me." ^19

They brought him to him, and when he saw him, immediately the spirit convulsed him, and he fell on the ground, wallowing and foaming at the mouth. ^20

He asked his father, "How long has it been since this has come to him?"  He said, "From childhood. ^21

Often it has cast him both into the fire and into the water, to destroy him.  But if you can do anything, have compassion on us, and help us." ^22

[[people/YHVH|Jesus]] said to him, "If you can believe, all things are possible to him who believes." ^23

Immediately the father of the child cried out with tears, "I believe. Help my unbelief!" ^24

When [[people/YHVH|Jesus]] saw that a multitude came running together, he rebuked the unclean spirit, saying to him, "You mute and deaf spirit, I command you, come out of him, and never enter him again!" ^25

Having cried out, and convulsed greatly, it came out of him. The boy became like one dead; so much that most of them said, "He is dead." ^26

But [[people/YHVH|Jesus]] took him by the hand, and raised him up; and he arose. ^27

When he had come into the house, his disciples asked him privately, "Why couldn't we cast it out?" ^28

He said to them, "This kind can come out by nothing, except by prayer and fasting." ^29

They went out from there, and passed through Galilee. He didn't want anyone to know it. ^30

For he was teaching his disciples, and said to them, "The [[people/YHVH|Son of Man]] is being handed over to the hands of men, and they will kill him; and when he is killed, on the third day he will rise again." ^31

But they didn't understand the saying, and were afraid to ask him. ^32

He came to Capernaum, and when he was in the house he asked them, "What were you arguing among yourselves on the way?" ^33

But they were silent, for they had disputed one with another on the way about who was the greatest. ^34

He sat down, and called the twelve; and he said to them, "If any man wants to be first, he shall be last of all, and servant of all." ^35

He took a little child, and set him in the midst of them. Taking him in his arms, he said to them, ^36

"Whoever receives one such little child in my name, receives me, and whoever receives me, doesn't receive me, but him who sent me." ^37

[[people/John_2|John]] said to him, "[[people/YHVH|Teacher]], we saw someone who doesn't follow us casting out demons in your name; and we forbade him, because he doesn't follow us." ^38

But [[people/YHVH|Jesus]] said, "Don't forbid him, for there is no one who will do a mighty work in my name, and be able quickly to speak evil of me. ^39

For whoever is not against us is on our side. ^40

For whoever will give you a cup of water to drink in my name, because you are [[people/YHVH|Christ]]'s, most certainly I tell you, he will in no way lose his reward. ^41

Whoever will cause one of these little ones who believe in me to stumble, it would be better for him if he was thrown into the sea with a millstone hung around his neck. ^42

If your hand causes you to stumble, cut it off. It is better for you to enter into life maimed, rather than having your two hands to go into Gehenna,{or, Hell} into the unquenchable fire, ^43

'where their worm doesn't die, and the fire is not quenched.' ^44

If your foot causes you to stumble, cut it off. It is better for you to enter into life lame, rather than having your two feet to be cast into Gehenna,{or, Hell} into the fire that will never be quenched-- ^45

'where their worm doesn't die, and the fire is not quenched.' ^46

If your eye causes you to stumble, cast it out. It is better for you to enter into the Kingdom of [[people/YHVH|God]] with one eye, rather than having two eyes to be cast into the Gehenna{or, Hell} of fire, ^47

'where their worm doesn't die, and the fire is not quenched.'{Isaiah 66:24} ^48

For everyone will be salted with fire, and every sacrifice will be seasoned with salt. ^49

Salt is good, but if the salt has lost its saltiness, with what will you season it?  Have salt in yourselves, and be at peace with one another." ^50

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