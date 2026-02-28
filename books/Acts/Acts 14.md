---
type: chapter
book: Acts 
book_id: 44 
chapter: 14
verses: 28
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
## Chapter 14
It happened in Iconium that they entered together into the synagogue of the Jews, and so spoke that a great multitude both of Jews and of Greeks believed. ^1

But the disbelieving{or, disobedient} Jews stirred up and embittered the souls of the Gentiles against the brothers. ^2

Therefore they stayed there a long time, speaking boldly in the [[people/YHVH|Lord]], who testified to the word of his grace, granting signs and wonders to be done by their hands. ^3

But the multitude of the city was divided.  Part sided with the Jews, and part with the apostles. ^4

When some of both the Gentiles and the Jews, with their rulers, made a violent attempt to mistreat and stone them, ^5

they became aware of it, and fled to the cities of Lycaonia, Lystra, Derbe, and the surrounding region. ^6

There they preached the Good News. ^7

At Lystra a certain man sat, impotent in his feet, a cripple from his mother's womb, who never had walked. ^8

He was listening to [[people/Saul_2|Paul]] speaking, who, fastening eyes on him, and seeing that he had faith to be made whole, ^9

said with a loud voice, "Stand upright on your feet!" He leaped up and walked. ^10

When the multitude saw what [[people/Saul_2|Paul]] had done, they lifted up their voice, saying in the language of Lycaonia, "The gods have come down to us in the likeness of men!" ^11

They called [[people/Joseph_12|Barnabas]] "Jupiter," and [[people/Saul_2|Paul]] "Mercury," because he was the chief speaker. ^12

The priest of Jupiter, whose temple was in front of their city, brought oxen and garlands to the gates, and would have made a sacrifice along with the multitudes. ^13

But when the apostles, [[people/Joseph_12|Barnabas]] and [[people/Saul_2|Paul]], heard of it, they tore their clothes, and sprang into the multitude, crying out, ^14

"Men, why are you doing these things?  We also are men of like passions with you, and bring you good news, that you should turn from these vain things to the living God, who made the sky and the earth and the sea, and all that is in them; ^15

who in the generations gone by allowed all the nations to walk in their own ways. ^16

Yet he didn't leave himself without witness, in that he did good and gave you{TR reads "us" instead of "you"} rains from the sky and fruitful seasons, filling our hearts with food and gladness." ^17

Even saying these things, they hardly stopped the multitudes from making a sacrifice to them. ^18

But some Jews from Antioch and Iconium came there, and having persuaded the multitudes, they stoned [[people/Saul_2|Paul]], and dragged him out of the city, supposing that he was dead. ^19

But as the disciples stood around him, he rose up, and entered into the city.  On the next day he went out with [[people/Joseph_12|Barnabas]] to Derbe. ^20

When they had preached the Good News to that city, and had made many disciples, they returned to Lystra, Iconium, and Antioch, ^21

confirming the souls of the disciples, exhorting them to continue in the faith, and that through many afflictions we must enter into the Kingdom of [[people/YHVH|God]]. ^22

When they had appointed elders for them in every assembly, and had prayed with fasting, they commended them to the [[people/YHVH|Lord]], on whom they had believed. ^23

They passed through Pisidia, and came to Pamphylia. ^24

When they had spoken the word in Perga, they went down to Attalia. ^25

From there they sailed to Antioch, from where they had been committed to the grace of [[people/YHVH|God]] for the work which they had fulfilled. ^26

When they had arrived, and had gathered the assembly together, they reported all the things that [[people/YHVH|God]] had done with them, and that he had opened a door of faith to the nations. ^27

They stayed there with the disciples for a long time. ^28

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