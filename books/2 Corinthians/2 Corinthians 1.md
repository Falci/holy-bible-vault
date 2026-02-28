---
type: chapter
book: 2 Corinthians 
book_id: 47 
chapter: 1
verses: 24
---
# 2 Corinthians 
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
## Chapter 1
[[people/Saul_2|Paul]], an apostle of [[people/YHVH|Christ Jesus]] through the will of [[people/YHVH|God]], and [[people/Timothy|Timothy]] our brother, to the assembly of [[people/YHVH|God]] which is at Corinth, with all the saints who are in the whole of Achaia: ^1

Grace to you and peace from [[people/YHVH_2|God our Father]] and the [[people/YHVH|Lord Jesus Christ]]. ^2

Blessed be the [[people/YHVH_2|God]] and [[people/YHVH_2|Father]] of our [[people/YHVH|Lord Jesus Christ]], the Father of mercies and God of all comfort; ^3

who comforts us in all our affliction, that we may be able to comfort those who are in any affliction, through the comfort with which we ourselves are comforted by [[people/YHVH_2|God]]. ^4

For as the sufferings of [[people/YHVH|Christ]] abound to us, even so our comfort also abounds through Christ. ^5

But if we are afflicted, it is for your comfort and salvation. If we are comforted, it is for your comfort, which produces in you the patient enduring of the same sufferings which we also suffer. ^6

Our hope for you is steadfast, knowing that, since you are partakers of the sufferings, so also are you of the comfort. ^7

For we don't desire to have you uninformed, brothers,{The word for "brothers" here and where context allows may also be correctly translated "brothers and sisters" or "siblings."} concerning our affliction which happened to us in Asia, that we were weighed down exceedingly, beyond our power, so much that we despaired even of life. ^8

Yes, we ourselves have had the sentence of death within ourselves, that we should not trust in ourselves, but in [[people/YHVH|God]] who raises the dead, ^9

who delivered us out of so great a death, and does deliver; on whom we have set our hope that he will also still deliver us; ^10

you also helping together on our behalf by your supplication; that, for the gift bestowed on us by means of many, thanks may be given by many persons on your behalf. ^11

For our boasting is this:  the testimony of our conscience, that in holiness and sincerity of [[people/YHVH|God]], not in fleshly wisdom but in the grace of God we behaved ourselves in the world, and more abundantly toward you. ^12

For we write no other things to you, than what you read or even acknowledge, and I hope you will acknowledge to the end; ^13

as also you acknowledged us in part, that we are your boasting, even as you also are ours, in the day of our [[people/YHVH|Lord Jesus]]. ^14

In this confidence, I was determined to come first to you, that you might have a second benefit; ^15

and by you to pass into Macedonia, and again from Macedonia to come to you, and to be sent forward by you on my journey to Judea. ^16

When I therefore was thus determined, did I show fickleness? Or the things that I purpose, do I purpose according to the flesh, that with me there should be the "Yes, yes" and the "No, no?" ^17

But as [[people/YHVH|God]] is faithful, our word toward you was not "Yes and no." ^18

For the [[people/YHVH|Son of God]], Jesus Christ, who was preached among you by us, by me, [[people/Silas|Silvanus]], and [[people/Timothy|Timothy]], was not "Yes and no," but in him is "Yes." ^19

For however many are the promises of [[people/YHVH|God]], in him is the "Yes." Therefore also through him is the "Amen," to the glory of God through us. ^20

Now he who establishes us with you in [[people/YHVH|Christ]], and anointed us, is [[people/YHVH|God]]; ^21

who also sealed us, and gave us the down payment of the Spirit in our hearts. ^22

But I call [[people/YHVH|God]] for a witness to my soul, that I didn't come to Corinth to spare you. ^23

Not that we have lordship over your faith, but are fellow workers with you for your joy.  For you stand firm in faith. ^24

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