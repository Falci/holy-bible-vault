---
type: chapter
book: Mark 
book_id: 41 
chapter: 4
verses: 41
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
## Chapter 4
Again he began to teach by the seaside.  A great multitude was gathered to him, so that he entered into a boat in the sea, and sat down.  All the multitude were on the land by the sea. ^1

He taught them many things in parables, and told them in his teaching, ^2

"Listen!  Behold, the farmer went out to sow, ^3

and it happened, as he sowed, some seed fell by the road, and the birds{TR adds "of the air"} came and devoured it. ^4

Others fell on the rocky ground, where it had little soil, and immediately it sprang up, because it had no depth of soil. ^5

When the sun had risen, it was scorched; and because it had no root, it withered away. ^6

Others fell among the thorns, and the thorns grew up, and choked it, and it yielded no fruit. ^7

Others fell into the good ground, and yielded fruit, growing up and increasing.  Some brought forth thirty times, some sixty times, and some one hundred times as much." ^8

He said, "Whoever has ears to hear, let him hear." ^9

When he was alone, those who were around him with the twelve asked him about the parables. ^10

He said to them, "To you is given the mystery of the Kingdom of [[people/YHVH|God]], but to those who are outside, all things are done in parables, ^11

that 'seeing they may see, and not perceive; and hearing they may hear, and not understand; lest perhaps they should turn again, and their sins should be forgiven them.'"{Isaiah 6:9-10} ^12

He said to them, "Don't you understand this parable? How will you understand all of the parables? ^13

The farmer sows the word. ^14

The ones by the road are the ones where the word is sown; and when they have heard, immediately [[people/Satan|Satan]] comes, and takes away the word which has been sown in them. ^15

These in like manner are those who are sown on the rocky places, who, when they have heard the word, immediately receive it with joy. ^16

They have no root in themselves, but are short-lived. When oppression or persecution arises because of the word, immediately they stumble. ^17

Others are those who are sown among the thorns. These are those who have heard the word, ^18

and the cares of this age, and the deceitfulness of riches, and the lusts of other things entering in choke the word, and it becomes unfruitful. ^19

Those which were sown on the good ground are those who hear the word, and accept it, and bear fruit, some thirty times, some sixty times, and some one hundred times." ^20

He said to them, "Is the lamp brought to be put under a basket{literally, a modion, a dry measuring basket containing about a peck (about 9 litres)} or under a bed? Isn't it put on a stand? ^21

For there is nothing hidden, except that it should be made known; neither was anything made secret, but that it should come to light. ^22

If any man has ears to hear, let him hear." ^23

He said to them, "Take heed what you hear.  With whatever measure you measure, it will be measured to you, and more will be given to you who hear. ^24

For whoever has, to him will more be given, and he who doesn't have, even that which he has will be taken away from him." ^25

He said, "The Kingdom of [[people/YHVH|God]] is as if a man should cast seed on the earth, ^26

and should sleep and rise night and day, and the seed should spring up and grow, he doesn't know how. ^27

For the earth bears fruit:  first the blade, then the ear, then the full grain in the ear. ^28

But when the fruit is ripe, immediately he puts forth the sickle, because the harvest has come." ^29

He said, "How will we liken the Kingdom of [[people/YHVH|God]]?  Or with what parable will we illustrate it? ^30

It's like a grain of mustard seed, which, when it is sown in the earth, though it is less than all the seeds that are on the earth, ^31

yet when it is sown, grows up, and becomes greater than all the herbs, and puts out great branches, so that the birds of the sky can lodge under its shadow." ^32

With many such parables he spoke the word to them, as they were able to hear it. ^33

Without a parable he didn't speak to them; but privately to his own disciples he explained everything. ^34

On that day, when evening had come, he said to them, "Let's go over to the other side." ^35

Leaving the multitude, they took him with them, even as he was, in the boat.  Other small boats were also with him. ^36

A big wind storm arose, and the waves beat into the boat, so much that the boat was already filled. ^37

He himself was in the stern, asleep on the cushion, and they woke him up, and told him, "[[people/YHVH|Teacher]], don't you care that we are dying?" ^38

He awoke, and rebuked the wind, and said to the sea, "Peace! Be still!"  The wind ceased, and there was a great calm. ^39

He said to them, "Why are you so afraid?  How is it that you have no faith?" ^40

They were greatly afraid, and said to one another, "Who then is this, that even the wind and the sea obey him?" ^41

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