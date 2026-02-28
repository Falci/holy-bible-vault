---
type: chapter
book: Mark 
book_id: 41 
chapter: 2
verses: 28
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
## Chapter 2
When he entered again into Capernaum after some days, it was heard that he was in the house. ^1

Immediately many were gathered together, so that there was no more room, not even around the door; and he spoke the word to them. ^2

Four people came, carrying a paralytic to him. ^3

When they could not come near to him for the crowd, they removed the roof where he was.  When they had broken it up, they let down the mat that the paralytic was lying on. ^4

[[people/YHVH|Jesus]], seeing their faith, said to the paralytic, "Son, your sins are forgiven you." ^5

But there were some of the scribes sitting there, and reasoning in their hearts, ^6

"Why does this man speak blasphemies like that? Who can forgive sins but [[people/YHVH|God]] alone?" ^7

Immediately [[people/YHVH|Jesus]], perceiving in his spirit that they so reasoned within themselves, said to them, "Why do you reason these things in your hearts? ^8

Which is easier, to tell the paralytic, 'Your sins are forgiven;' or to say, 'Arise, and take up your bed, and walk?' ^9

But that you may know that the [[people/YHVH|Son of Man]] has authority on earth to forgive sins"--he said to the paralytic-- ^10

"I tell you, arise, take up your mat, and go to your house." ^11

He arose, and immediately took up the mat, and went out in front of them all; so that they were all amazed, and glorified [[people/YHVH|God]], saying, "We never saw anything like this!" ^12

He went out again by the seaside.  All the multitude came to him, and he taught them. ^13

As he passed by, he saw [[people/James_2|Levi]], the son of [[people/Alphaeus|Alphaeus]], sitting at the tax office, and he said to him, "Follow me." And he arose and followed him. ^14

It happened, that he was reclining at the table in his house, and many tax collectors and sinners sat down with Jesus and his disciples, for there were many, and they followed him. ^15

The scribes and the Pharisees, when they saw that he was eating with the sinners and tax collectors, said to his disciples, "Why is it that he eats and drinks with tax collectors and sinners?" ^16

When [[people/YHVH|Jesus]] heard it, he said to them, "Those who are healthy have no need for a physician, but those who are sick. I came not to call the righteous, but sinners to repentance." ^17

[[people/John|John]]'s disciples and the Pharisees were fasting, and they came and asked him, "Why do John's disciples and the disciples of the Pharisees fast, but your disciples don't fast?" ^18

[[people/YHVH|Jesus]] said to them, "Can the groomsmen fast while the bridegroom is with them?  As long as they have the bridegroom with them, they can't fast. ^19

But the days will come when the bridegroom will be taken away from them, and then will they fast in that day. ^20

No one sews a piece of unshrunk cloth on an old garment, or else the patch shrinks and the new tears away from the old, and a worse hole is made. ^21

No one puts new wine into old wineskins, or else the new wine will burst the skins, and the wine pours out, and the skins will be destroyed; but they put new wine into fresh wineskins." ^22

It happened that he was going on the Sabbath day through the grain fields, and his disciples began, as they went, to pluck the ears of grain. ^23

The Pharisees said to him, "Behold, why do they do that which is not lawful on the Sabbath day?" ^24

He said to them, "Did you never read what [[people/David|David]] did, when he had need, and was hungry--he, and those who were with him? ^25

How he entered into the house of [[people/YHVH|God]] when [[people/Abiathar|Abiathar]] was high priest, and ate the show bread, which is not lawful to eat except for the priests, and gave also to those who were with him?" ^26

He said to them, "The Sabbath was made for man, not man for the Sabbath. ^27

Therefore the [[people/YHVH|Son of Man]] is lord even of the Sabbath." ^28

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