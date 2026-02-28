---
type: chapter
book: Acts 
book_id: 44 
chapter: 9
verses: 43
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
## Chapter 9
But [[people/Saul_2|Saul]], still breathing threats and slaughter against the disciples of the [[people/YHVH|Lord]], went to the high priest, ^1

and asked for letters from him to the synagogues of Damascus, that if he found any who were of the Way, whether men or women, he might bring them bound to Jerusalem. ^2

As he traveled, it happened that he got close to Damascus, and suddenly a light from the sky shone around him. ^3

He fell on the earth, and heard a voice saying to him, "[[people/Saul_2|Saul]], Saul, why do you persecute me?" ^4

He said, "Who are you, [[people/YHVH|Lord]]?"  The Lord said, "I am [[people/YHVH|Jesus]], whom you are persecuting.{TR adds "It's hard for you to kick against the goads."} ^5

But{TR omits "But" } rise up, and enter into the city, and you will be told what you must do." ^6

The men who traveled with him stood speechless, hearing the sound, but seeing no one. ^7

[[people/Saul_2|Saul]] arose from the ground, and when his eyes were opened, he saw no one.  They led him by the hand, and brought him into Damascus. ^8

He was without sight for three days, and neither ate nor drank. ^9

Now there was a certain disciple at Damascus named [[people/Ananias_2|Ananias]]. The [[people/YHVH|Lord]] said to him in a vision, "Ananias!"  He said, "Behold, it's me, Lord." ^10

The [[people/YHVH|Lord]] said to him, "Arise, and go to the street which is called Straight, and inquire in the house of Judah{or, [[people/Judas_4|Judas]]} for one named [[people/Saul_2|Saul]], a man of Tarsus. For behold, he is praying, ^11

and in a vision he has seen a man named [[people/Ananias_2|Ananias]] coming in, and laying his hands on him, that he might receive his sight." ^12

But [[people/Ananias_2|Ananias]] answered, "[[people/YHVH|Lord]], I have heard from many about this man, how much evil he did to your saints at Jerusalem. ^13

Here he has authority from the chief priests to bind all who call on your name." ^14

But the [[people/YHVH|Lord]] said to him, "Go your way, for he is my chosen vessel to bear my name before the nations and kings, and the children of Israel. ^15

For I will show him how many things he must suffer for my name's sake." ^16

[[people/Ananias_2|Ananias]] departed, and entered into the house.  Laying his hands on him, he said, "Brother [[people/Saul_2|Saul]], the Lord, who appeared to you on the road by which you came, has sent me, that you may receive your sight, and be filled with the Holy Spirit." ^17

Immediately something like scales fell from his eyes, and he received his sight.  He arose and was baptized. ^18

He took food and was strengthened.  Saul stayed several days with the disciples who were at Damascus. ^19

Immediately in the synagogues he proclaimed the Christ, that he is the [[people/YHVH|Son of God]]. ^20

All who heard him were amazed, and said, "Isn't this he who in Jerusalem made havoc of those who called on this name? And he had come here intending to bring them bound before the chief priests!" ^21

But [[people/Saul_2|Saul]] increased more in strength, and confounded the Jews who lived at Damascus, proving that this is the [[people/YHVH|Christ]]. ^22

When many days were fulfilled, the Jews conspired together to kill him, ^23

but their plot became known to [[people/Saul_2|Saul]].  They watched the gates both day and night that they might kill him, ^24

but his disciples took him by night, and let him down through the wall, lowering him in a basket. ^25

When Saul had come to Jerusalem, he tried to join himself to the disciples; but they were all afraid of him, not believing that he was a disciple. ^26

But [[people/Joseph_12|Barnabas]] took him, and brought him to the apostles, and declared to them how he had seen the [[people/YHVH|Lord]] in the way, and that he had spoken to him, and how at Damascus he had preached boldly in the name of [[people/YHVH|Jesus]]. ^27

He was with them entering into{TR and NU add "and going out"} Jerusalem, ^28

preaching boldly in the name of the Lord.  He spoke and disputed against the Hellenists,{The Hellenists were Hebrews who used Greek language and culture.} but they were seeking to kill him. ^29

When the brothers{The word for "brothers" here and where the context allows may also be correctly translated "brothers and sisters" or "siblings."} knew it, they brought him down to Caesarea, and sent him off to Tarsus. ^30

So the assemblies throughout all Judea and Galilee and Samaria had peace, and were built up.  They were multiplied, walking in the fear of the [[people/YHVH|Lord]] and in the comfort of the Holy Spirit. ^31

It happened, as [[people/Simon|Peter]] went throughout all those parts, he came down also to the saints who lived at Lydda. ^32

There he found a certain man named [[people/Aeneas|Aeneas]], who had been bedridden for eight years, because he was paralyzed. ^33

[[people/Simon|Peter]] said to him, "[[people/Aeneas|Aeneas]], [[people/YHVH|Jesus Christ]] heals you. Get up and make your bed!"  Immediately he arose. ^34

All who lived at Lydda and in Sharon saw him, and they turned to the [[people/YHVH|Lord]]. ^35

Now there was at Joppa a certain disciple named [[people/Tabitha|Tabitha]], which when translated, means [[people/Tabitha|Dorcas]].{"Dorcas" is Greek for "Gazelle."} This woman was full of good works and acts of mercy which she did. ^36

It happened in those days that she fell sick, and died. When they had washed her, they laid her in an upper chamber. ^37

As Lydda was near Joppa, the disciples, hearing that [[people/Simon|Peter]] was there, sent two men{Reading from NU, TR; MT omits "two men"} to him, imploring him not to delay in coming to them. ^38

[[people/Simon|Peter]] got up and went with them.  When he had come, they brought him into the upper chamber.  All the widows stood by him weeping, and showing the coats and garments which [[people/Tabitha|Dorcas]] had made while she was with them. ^39

[[people/Simon|Peter]] put them all out, and kneeled down and prayed. Turning to the body, he said, "[[people/Tabitha|Tabitha]], get up!" She opened her eyes, and when she saw Peter, she sat up. ^40

He gave her his hand, and raised her up.  Calling the saints and widows, he presented her alive. ^41

And it became known throughout all Joppa, and many believed in the [[people/YHVH|Lord]]. ^42

It happened, that he stayed many days in Joppa with one [[people/Simon_9|Simon]], a tanner. ^43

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