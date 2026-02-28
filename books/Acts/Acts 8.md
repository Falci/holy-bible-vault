---
type: chapter
book: Acts 
book_id: 44 
chapter: 8
verses: 40
---
# Acts 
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
[[people/Saul_2|Saul]] was consenting to his death.  A great persecution arose against the assembly which was in Jerusalem in that day. They were all scattered abroad throughout the regions of Judea and Samaria, except for the apostles. ^1

Devout men buried [[people/Stephen|Stephen]], and lamented greatly over him. ^2

But [[people/Saul_2|Saul]] ravaged the assembly, entering into every house, and dragged both men and women off to prison. ^3

Therefore those who were scattered abroad went around preaching the word. ^4

[[people/Philip|Philip]] went down to the city of Samaria, and proclaimed to them the [[people/YHVH|Christ]]. ^5

The multitudes listened with one accord to the things that were spoken by [[people/Philip|Philip]], when they heard and saw the signs which he did. ^6

For unclean spirits came out of many of those who had them. They came out, crying with a loud voice.  Many who had been paralyzed and lame were healed. ^7

There was great joy in that city. ^8

But there was a certain man, [[people/Simon_8|Simon]] by name, who used to practice sorcery in the city, and amazed the people of Samaria, making himself out to be some great one, ^9

to whom they all listened, from the least to the greatest, saying, "This man is that great power of [[people/YHVH|God]]." ^10

They listened to him, because for a long time he had amazed them with his sorceries. ^11

But when they believed [[people/Philip|Philip]] preaching good news concerning the Kingdom of [[people/YHVH|God]] and the name of [[people/YHVH|Jesus Christ]], they were baptized, both men and women. ^12

[[people/Simon_8|Simon]] himself also believed.  Being baptized, he continued with [[people/Philip|Philip]].  Seeing signs and great miracles occurring, he was amazed. ^13

Now when the apostles who were at Jerusalem heard that Samaria had received the word of [[people/YHVH|God]], they sent [[people/Simon|Peter]] and [[people/John_2|John]] to them, ^14

who, when they had come down, prayed for them, that they might receive the Holy Spirit; ^15

for as yet he had fallen on none of them.  They had only been baptized in the name of Christ Jesus. ^16

Then they laid their hands on them, and they received the Holy Spirit. ^17

Now when [[people/Simon_8|Simon]] saw that the Holy Spirit was given through the laying on of the apostles' hands, he offered them money, ^18

saying, "Give me also this power, that whoever I lay my hands on may receive the Holy Spirit." ^19

But [[people/Simon|Peter]] said to him, "May your silver perish with you, because you thought you could obtain the gift of [[people/YHVH|God]] with money! ^20

You have neither part nor lot in this matter, for your heart isn't right before [[people/YHVH|God]]. ^21

Repent therefore of this, your wickedness, and ask God if perhaps the thought of your heart may be forgiven you. ^22

For I see that you are in the gall of bitterness and in the bondage of iniquity." ^23

[[people/Simon_8|Simon]] answered, "Pray for me to the [[people/YHVH|Lord]], that none of the things which you have spoken happen to me." ^24

They therefore, when they had testified and spoken the word of the [[people/YHVH|Lord]], returned to Jerusalem, and preached the Good News to many villages of the Samaritans. ^25

But an angel of the [[people/YHVH|Lord]] spoke to [[people/Philip|Philip]], saying, "Arise, and go toward the south to the way that goes down from Jerusalem to Gaza. This is a desert." ^26

He arose and went; and behold, there was a man of Ethiopia, a eunuch of great authority under [[people/Candace|Candace]], queen of the Ethiopians, who was over all her treasure, who had come to Jerusalem to worship. ^27

He was returning and sitting in his chariot, and was reading the prophet [[people/Isaiah|Isaiah]]. ^28

The Spirit said to [[people/Philip|Philip]], "Go near, and join yourself to this chariot." ^29

[[people/Philip|Philip]] ran to him, and heard him reading [[people/Isaiah|Isaiah]] the prophet, and said, "Do you understand what you are reading?" ^30

He said, "How can I, unless someone explains it to me?" He begged [[people/Philip|Philip]] to come up and sit with him. ^31

Now the passage of the Scripture which he was reading was this, "He was led as a sheep to the slaughter.  As a lamb before his shearer is silent, so he doesn't open his mouth. ^32

In his humiliation, his judgment was taken away. Who will declare His generation?  For his life is taken from the earth."{Isaiah 53:7,8} ^33

The eunuch answered [[people/Philip|Philip]], "Who is the prophet talking about? About himself, or about someone else?" ^34

[[people/Philip|Philip]] opened his mouth, and beginning from this Scripture, preached to him [[people/YHVH|Jesus]]. ^35

As they went on the way, they came to some water, and [[people/the Ethiopian eunuch|the eunuch]] said, "Behold, here is water.  What is keeping me from being baptized?" ^36

{TR adds "[[people/Philip|Philip]] said, 'If you believe with all your heart, you may.' He answered, 'I believe that [[people/YHVH|Jesus Christ]] is the [[people/YHVH|Son of God]].'"} ^37

He commanded the chariot to stand still, and they both went down into the water, both [[people/Philip|Philip]] and the eunuch, and he baptized him. ^38

When they came up out of the water, the Spirit of the [[people/YHVH|Lord]] caught [[people/Philip|Philip]] away, and the eunuch didn't see him any more, for he went on his way rejoicing. ^39

But [[people/Philip|Philip]] was found at Azotus.  Passing through, he preached the Good News to all the cities, until he came to Caesarea. ^40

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