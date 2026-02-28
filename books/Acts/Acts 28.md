---
type: chapter
book: Acts 
book_id: 44 
chapter: 28
verses: 31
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
## Chapter 28
When we had escaped, then they{NU reads "we"} learned that the island was called Malta. ^1

The natives showed us uncommon kindness; for they kindled a fire, and received us all, because of the present rain, and because of the cold. ^2

But when [[people/Saul_2|Paul]] had gathered a bundle of sticks and laid them on the fire, a viper came out because of the heat, and fastened on his hand. ^3

When the natives saw the creature hanging from his hand, they said one to another, "No doubt this man is a murderer, whom, though he has escaped from the sea, yet Justice has not allowed to live." ^4

However he shook off the creature into the fire, and wasn't harmed. ^5

But they expected that he would have swollen or fallen down dead suddenly, but when they watched for a long time and saw nothing bad happen to him, they changed their minds, and said that he was a god. ^6

Now in the neighborhood of that place were lands belonging to the chief man of the island, named [[people/Publius|Publius]], who received us, and courteously entertained us for three days. ^7

It happened that the father of [[people/Publius|Publius]] lay sick of fever and dysentery.  [[people/Saul_2|Paul]] entered in to him, prayed, and laying his hands on him, healed him. ^8

Then when this was done, the rest also who had diseases in the island came, and were cured. ^9

They also honored us with many honors, and when we sailed, they put on board the things that we needed. ^10

After three months, we set sail in a ship of Alexandria which had wintered in the island, whose sign was "The Twin Brothers." ^11

Touching at Syracuse, we stayed there three days. ^12

From there we circled around and arrived at Rhegium. After one day, a south wind sprang up, and on the second day we came to Puteoli, ^13

where we found brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} and were entreated to stay with them for seven days.  So we came to Rome. ^14

From there the brothers, when they heard of us, came to meet us as far as The Market of Appius and The Three Taverns. When [[people/Saul_2|Paul]] saw them, he thanked [[people/YHVH|God]], and took courage. ^15

When we entered into Rome, the centurion delivered the prisoners to the captain of the guard, but [[people/Saul_2|Paul]] was allowed to stay by himself with the soldier who guarded him. ^16

It happened that after three days [[people/Saul_2|Paul]] called together those who were the leaders of the Jews.  When they had come together, he said to them, "I, brothers, though I had done nothing against the people, or the customs of our fathers, still was delivered prisoner from Jerusalem into the hands of the Romans, ^17

who, when they had examined me, desired to set me free, because there was no cause of death in me. ^18

But when the Jews spoke against it, I was constrained to appeal to [[people/Caesar_2|Caesar]], not that I had anything about which to accuse my nation. ^19

For this cause therefore I asked to see you and to speak with you. For because of the hope of [[people/Jacob|Israel]] I am bound with this chain." ^20

They said to him, "We neither received letters from Judea concerning you, nor did any of the brothers come here and report or speak any evil of you. ^21

But we desire to hear from you what you think.  For, as concerning this sect, it is known to us that everywhere it is spoken against." ^22

When they had appointed him a day, many people came to him at his lodging.  He explained to them, testifying about the Kingdom of [[people/YHVH|God]], and persuading them concerning [[people/YHVH|Jesus]], both from the law of [[people/Moses|Moses]] and from the prophets, from morning until evening. ^23

Some believed the things which were spoken, and some disbelieved. ^24

When they didn't agree among themselves, they departed after [[people/Saul_2|Paul]] had spoken one word, "The Holy Spirit spoke rightly through Isaiah, the prophet, to our fathers, ^25

saying, 'Go to this people, and say, in hearing, you will hear, but will in no way understand.  In seeing, you will see, but will in no way perceive. ^26

For this people's heart has grown callous.  Their ears are dull of hearing.  Their eyes they have closed. Lest they should see with their eyes, hear with their ears, understand with their heart, and would turn again, and I would heal them.'{Isaiah 6:9-10} ^27

"Be it known therefore to you, that the salvation of [[people/YHVH|God]] is sent to the nations.  They will also listen." ^28

When he had said these words, the Jews departed, having a great dispute among themselves. ^29

Paul stayed two whole years in his own rented house, and received all who were coming to him, ^30

preaching the Kingdom of [[people/YHVH|God]], and teaching the things concerning the [[people/YHVH|Lord Jesus Christ]] with all boldness, without hindrance. ^31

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