---
type: chapter
book: Luke 
book_id: 42 
chapter: 4
verses: 44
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
## Chapter 4
[[people/YHVH|Jesus]], full of the Holy Spirit, returned from the Jordan, and was led by the Spirit into the wilderness ^1

for forty days, being tempted by [[people/Satan|the devil]].  He ate nothing in those days.  Afterward, when they were completed, he was hungry. ^2

The devil said to him, "If you are the [[people/YHVH|Son of God]], command this stone to become bread." ^3

[[people/YHVH|Jesus]] answered him, saying, "It is written, 'Man shall not live by bread alone, but by every word of God.'"{Deuteronomy 8:3} ^4

The devil, leading him up on a high mountain, showed him all the kingdoms of the world in a moment of time. ^5

The devil said to him, "I will give you all this authority, and their glory, for it has been delivered to me; and I give it to whomever I want. ^6

If you therefore will worship before me, it will all be yours." ^7

[[people/YHVH|Jesus]] answered him, "Get behind me Satan!  For it is written, 'You shall worship the Lord your God, and him only shall you serve.'"{Deuteronomy 6:13} ^8

He led him to Jerusalem, and set him on the pinnacle of the temple, and said to him, "If you are the [[people/YHVH|Son of God]], cast yourself down from here, ^9

for it is written, 'He will give his angels charge concerning you, to guard you;' ^10

and, 'On their hands they will bear you up, lest perhaps you dash your foot against a stone.'"{Psalm 91:11-12} ^11

[[people/YHVH|Jesus]] answering, said to him, "It has been said, 'You shall not tempt the Lord your God.'"{Deuteronomy 6:16} ^12

When [[people/Satan|the devil]] had completed every temptation, he departed from him until another time. ^13

[[people/YHVH|Jesus]] returned in the power of the Spirit into Galilee, and news about him spread through all the surrounding area. ^14

He taught in their synagogues, being glorified by all. ^15

He came to Nazareth, where he had been brought up.  He entered, as was his custom, into the synagogue on the Sabbath day, and stood up to read. ^16

The book of the prophet [[people/Isaiah|Isaiah]] was handed to him. He opened the book, and found the place where it was written, ^17

"The Spirit of the Lord is on me, because he has anointed me to preach good news to the poor.  He has sent me to heal the brokenhearted, to proclaim release to the captives, recovering of sight to the blind, to deliver those who are crushed, ^18

and to proclaim the acceptable year of the Lord."{Isaiah 61:1-2} ^19

He closed the book, gave it back to the attendant, and sat down. The eyes of all in the synagogue were fastened on him. ^20

He began to tell them, "Today, this Scripture has been fulfilled in your hearing." ^21

All testified about him, and wondered at the gracious words which proceeded out of his mouth, and they said, "Isn't this [[people/Joseph_6|Joseph]]'s son?" ^22

He said to them, "Doubtless you will tell me this parable, 'Physician, heal yourself!  Whatever we have heard done at Capernaum, do also here in your hometown.'" ^23

He said, "Most certainly I tell you, no prophet is acceptable in his hometown. ^24

But truly I tell you, there were many widows in Israel in the days of [[people/Elijah|Elijah]], when the sky was shut up three years and six months, when a great famine came over all the land. ^25

[[people/Elijah|Elijah]] was sent to none of them, except to Zarephath, in the land of Sidon, to a woman who was a widow. ^26

There were many lepers in Israel in the time of [[people/Elisha|Elisha]] the prophet, yet not one of them was cleansed, except [[people/Naaman_2|Naaman]], the Syrian." ^27

They were all filled with wrath in the synagogue, as they heard these things. ^28

They rose up, threw him out of the city, and led him to the brow of the hill that their city was built on, that they might throw him off the cliff. ^29

But he, passing through the midst of them, went his way. ^30

He came down to Capernaum, a city of Galilee.  He was teaching them on the Sabbath day, ^31

and they were astonished at his teaching, for his word was with authority. ^32

In the synagogue there was a man who had a spirit of an unclean demon, and he cried out with a loud voice, ^33

saying, "Ah! what have we to do with you, [[people/YHVH|Jesus of Nazareth]]? Have you come to destroy us?  I know you who you are: the [[people/YHVH|Holy One of God]]!" ^34

[[people/YHVH|Jesus]] rebuked him, saying, "Be silent, and come out of him!" When the demon had thrown him down in their midst, he came out of him, having done him no harm. ^35

Amazement came on all, and they spoke together, one with another, saying, "What is this word?  For with authority and power he commands the unclean spirits, and they come out!" ^36

News about him went out into every place of the surrounding region. ^37

He rose up from the synagogue, and entered into [[people/Simon|Simon]]'s house. Simon's mother-in-law was afflicted with a great fever, and they begged him for her. ^38

He stood over her, and rebuked the fever; and it left her. Immediately she rose up and served them. ^39

When the sun was setting, all those who had any sick with various diseases brought them to him; and he laid his hands on every one of them, and healed them. ^40

Demons also came out from many, crying out, and saying, "You are the [[people/YHVH|Christ]], the [[people/YHVH|Son of God]]!"  Rebuking them, he didn't allow them to speak, because they knew that he was the Christ. ^41

When it was day, he departed and went into an uninhabited place, and the multitudes looked for him, and came to him, and held on to him, so that he wouldn't go away from them. ^42

But he said to them, "I must preach the good news of the Kingdom of [[people/YHVH|God]] to the other cities also.  For this reason I have been sent." ^43

He was preaching in the synagogues of Galilee. ^44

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