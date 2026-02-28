---
type: chapter
book: Romans 
book_id: 45 
chapter: 8
verses: 39
---
# Romans 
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
There is therefore now no condemnation to those who are in [[people/YHVH|Christ Jesus]], who don't walk according to the flesh, but according to the Spirit.{NU omits "who don't walk according to the flesh, but according to the Spirit"} ^1

For the law of the Spirit of life in [[people/YHVH|Christ Jesus]] made me free from the law of sin and of death. ^2

For what the law couldn't do, in that it was weak through the flesh, [[people/YHVH_2|God]] did, sending his own [[people/YHVH|Son]] in the likeness of sinful flesh and for sin, he condemned sin in the flesh; ^3

that the ordinance of the law might be fulfilled in us, who walk not after the flesh, but after the Spirit. ^4

For those who live according to the flesh set their minds on the things of the flesh, but those who live according to the Spirit, the things of the Spirit. ^5

For the mind of the flesh is death, but the mind of the Spirit is life and peace; ^6

because the mind of the flesh is hostile towards [[people/YHVH_2|God]]; for it is not subject to God's law, neither indeed can it be. ^7

Those who are in the flesh can't please [[people/YHVH_2|God]]. ^8

But you are not in the flesh but in the Spirit, if it is so that the Spirit of [[people/YHVH_2|God]] dwells in you.  But if any man doesn't have the Spirit of [[people/YHVH|Christ]], he is not his. ^9

If [[people/YHVH|Christ]] is in you, the body is dead because of sin, but the spirit is alive because of righteousness. ^10

But if the Spirit of him who raised up [[people/YHVH|Jesus]] from the dead dwells in you, he who raised up [[people/YHVH|Christ Jesus]] from the dead will also give life to your mortal bodies through his Spirit who dwells in you. ^11

So then, brothers, we are debtors, not to the flesh, to live after the flesh. ^12

For if you live after the flesh, you must die; but if by the Spirit you put to death the deeds of the body, you will live. ^13

For as many as are led by the Spirit of [[people/YHVH_2|God]], these are children of God. ^14

For you didn't receive the spirit of bondage again to fear, but you received the Spirit of adoption, by whom we cry, "Abba{Abba is an Aramaic word for father or daddy, often used affectionately and respectfully in prayer to our Father in heaven.}!  Father!" ^15

The Spirit himself testifies with our spirit that we are children of [[people/YHVH_2|God]]; ^16

and if children, then heirs; heirs of [[people/YHVH_2|God]], and joint heirs with [[people/YHVH|Christ]]; if indeed we suffer with him, that we may also be glorified with him. ^17

For I consider that the sufferings of this present time are not worthy to be compared with the glory which will be revealed toward us. ^18

For the creation waits with eager expectation for the children of [[people/YHVH_2|God]] to be revealed. ^19

For the creation was subjected to vanity, not of its own will, but because of him who subjected it, in hope ^20

that the creation itself also will be delivered from the bondage of decay into the liberty of the glory of the children of [[people/YHVH_2|God]]. ^21

For we know that the whole creation groans and travails in pain together until now. ^22

Not only so, but ourselves also, who have the first fruits of the Spirit, even we ourselves groan within ourselves, waiting for adoption, the redemption of our body. ^23

For we were saved in hope, but hope that is seen is not hope. For who hopes for that which he sees? ^24

But if we hope for that which we don't see, we wait for it with patience. ^25

In the same way, the Spirit also helps our weaknesses, for we don't know how to pray as we ought.  But the Spirit himself makes intercession for us with groanings which can't be uttered. ^26

He who searches the hearts knows what is on the Spirit's mind, because he makes intercession for the saints according to [[people/YHVH_2|God]]. ^27

We know that all things work together for good for those who love [[people/YHVH_2|God]], to those who are called according to his purpose. ^28

For whom he foreknew, he also predestined to be conformed to the image of his [[people/YHVH|Son]], that he might be the firstborn among many brothers.{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} ^29

Whom he predestined, those he also called. Whom he called, those he also justified.  Whom he justified, those he also glorified. ^30

What then shall we say about these things?  If [[people/YHVH_2|God]] is for us, who can be against us? ^31

He who didn't spare his own [[people/YHVH|Son]], but delivered him up for us all, how would he not also with him freely give us all things? ^32

Who could bring a charge against [[people/YHVH_2|God]]'s chosen ones? It is God who justifies. ^33

Who is he who condemns?  It is Christ who died, yes rather, who was raised from the dead, who is at the right hand of [[people/YHVH_2|God]], who also makes intercession for us. ^34

Who shall separate us from the love of [[people/YHVH|Christ]]?  Could oppression, or anguish, or persecution, or famine, or nakedness, or peril, or sword? ^35

Even as it is written, "For your sake we are killed all day long. We were accounted as sheep for the slaughter."{Psalm 44:22} ^36

No, in all these things, we are more than conquerors through him who loved us. ^37

For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor things present, nor things to come, nor powers, ^38

nor height, nor depth, nor any other created thing, will be able to separate us from the love of [[people/YHVH_2|God]], which is in [[people/YHVH|Christ Jesus]] our [[people/YHVH|Lord]]. ^39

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