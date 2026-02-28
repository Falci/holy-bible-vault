---
type: chapter
book: Acts 
book_id: 44 
chapter: 15
verses: 41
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
## Chapter 15
Some men came down from Judea and taught the brothers, "Unless you are circumcised after the custom of [[people/Moses|Moses]], you can't be saved." ^1

Therefore when [[people/Saul_2|Paul]] and [[people/Joseph_12|Barnabas]] had no small discord and discussion with them, they appointed Paul and Barnabas, and some others of them, to go up to Jerusalem to the apostles and elders about this question. ^2

They, being sent on their way by the assembly, passed through both Phoenicia and Samaria, declaring the conversion of the Gentiles. They caused great joy to all the brothers.{The word for "brothers" here and where the context allows may also be correctly translated "brothers and sisters" or "siblings."} ^3

When they had come to Jerusalem, they were received by the assembly and the apostles and the elders, and they reported all things that [[people/YHVH|God]] had done with them. ^4

But some of the sect of the Pharisees who believed rose up, saying, "It is necessary to circumcise them, and to charge them to keep the law of [[people/Moses|Moses]]." ^5

The apostles and the elders were gathered together to see about this matter. ^6

When there had been much discussion, [[people/Simon|Peter]] rose up and said to them, "Brothers, you know that a good while ago [[people/YHVH|God]] made a choice among you, that by my mouth the nations should hear the word of the Good News, and believe. ^7

[[people/YHVH|God]], who knows the heart, testified about them, giving them the Holy Spirit, just like he did to us. ^8

He made no distinction between us and them, cleansing their hearts by faith. ^9

Now therefore why do you tempt [[people/YHVH|God]], that you should put a yoke on the neck of the disciples which neither our fathers nor we were able to bear? ^10

But we believe that we are saved through the grace of the [[people/YHVH|Lord Jesus]],{TR adds "Christ"} just as they are." ^11

All the multitude kept silence, and they listened to [[people/Joseph_12|Barnabas]] and [[people/Saul_2|Paul]] reporting what signs and wonders [[people/YHVH|God]] had done among the nations through them. ^12

After they were silent, [[people/James|James]] answered, "Brothers, listen to me. ^13

[[people/Simon|Simeon]] has reported how [[people/YHVH|God]] first visited the nations, to take out of them a people for his name. ^14

This agrees with the words of the prophets.  As it is written, ^15

'After these things I will return.  I will again build the tent of [[people/David|David]], which has fallen.  I will again build its ruins. I will set it up, ^16

That the rest of men may seek after the Lord; All the Gentiles who are called by my name, Says the Lord, who does all these things.{Amos 9:11-12} ^17

All his works are known to God from eternity.' ^18

"Therefore my judgment is that we don't trouble those from among the Gentiles who turn to [[people/YHVH|God]], ^19

but that we write to them that they abstain from the pollution of idols, from sexual immorality, from what is strangled, and from blood. ^20

For [[people/Moses|Moses]] from generations of old has in every city those who preach him, being read in the synagogues every Sabbath." ^21

Then it seemed good to the apostles and the elders, with the whole assembly, to choose men out of their company, and send them to Antioch with [[people/Saul_2|Paul]] and [[people/Joseph_12|Barnabas]]:  [[people/Judas_5|Judas]] called [[people/Judas_5|Barsabbas]], and [[people/Silas|Silas]], chief men among the brothers.{The word for "brothers" here and where the context allows may also be correctly translated "brothers and sisters" or "siblings."} ^22

They wrote these things by their hand:  "The apostles, the elders, and the brothers, to the brothers who are of the Gentiles in Antioch, Syria, and Cilicia:  greetings. ^23

Because we have heard that some who went out from us have troubled you with words, unsettling your souls, saying, 'You must be circumcised and keep the law,' to whom we gave no commandment; ^24

it seemed good to us, having come to one accord, to choose out men and send them to you with our beloved [[people/Joseph_12|Barnabas]] and [[people/Saul_2|Paul]], ^25

men who have risked their lives for the name of our [[people/YHVH|Lord Jesus Christ]]. ^26

We have sent therefore [[people/Judas_5|Judas]] and [[people/Silas|Silas]], who themselves will also tell you the same things by word of mouth. ^27

For it seemed good to the Holy Spirit, and to us, to lay no greater burden on you than these necessary things: ^28

that you abstain from things sacrificed to idols, from blood, from things strangled, and from sexual immorality, from which if you keep yourselves, it will be well with you.  Farewell." ^29

So, when they were sent off, they came to Antioch. Having gathered the multitude together, they delivered the letter. ^30

When they had read it, they rejoiced over the encouragement. ^31

[[people/Judas_5|Judas]] and [[people/Silas|Silas]], also being prophets themselves, encouraged the brothers with many words, and strengthened them. ^32

After they had spent some time there, they were sent back with greetings from the brothers to the apostles. ^33

{Some manuscripts add:  But it seemed good to [[people/Silas|Silas]] to stay there.} ^34

But [[people/Saul_2|Paul]] and [[people/Joseph_12|Barnabas]] stayed in Antioch, teaching and preaching the word of the [[people/YHVH|Lord]], with many others also. ^35

After some days [[people/Saul_2|Paul]] said to [[people/Joseph_12|Barnabas]], "Let's return now and visit our brothers in every city in which we proclaimed the word of the [[people/YHVH|Lord]], to see how they are doing." ^36

[[people/Joseph_12|Barnabas]] planned to take [[people/John_5|John]], who was called [[people/John_5|Mark]], with them also. ^37

But [[people/Saul_2|Paul]] didn't think that it was a good idea to take with them someone who had withdrawn from them in Pamphylia, and didn't go with them to do the work. ^38

Then the contention grew so sharp that they separated from each other.  [[people/Joseph_12|Barnabas]] took [[people/John_5|Mark]] with him, and sailed away to Cyprus, ^39

but [[people/Saul_2|Paul]] chose [[people/Silas|Silas]], and went out, being commended by the brothers to the grace of God. ^40

He went through Syria and Cilicia, strengthening the assemblies. ^41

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