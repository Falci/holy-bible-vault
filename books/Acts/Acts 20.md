---
type: chapter
book: Acts 
book_id: 44 
chapter: 20
verses: 38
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
## Chapter 20
After the uproar had ceased, [[people/Saul_2|Paul]] sent for the disciples, took leave of them, and departed to go into Macedonia. ^1

When he had gone through those parts, and had encouraged them with many words, he came into Greece. ^2

When he had spent three months there, and a plot was made against him by Jews as he was about to set sail for Syria, he determined to return through Macedonia. ^3

These accompanied him as far as Asia:  [[people/Sopater|Sopater]] of Beroea; [[people/Aristarchus|Aristarchus]] and [[people/Secundus|Secundus]] of the Thessalonians; [[people/Gaius_2|Gaius]] of Derbe; [[people/Timothy|Timothy]]; and [[people/Tychicus|Tychicus]] and [[people/Trophimus|Trophimus]] of Asia. ^4

But these had gone ahead, and were waiting for us at Troas. ^5

We sailed away from Philippi after the days of Unleavened Bread, and came to them at Troas in five days, where we stayed seven days. ^6

On the first day of the week, when the disciples were gathered together to break bread, [[people/Saul_2|Paul]] talked with them, intending to depart on the next day, and continued his speech until midnight. ^7

There were many lights in the upper chamber where we{TR reads "they" instead of "we"} were gathered together. ^8

A certain young man named [[people/Eutychus|Eutychus]] sat in the window, weighed down with deep sleep.  As [[people/Saul_2|Paul]] spoke still longer, being weighed down by his sleep, he fell down from the third story, and was taken up dead. ^9

[[people/Saul_2|Paul]] went down, and fell upon him, and embracing him said, "Don't be troubled, for his life is in him." ^10

When he had gone up, and had broken bread, and eaten, and had talked with them a long while, even until break of day, he departed. ^11

They brought the boy in alive, and were greatly comforted. ^12

But we who went ahead to the ship set sail for Assos, intending to take [[people/Saul_2|Paul]] aboard there, for he had so arranged, intending himself to go by land. ^13

When he met us at Assos, we took him aboard, and came to Mitylene. ^14

Sailing from there, we came the following day opposite Chios. The next day we touched at Samos and stayed at Trogyllium, and the day after we came to Miletus. ^15

For [[people/Saul_2|Paul]] had determined to sail past Ephesus, that he might not have to spend time in Asia; for he was hastening, if it were possible for him, to be in Jerusalem on the day of Pentecost. ^16

From Miletus he sent to Ephesus, and called to himself the elders of the assembly. ^17

When they had come to him, he said to them, "You yourselves know, from the first day that I set foot in Asia, how I was with you all the time, ^18

serving the [[people/YHVH|Lord]] with all humility, with many tears, and with trials which happened to me by the plots of the Jews; ^19

how I didn't shrink from declaring to you anything that was profitable, teaching you publicly and from house to house, ^20

testifying both to Jews and to Greeks repentance toward [[people/YHVH|God]], and faith toward our Lord Jesus.{TR adds "Christ"} ^21

Now, behold, I go bound by the Spirit to Jerusalem, not knowing what will happen to me there; ^22

except that the Holy Spirit testifies in every city, saying that bonds and afflictions wait for me. ^23

But these things don't count; nor do I hold my life dear to myself, so that I may finish my race with joy, and the ministry which I received from the [[people/YHVH|Lord Jesus]], to fully testify to the Good News of the grace of [[people/YHVH|God]]. ^24

"Now, behold, I know that you all, among whom I went about preaching the Kingdom of God, will see my face no more. ^25

Therefore I testify to you this day that I am clean from the blood of all men, ^26

for I didn't shrink from declaring to you the whole counsel of [[people/YHVH|God]]. ^27

Take heed, therefore, to yourselves, and to all the flock, in which the Holy Spirit has made you overseers, to shepherd the assembly of the Lord and{TR, NU omit "the Lord and"} [[people/YHVH|God]] which he purchased with his own blood. ^28

For I know that after my departure, vicious wolves will enter in among you, not sparing the flock. ^29

Men will arise from among your own selves, speaking perverse things, to draw away the disciples after them. ^30

Therefore watch, remembering that for a period of three years I didn't cease to admonish everyone night and day with tears. ^31

Now, brothers,{The word for "brothers" here and where the context allows may also be correctly translated "brothers and sisters" or "siblings."} I entrust you to [[people/YHVH|God]], and to the word of his grace, which is able to build up, and to give you the inheritance among all those who are sanctified. ^32

I coveted no one's silver, or gold, or clothing. ^33

You yourselves know that these hands served my necessities, and those who were with me. ^34

In all things I gave you an example, that so laboring you ought to help the weak, and to remember the words of the [[people/YHVH|Lord Jesus]], that he himself said, 'It is more blessed to give than to receive.'" ^35

When he had spoken these things, he knelt down and prayed with them all. ^36

They all wept a lot, and fell on [[people/Saul_2|Paul]]'s neck and kissed him, ^37

sorrowing most of all because of the word which he had spoken, that they should see his face no more.  And they accompanied him to the ship. ^38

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