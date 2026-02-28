---
type: chapter
book: Acts 
book_id: 44 
chapter: 23
verses: 35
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
## Chapter 23
[[people/Saul_2|Paul]], looking steadfastly at the council, said, "Brothers, I have lived before [[people/YHVH|God]] in all good conscience until this day." ^1

The high priest, [[people/Ananias_3|Ananias]], commanded those who stood by him to strike him on the mouth. ^2

Then [[people/Saul_2|Paul]] said to him, "[[people/YHVH|God]] will strike you, you whitewashed wall! Do you sit to judge me according to the law, and command me to be struck contrary to the law?" ^3

Those who stood by said, "Do you malign [[people/YHVH|God]]'s high priest?" ^4

[[people/Saul_2|Paul]] said, "I didn't know, brothers, that he was high priest. For it is written, 'You shall not speak evil of a ruler of your people.'"{Exodus 22:28} ^5

But when [[people/Saul_2|Paul]] perceived that the one part were Sadducees and the other Pharisees, he cried out in the council, "Men and brothers, I am a Pharisee, a son of Pharisees. Concerning the hope and resurrection of the dead I am being judged!" ^6

When he had said this, an argument arose between the Pharisees and Sadducees, and the assembly was divided. ^7

For the Sadducees say that there is no resurrection, nor angel, nor spirit; but the Pharisees confess all of these. ^8

A great clamor arose, and some of the scribes of the Pharisees part stood up, and contended, saying, "We find no evil in this man. But if a spirit or angel has spoken to him, let's not fight against God!" ^9

When a great argument arose, the commanding officer, fearing that [[people/Saul_2|Paul]] would be torn in pieces by them, commanded the soldiers to go down and take him by force from among them, and bring him into the barracks. ^10

The following night, the [[people/YHVH|Lord]] stood by him, and said, "Cheer up, Paul, for as you have testified about me at Jerusalem, so you must testify also at Rome." ^11

When it was day, some of the Jews banded together, and bound themselves under a curse, saying that they would neither eat nor drink until they had killed [[people/Saul_2|Paul]]. ^12

There were more than forty people who had made this conspiracy. ^13

They came to the chief priests and the elders, and said, "We have bound ourselves under a great curse, to taste nothing until we have killed [[people/Saul_2|Paul]]. ^14

Now therefore, you with the council inform the commanding officer that he should bring him down to you tomorrow, as though you were going to judge his case more exactly. We are ready to kill him before he comes near." ^15

But [[people/Saul_2|Paul]]'s sister's son heard of their lying in wait, and he came and entered into the barracks and told Paul. ^16

[[people/Saul_2|Paul]] summoned one of the centurions, and said, "Bring this young man to the commanding officer, for he has something to tell him." ^17

So he took him, and brought him to the commanding officer, and said, "[[people/Saul_2|Paul]], the prisoner, summoned me and asked me to bring this young man to you, who has something to tell you." ^18

The commanding officer took him by the hand, and going aside, asked him privately, "What is it that you have to tell me?" ^19

He said, "The Jews have agreed to ask you to bring [[people/Saul_2|Paul]] down to the council tomorrow, as though intending to inquire somewhat more accurately concerning him. ^20

Therefore don't yield to them, for more than forty men lie in wait for him, who have bound themselves under a curse neither to eat nor to drink until they have killed him. Now they are ready, looking for the promise from you." ^21

So the commanding officer let the young man go, charging him, "Tell no one that you have revealed these things to me." ^22

He called to himself two of the centurions, and said, "Prepare two hundred soldiers to go as far as Caesarea, with seventy horsemen, and two hundred men armed with spears, at the third hour of the night{about 9:00 PM}." ^23

He asked them to provide animals, that they might set [[people/Saul_2|Paul]] on one, and bring him safely to [[people/Felix|Felix]] the governor. ^24

He wrote a letter like this: ^25

"[[people/Claudius_2|Claudius Lysias]] to the most excellent governor Felix:  Greetings. ^26

"This man was seized by the Jews, and was about to be killed by them, when I came with the soldiers and rescued him, having learned that he was a Roman. ^27

Desiring to know the cause why they accused him, I brought him down to their council. ^28

I found him to be accused about questions of their law, but to have nothing laid to his charge worthy of death or of bonds. ^29

When I was told that the Jews lay in wait for the man, I sent him to you immediately, charging his accusers also to bring their accusations against him before you.  Farewell." ^30

So the soldiers, carrying out their orders, took [[people/Saul_2|Paul]] and brought him by night to Antipatris. ^31

But on the next day they left the horsemen to go with him, and returned to the barracks. ^32

When they came to Caesarea and delivered the letter to the governor, they also presented [[people/Saul_2|Paul]] to him. ^33

When the governor had read it, he asked what province he was from. When he understood that he was from Cilicia, he said, ^34

"I will hear you fully when your accusers also arrive." He commanded that he be kept in [[people/Herod_3|Herod]]'s palace. ^35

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