---
type: chapter
book: Romans 
book_id: 45 
chapter: 3
verses: 31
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
## Chapter 3
Then what advantage does the Jew have?  Or what is the profit of circumcision? ^1

Much in every way!  Because first of all, they were entrusted with the oracles of [[people/YHVH|God]]. ^2

For what if some were without faith?  Will their lack of faith nullify the faithfulness of [[people/YHVH|God]]? ^3

May it never be!  Yes, let [[people/YHVH|God]] be found true, but every man a liar. As it is written, "That you might be justified in your words, and might prevail when you come into judgment."{Psalm 51:4} ^4

But if our unrighteousness commends the righteousness of [[people/YHVH|God]], what will we say?  Is God unrighteous who inflicts wrath? I speak like men do. ^5

May it never be!  For then how will [[people/YHVH|God]] judge the world? ^6

For if the truth of [[people/YHVH|God]] through my lie abounded to his glory, why am I also still judged as a sinner? ^7

Why not (as we are slanderously reported, and as some affirm that we say), "Let us do evil, that good may come?" Those who say so are justly condemned. ^8

What then?  Are we better than they?  No, in no way. For we previously charged both Jews and Greeks, that they are all under sin. ^9

As it is written, "There is no one righteous; no, not one. ^10

There is no one who understands.  There is no one who seeks after [[people/YHVH|God]]. ^11

They have all turned aside.  They have together become unprofitable. There is no one who does good, no, not, so much as one."{Psalms 14:1-3; 53:1-3; Ecclesiastes 7:20} ^12

"Their throat is an open tomb.  With their tongues they have used deceit."{Psalm 5:9} "The poison of vipers is under their lips;"{Psalm 140:3} ^13

"Whose mouth is full of cursing and bitterness."{Psalm 10:7} ^14

"Their feet are swift to shed blood. ^15

Destruction and misery are in their ways. ^16

The way of peace, they haven't known."{Isaiah 59:7-8} ^17

"There is no fear of [[people/YHVH|God]] before their eyes."{Psalm 36:1} ^18

Now we know that whatever things the law says, it speaks to those who are under the law, that every mouth may be closed, and all the world may be brought under the judgment of [[people/YHVH|God]]. ^19

Because by the works of the law, no flesh will be justified in his sight.  For through the law comes the knowledge of sin. ^20

But now apart from the law, a righteousness of [[people/YHVH|God]] has been revealed, being testified by the law and the prophets; ^21

even the righteousness of [[people/YHVH|God]] through faith in [[people/YHVH|Jesus Christ]] to all and on all those who believe.  For there is no distinction, ^22

for all have sinned, and fall short of the glory of [[people/YHVH|God]]; ^23

being justified freely by his grace through the redemption that is in [[people/YHVH|Christ Jesus]]; ^24

whom [[people/YHVH_2|God]] set forth to be an atoning sacrifice{or, a propitiation}, through faith in his blood, for a demonstration of his righteousness through the passing over of prior sins, in God's forbearance; ^25

to demonstrate his righteousness at this present time; that he might himself be just, and the justifier of him who has faith in [[people/YHVH|Jesus]]. ^26

Where then is the boasting?  It is excluded.  By what manner of law? Of works?  No, but by a law of faith. ^27

We maintain therefore that a man is justified by faith apart from the works of the law. ^28

Or is [[people/YHVH|God]] the God of Jews only?  Isn't he the God of Gentiles also? Yes, of Gentiles also, ^29

since indeed there is one [[people/YHVH|God]] who will justify the circumcised by faith, and the uncircumcised through faith. ^30

Do we then nullify the law through faith?  May it never be! No, we establish the law. ^31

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