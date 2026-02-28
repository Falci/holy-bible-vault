---
type: chapter
book: Luke 
book_id: 42 
chapter: 5
verses: 39
---
# Luke 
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
Now it happened, while the multitude pressed on him and heard the word of [[people/YHVH|God]], that he was standing by the lake of Gennesaret. ^1

He saw two boats standing by the lake, but the fishermen had gone out of them, and were washing their nets. ^2

He entered into one of the boats, which was [[people/Simon|Simon]]'s, and asked him to put out a little from the land. He sat down and taught the multitudes from the boat. ^3

When he had finished speaking, he said to [[people/Simon|Simon]], "Put out into the deep, and let down your nets for a catch." ^4

[[people/Simon|Simon]] answered him, "[[people/YHVH|Master]], we worked all night, and took nothing; but at your word I will let down the net." ^5

When they had done this, they caught a great multitude of fish, and their net was breaking. ^6

They beckoned to their partners in the other boat, that they should come and help them.  They came, and filled both boats, so that they began to sink. ^7

But [[people/Simon|Simon Peter]], when he saw it, fell down at [[people/YHVH|Jesus]]' knees, saying, "Depart from me, for I am a sinful man, [[people/YHVH|Lord]]." ^8

For he was amazed, and all who were with him, at the catch of fish which they had caught; ^9

and so also were [[people/James|James]] and [[people/John_2|John]], sons of [[people/Zebedee|Zebedee]], who were partners with [[people/Simon|Simon]].  [[people/YHVH|Jesus]] said to Simon, "Don't be afraid. From now on you will be catching people alive." ^10

When they had brought their boats to land, they left everything, and followed him. ^11

It happened, while he was in one of the cities, behold, there was a man full of leprosy.  When he saw [[people/YHVH|Jesus]], he fell on his face, and begged him, saying, "[[people/YHVH|Lord]], if you want to, you can make me clean." ^12

He stretched out his hand, and touched him, saying, "I want to. Be made clean."  Immediately the leprosy left him. ^13

He charged him to tell no one, "But go your way, and show yourself to the priest, and offer for your cleansing according to what [[people/Moses|Moses]] commanded, for a testimony to them." ^14

But the report concerning him spread much more, and great multitudes came together to hear, and to be healed by him of their infirmities. ^15

But he withdrew himself into the desert, and prayed. ^16

It happened on one of those days, that he was teaching; and there were Pharisees and teachers of the law sitting by, who had come out of every village of Galilee, Judea, and Jerusalem. The power of the Lord was with him to heal them. ^17

Behold, men brought a paralyzed man on a cot, and they sought to bring him in to lay before Jesus. ^18

Not finding a way to bring him in because of the multitude, they went up to the housetop, and let him down through the tiles with his cot into the midst before [[people/YHVH|Jesus]]. ^19

Seeing their faith, he said to him, "Man, your sins are forgiven you." ^20

The scribes and the Pharisees began to reason, saying, "Who is this that speaks blasphemies?  Who can forgive sins, but [[people/YHVH|God]] alone?" ^21

But [[people/YHVH|Jesus]], perceiving their thoughts, answered them, "Why are you reasoning so in your hearts? ^22

Which is easier to say, 'Your sins are forgiven you;' or to say, 'Arise and walk?' ^23

But that you may know that the [[people/YHVH|Son of Man]] has authority on earth to forgive sins" (he said to the paralyzed man), "I tell you, arise, and take up your cot, and go to your house." ^24

Immediately he rose up before them, and took up that which he was laying on, and departed to his house, glorifying [[people/YHVH|God]]. ^25

Amazement took hold on all, and they glorified [[people/YHVH|God]]. They were filled with fear, saying, "We have seen strange things today." ^26

After these things he went out, and saw a tax collector named [[people/James_2|Levi]] sitting at the tax office, and said to him, "Follow me!" ^27

He left everything, and rose up and followed him. ^28

[[people/James_2|Levi]] made a great feast for him in his house. There was a great crowd of tax collectors and others who were reclining with them. ^29

Their scribes and the Pharisees murmured against his disciples, saying, "Why do you eat and drink with the tax collectors and sinners?" ^30

[[people/YHVH|Jesus]] answered them, "Those who are healthy have no need for a physician, but those who are sick do. ^31

I have not come to call the righteous, but sinners to repentance." ^32

They said to him, "Why do [[people/John|John]]'s disciples often fast and pray, likewise also the disciples of the Pharisees, but yours eat and drink?" ^33

He said to them, "Can you make the friends of the bridegroom fast, while the bridegroom is with them? ^34

But the days will come when the bridegroom will be taken away from them.  Then they will fast in those days." ^35

He also told a parable to them.  "No one puts a piece from a new garment on an old garment, or else he will tear the new, and also the piece from the new will not match the old. ^36

No one puts new wine into old wineskins, or else the new wine will burst the skins, and it will be spilled, and the skins will be destroyed. ^37

But new wine must be put into fresh wineskins, and both are preserved. ^38

No man having drunk old wine immediately desires new, for he says, 'The old is better.'" ^39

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