---
type: chapter
book: Matthew 
book_id: 40 
chapter: 22
verses: 46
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
## Chapter 22
[[people/YHVH|Jesus]] answered and spoke again in parables to them, saying, ^1

"The Kingdom of Heaven is like a certain king, who made a marriage feast for his son, ^2

and sent out his servants to call those who were invited to the marriage feast, but they would not come. ^3

Again he sent out other servants, saying, 'Tell those who are invited, "Behold, I have made ready my dinner. My oxen and my fatlings are killed, and all things are ready. Come to the marriage feast!"' ^4

But they made light of it, and went their ways, one to his own farm, another to his merchandise, ^5

and the rest grabbed his servants, and treated them shamefully, and killed them. ^6

When the king heard that, he was angry, and sent his armies, destroyed those murderers, and burned their city. ^7

"Then he said to his servants, 'The wedding is ready, but those who were invited weren't worthy. ^8

Go therefore to the intersections of the highways, and as many as you may find, invite to the marriage feast.' ^9

Those servants went out into the highways, and gathered together as many as they found, both bad and good. The wedding was filled with guests. ^10

But when the king came in to see the guests, he saw there a man who didn't have on wedding clothing, ^11

and he said to him, 'Friend, how did you come in here not wearing wedding clothing?'  He was speechless. ^12

Then the king said to the servants, 'Bind him hand and foot, take him away, and throw him into the outer darkness; there is where the weeping and grinding of teeth will be.' ^13

For many are called, but few chosen." ^14

Then the Pharisees went and took counsel how they might entrap him in his talk. ^15

They sent their disciples to him, along with the Herodians, saying, "[[people/YHVH|Teacher]], we know that you are honest, and teach the way of [[people/YHVH|God]] in truth, no matter who you teach, for you aren't partial to anyone. ^16

Tell us therefore, what do you think?  Is it lawful to pay taxes to [[people/Caesar|Caesar]], or not?" ^17

But [[people/YHVH|Jesus]] perceived their wickedness, and said, "Why do you test me, you hypocrites? ^18

Show me the tax money."  They brought to him a denarius. ^19

He asked them, "Whose is this image and inscription?" ^20

They said to him, "[[people/Caesar|Caesar]]'s." Then he said to them, "Give therefore to Caesar the things that are Caesar's, and to [[people/YHVH|God]] the things that are God's." ^21

When they heard it, they marveled, and left him, and went away. ^22

On that day Sadducees (those who say that there is no resurrection) came to him.  They asked him, ^23

saying, "[[people/YHVH|Teacher]], [[people/Moses|Moses]] said, 'If a man dies, having no children, his brother shall marry his wife, and raise up seed for his brother.' ^24

Now there were with us seven brothers.  The first married and died, and having no seed left his wife to his brother. ^25

In like manner the second also, and the third, to the seventh. ^26

After them all, the woman died. ^27

In the resurrection therefore, whose wife will she be of the seven? For they all had her." ^28

But [[people/YHVH|Jesus]] answered them, "You are mistaken, not knowing the Scriptures, nor the power of [[people/YHVH|God]]. ^29

For in the resurrection they neither marry, nor are given in marriage, but are like God's angels in heaven. ^30

But concerning the resurrection of the dead, haven't you read that which was spoken to you by [[people/YHVH|God]], saying, ^31

'I am the [[people/YHVH|God]] of Abraham, and the God of Isaac, and the God of Jacob?'{Exodus 3:6} God is not the God of the dead, but of the living." ^32

When the multitudes heard it, they were astonished at his teaching. ^33

But the Pharisees, when they heard that he had silenced the Sadducees, gathered themselves together. ^34

One of them, a lawyer, asked him a question, testing him. ^35

"[[people/YHVH|Teacher]], which is the greatest commandment in the law?" ^36

Jesus said to him, "'You shall love the Lord your God with all your heart, with all your soul, and with all your mind.'{Deuteronomy 6:5} ^37

This is the first and great commandment. ^38

A second likewise is this, 'You shall love your neighbor as yourself.'{Leviticus 19:18} ^39

The whole law and the prophets depend on these two commandments." ^40

Now while the Pharisees were gathered together, [[people/YHVH|Jesus]] asked them a question, ^41

saying, "What do you think of the [[people/YHVH|Christ]]?  Whose son is he?" They said to him, "Of [[people/David|David]]." ^42

He said to them, "How then does [[people/David|David]] in the Spirit call him [[people/YHVH|Lord]], saying, ^43

'The [[people/YHVH|Lord]] said to my Lord, sit on my right hand, until I make your enemies a footstool for your feet?'{Psalm 110:1} ^44

"If then David calls him [[people/YHVH|Lord]], how is he his son?" ^45

No one was able to answer him a word, neither did any man dare ask him any more questions from that day forth. ^46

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