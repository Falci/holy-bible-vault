---
type: chapter
book: Exodus 
book_id: 2 
chapter: 18
verses: 27
---
# Exodus 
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
## Chapter 18
Now [[people/Reuel_2|Jethro]], the priest of Midian, [[people/Moses|Moses]]' father-in-law, heard of all that [[people/YHVH|God]] had done for Moses, and for Israel his people, how that Yahweh had brought Israel out of Egypt. ^1

[[people/Reuel_2|Jethro]], [[people/Moses|Moses]]' father-in-law, received [[people/Zipporah|Zipporah]], Moses' wife, after he had sent her away, ^2

and her two sons.  The name of one son was [[people/Gershom|Gershom]],{"Gershom" sounds like the Hebrew for "an alien there."} for [[people/Moses|Moses]] said, "I have lived as a foreigner in a foreign land". ^3

The name of the other was [[people/Eliezer_2|Eliezer]],{Eliezer means "God is my helper."} for he said, "My father's God was my help and delivered me from [[people/Pharaoh_4|Pharaoh]]'s sword." ^4

[[people/Reuel_2|Jethro]], [[people/Moses|Moses]]' father-in-law, came with his sons and his wife to Moses into the wilderness where he was encamped, at the Mountain of [[people/YHVH|God]]. ^5

He said to [[people/Moses|Moses]], I, your father-in-law [[people/Reuel_2|Jethro]], have come to you with your wife, and her two sons with her. ^6

[[people/Moses|Moses]] went out to meet his father-in-law, and bowed and kissed him. They asked each other of their welfare, and they came into the tent. ^7

[[people/Moses|Moses]] told his father-in-law all that Yahweh had done to [[people/Pharaoh_4|Pharaoh]] and to the Egyptians for Israel's sake, all the hardships that had come on them on the way, and how Yahweh delivered them. ^8

[[people/Reuel_2|Jethro]] rejoiced for all the goodness which Yahweh had done to Israel, in that he had delivered them out of the hand of the Egyptians. ^9

[[people/Reuel_2|Jethro]] said, "Blessed be Yahweh, who has delivered you out of the hand of the Egyptians, and out of the hand of [[people/Pharaoh_4|Pharaoh]]; who has delivered the people from under the hand of the Egyptians. ^10

Now I know that Yahweh is greater than all gods because of the thing in which they dealt arrogantly against them." ^11

[[people/Reuel_2|Jethro]], [[people/Moses|Moses]]' father-in-law, took a burnt offering and sacrifices for [[people/YHVH|God]].  [[people/Aaron|Aaron]] came with all of the elders of Israel, to eat bread with Moses' father-in-law before God. ^12

It happened on the next day, that [[people/Moses|Moses]] sat to judge the people, and the people stood around Moses from the morning to the evening. ^13

When [[people/Moses|Moses]]' father-in-law saw all that he did to the people, he said, "What is this thing that you do for the people? Why do you sit alone, and all the people stand around you from morning to evening?" ^14

[[people/Moses|Moses]] said to his father-in-law, "Because the people come to me to inquire of [[people/YHVH|God]]. ^15

When they have a matter, they come to me, and I judge between a man and his neighbor, and I make them know the statutes of [[people/YHVH|God]], and his laws." ^16

[[people/Moses|Moses]]' father-in-law said to him, "The thing that you do is not good. ^17

You will surely wear away, both you, and this people that is with you; for the thing is too heavy for you. You are not able to perform it yourself alone. ^18

Listen now to my voice.  I will give you counsel, and [[people/YHVH|God]] be with you.  You represent the people before God, and bring the causes to God. ^19

You shall teach them the statutes and the laws, and shall show them the way in which they must walk, and the work that they must do. ^20

Moreover you shall provide out of all the people able men, such as fear [[people/YHVH|God]]:  men of truth, hating unjust gain; and place such over them, to be rulers of thousands, rulers of hundreds, rulers of fifties, and rulers of tens. ^21

Let them judge the people at all times.  It shall be that every great matter they shall bring to you, but every small matter they shall judge themselves.  So shall it be easier for you, and they shall share the load with you. ^22

If you will do this thing, and [[people/YHVH|God]] commands you so, then you will be able to endure, and all of these people also will go to their place in peace." ^23

So [[people/Moses|Moses]] listened to the voice of his father-in-law, and did all that he had said. ^24

[[people/Moses|Moses]] chose able men out of all Israel, and made them heads over the people, rulers of thousands, rulers of hundreds, rulers of fifties, and rulers of tens. ^25

They judged the people at all times.  They brought the hard causes to [[people/Moses|Moses]], but every small matter they judged themselves. ^26

[[people/Moses|Moses]] let his father-in-law depart, and he went his way into his own land. ^27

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