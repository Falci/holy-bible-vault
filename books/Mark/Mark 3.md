---
type: chapter
book: Mark 
book_id: 41 
chapter: 3
verses: 35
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
## Chapter 3
He entered again into the synagogue, and there was a man there who had his hand withered. ^1

They watched him, whether he would heal him on the Sabbath day, that they might accuse him. ^2

He said to the man who had his hand withered, "Stand up." ^3

He said to them, "Is it lawful on the Sabbath day to do good, or to do harm?  To save a life, or to kill?" But they were silent. ^4

When he had looked around at them with anger, being grieved at the hardening of their hearts, he said to the man, "Stretch out your hand."  He stretched it out, and his hand was restored as healthy as the other. ^5

The Pharisees went out, and immediately conspired with the Herodians against him, how they might destroy him. ^6

[[people/YHVH|Jesus]] withdrew to the sea with his disciples, and a great multitude followed him from Galilee, from Judea, ^7

from Jerusalem, from Idumaea, beyond the Jordan, and those from around Tyre and Sidon.  A great multitude, hearing what great things he did, came to him. ^8

He spoke to his disciples that a little boat should stay near him because of the crowd, so that they wouldn't press on him. ^9

For he had healed many, so that as many as had diseases pressed on him that they might touch him. ^10

The unclean spirits, whenever they saw him, fell down before him, and cried, "You are the [[people/YHVH|Son of God]]!" ^11

He sternly warned them that they should not make him known. ^12

He went up into the mountain, and called to himself those whom he wanted, and they went to him. ^13

He appointed twelve, that they might be with him, and that he might send them out to preach, ^14

and to have authority to heal sicknesses and to cast out demons: ^15

[[people/Simon|Simon]], to whom he gave the name [[people/Simon|Peter]]; ^16

[[people/James|James]] the son of [[people/Zebedee|Zebedee]]; [[people/John_2|John]], the brother of James, and he surnamed them Boanerges, which means, Sons of Thunder; ^17

[[people/Andrew|Andrew]]; [[people/Philip|Philip]]; [[people/Bartholomew|Bartholomew]]; [[people/Matthew|Matthew]]; [[people/Thomas|Thomas]]; [[people/James_2|James]], the son of [[people/Alphaeus|Alphaeus]]; [[people/Thaddaeus|Thaddaeus]]; Simon the Zealot; ^18

and [[people/Judas|Judas Iscariot]], who also betrayed him.  He came into a house. ^19

The multitude came together again, so that they could not so much as eat bread. ^20

When his friends heard it, they went out to seize him: for they said, "He is insane." ^21

The scribes who came down from Jerusalem said, "He has [[people/Satan|Beelzebul]]," and, "By the prince of the demons he casts out the demons." ^22

He summoned them, and said to them in parables, "How can [[people/Satan|Satan]] cast out Satan? ^23

If a kingdom is divided against itself, that kingdom cannot stand. ^24

If a house is divided against itself, that house cannot stand. ^25

If [[people/Satan|Satan]] has risen up against himself, and is divided, he can't stand, but has an end. ^26

But no one can enter into the house of the strong man to plunder, unless he first binds the strong man; and then he will plunder his house. ^27

Most certainly I tell you, all sins of the descendants of man will be forgiven, including their blasphemies with which they may blaspheme; ^28

but whoever may blaspheme against the Holy Spirit never has forgiveness, but is guilty of an eternal sin" ^29

--because they said, "He has an unclean spirit." ^30

His mother and his brothers came, and standing outside, they sent to him, calling him. ^31

A multitude was sitting around him, and they told him, "Behold, your mother, your brothers, and your sisters{TR omits "your sisters"} are outside looking for you." ^32

He answered them, "Who are my mother and my brothers?" ^33

Looking around at those who sat around him, he said, "Behold, my mother and my brothers! ^34

For whoever does the will of [[people/YHVH|God]], the same is my brother, and my sister, and mother." ^35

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