---
type: chapter
book: Acts 
book_id: 44 
chapter: 11
verses: 30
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
## Chapter 11
Now the apostles and the brothers{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} who were in Judea heard that the Gentiles had also received the word of [[people/YHVH|God]]. ^1

When [[people/Simon|Peter]] had come up to Jerusalem, those who were of the circumcision contended with him, ^2

saying, "You went in to uncircumcised men, and ate with them!" ^3

But [[people/Simon|Peter]] began, and explained to them in order, saying, ^4

"I was in the city of Joppa praying, and in a trance I saw a vision:  a certain container descending, like it was a great sheet let down from heaven by four corners. It came as far as me. ^5

When I had looked intently at it, I considered, and saw the four-footed animals of the earth, wild animals, creeping things, and birds of the sky. ^6

I also heard a voice saying to me, 'Rise, [[people/Simon|Peter]], kill and eat!' ^7

But I said, 'Not so, Lord, for nothing unholy or unclean has ever entered into my mouth.' ^8

But a voice answered me the second time out of heaven, 'What [[people/YHVH|God]] has cleansed, don't you call unclean.' ^9

This was done three times, and all were drawn up again into heaven. ^10

Behold, immediately three men stood before the house where I was, having been sent from Caesarea to me. ^11

The Spirit told me to go with them, without discriminating. These six brothers also accompanied me, and we entered into the man's house. ^12

He told us how he had seen the angel standing in his house, and saying to him, 'Send to Joppa, and get [[people/Simon|Simon]], whose surname is [[people/Simon|Peter]], ^13

who will speak to you words by which you will be saved, you and all your house.' ^14

As I began to speak, the Holy Spirit fell on them, even as on us at the beginning. ^15

I remembered the word of the [[people/YHVH|Lord]], how he said, '[[people/John|John]] indeed baptized in water, but you will be baptized in the Holy Spirit.' ^16

If then [[people/YHVH|God]] gave to them the same gift as us, when we believed in the [[people/YHVH|Lord Jesus Christ]], who was I, that I could withstand God?" ^17

When they heard these things, they held their peace, and glorified [[people/YHVH|God]], saying, "Then God has also granted to the Gentiles repentance to life!" ^18

They therefore who were scattered abroad by the oppression that arose about [[people/Stephen|Stephen]] traveled as far as Phoenicia, Cyprus, and Antioch, speaking the word to no one except to Jews only. ^19

But there were some of them, men of Cyprus and Cyrene, who, when they had come to Antioch, spoke to the Hellenists,{A Hellenist is someone who keeps Greek customs and culture.} preaching the [[people/YHVH|Lord Jesus]]. ^20

The hand of the [[people/YHVH|Lord]] was with them, and a great number believed and turned to the Lord. ^21

The report concerning them came to the ears of the assembly which was in Jerusalem.  They sent out [[people/Joseph_12|Barnabas]] to go as far as Antioch, ^22

who, when he had come, and had seen the grace of [[people/YHVH|God]], was glad. He exhorted them all, that with purpose of heart they should remain near to the [[people/YHVH|Lord]]. ^23

For he was a good man, and full of the Holy Spirit and of faith, and many people were added to the [[people/YHVH|Lord]]. ^24

Barnabas went out to Tarsus to look for [[people/Saul_2|Saul]]. ^25

When he had found him, he brought him to Antioch. It happened, that for a whole year they were gathered together with the assembly, and taught many people. The disciples were first called Christians in Antioch. ^26

Now in these days, prophets came down from Jerusalem to Antioch. ^27

One of them named [[people/Agabus|Agabus]] stood up, and indicated by the Spirit that there should be a great famine all over the world, which also happened in the days of [[people/Claudius|Claudius]]. ^28

As any of the disciples had plenty, each determined to send relief to the brothers who lived in Judea; ^29

which they also did, sending it to the elders by the hands of [[people/Joseph_12|Barnabas]] and [[people/Saul_2|Saul]]. ^30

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