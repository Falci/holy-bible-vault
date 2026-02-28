---
type: chapter
book: Genesis 
book_id: 1 
chapter: 31
verses: 55
---
# Genesis 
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
## Chapter 31
He heard the words of [[people/Laban|Laban]]'s sons, saying, "[[people/Jacob|Jacob]] has taken away all that was our father's. From that which was our father's, has he gotten all this wealth." ^1

[[people/Jacob|Jacob]] saw the expression on [[people/Laban|Laban]]'s face, and, behold, it was not toward him as before. ^2

Yahweh said to [[people/Jacob|Jacob]], "Return to the land of your fathers, and to your relatives, and I will be with you." ^3

[[people/Jacob|Jacob]] sent and called [[people/Rachel|Rachel]] and [[people/Leah|Leah]] to the field to his flock, ^4

and said to them, "I see the expression on your father's face, that it is not toward me as before; but the [[people/YHVH|God]] of my father has been with me. ^5

You know that I have served your father with all of my strength. ^6

Your father has deceived me, and changed my wages ten times, but [[people/YHVH|God]] didn't allow him to hurt me. ^7

If he said this, 'The speckled will be your wages,' then all the flock bore speckled.  If he said this, 'The streaked will be your wages,' then all the flock bore streaked. ^8

Thus [[people/YHVH|God]] has taken away your father's livestock, and given them to me. ^9

It happened during mating season that I lifted up my eyes, and saw in a dream, and behold, the male goats which leaped on the flock were streaked, speckled, and grizzled. ^10

The angel of God said to me in the dream, '[[people/Jacob|Jacob]],' and I said, 'Here I am.' ^11

He said, 'Now lift up your eyes, and behold, all the male goats which leap on the flock are streaked, speckled, and grizzled, for I have seen all that [[people/Laban|Laban]] does to you. ^12

I am the [[people/YHVH|God of Bethel]], where you anointed a pillar, where you vowed a vow to me.  Now arise, get out from this land, and return to the land of your birth.'" ^13

[[people/Rachel|Rachel]] and [[people/Leah|Leah]] answered him, "Is there yet any portion or inheritance for us in our father's house? ^14

Aren't we accounted by him as foreigners?  For he has sold us, and has also quite devoured our money. ^15

For all the riches which [[people/YHVH|God]] has taken away from our father, that is ours and our children's. Now then, whatever God has said to you, do." ^16

Then [[people/Jacob|Jacob]] rose up, and set his sons and his wives on the camels, ^17

and he took away all his livestock, and all his possessions which he had gathered, including the livestock which he had gained in Paddan Aram, to go to [[people/Isaac|Isaac]] his father, to the land of [[people/Canaan|Canaan]]. ^18

Now [[people/Laban|Laban]] had gone to shear his sheep:  and [[people/Rachel|Rachel]] stole the teraphim{teraphim were household idols that may have been associated with inheritance rights to the household property.} that were her father's. ^19

[[people/Jacob|Jacob]] deceived [[people/Laban|Laban]] the Syrian, in that he didn't tell him that he was running away. ^20

So he fled with all that he had.  He rose up, passed over the River, and set his face toward the mountain of Gilead. ^21

[[people/Laban|Laban]] was told on the third day that [[people/Jacob|Jacob]] had fled. ^22

He took his relatives with him, and pursued after him seven days' journey.  He overtook him in the mountain of Gilead. ^23

[[people/YHVH|God]] came to [[people/Laban|Laban]], the Syrian, in a dream of the night, and said to him, "Take heed to yourself that you don't speak to [[people/Jacob|Jacob]] either good or bad." ^24

[[people/Laban|Laban]] caught up with [[people/Jacob|Jacob]].  Now Jacob had pitched his tent in the mountain, and Laban with his relatives encamped in the mountain of Gilead. ^25

[[people/Laban|Laban]] said to [[people/Jacob|Jacob]], "What have you done, that you have deceived me, and carried away my daughters like captives of the sword? ^26

Why did you flee secretly, and deceive me, and didn't tell me, that I might have sent you away with mirth and with songs, with tambourine and with harp; ^27

and didn't allow me to kiss my sons and my daughters? Now have you done foolishly. ^28

It is in the power of my hand to hurt you, but the [[people/YHVH|God]] of your father spoke to me last night, saying, 'Take heed to yourself that you don't speak to [[people/Jacob|Jacob]] either good or bad.' ^29

Now, you want to be gone, because you greatly longed for your father's house, but why have you stolen my gods?" ^30

[[people/Jacob|Jacob]] answered [[people/Laban|Laban]], "Because I was afraid, for I said, 'Lest you should take your daughters from me by force.' ^31

Anyone you find your gods with shall not live. Before our relatives, discern what is yours with me, and take it." For [[people/Jacob|Jacob]] didn't know that [[people/Rachel|Rachel]] had stolen them. ^32

[[people/Laban|Laban]] went into [[people/Jacob|Jacob]]'s tent, into [[people/Leah|Leah]]'s tent, and into the tent of the two female servants; but he didn't find them. He went out of Leah's tent, and entered into [[people/Rachel|Rachel]]'s tent. ^33

Now [[people/Rachel|Rachel]] had taken the teraphim, put them in the camel's saddle, and sat on them.  [[people/Laban|Laban]] felt about all the tent, but didn't find them. ^34

She said to her father, "Don't let my lord be angry that I can't rise up before you; for the manner of women is on me." He searched, but didn't find the teraphim. ^35

[[people/Jacob|Jacob]] was angry, and argued with [[people/Laban|Laban]].  Jacob answered Laban, "What is my trespass?  What is my sin, that you have hotly pursued after me? ^36

Now that you have felt around in all my stuff, what have you found of all your household stuff?  Set it here before my relatives and your relatives, that they may judge between us two. ^37

These twenty years I have been with you.  Your ewes and your female goats have not cast their young, and I haven't eaten the rams of your flocks. ^38

That which was torn of animals, I didn't bring to you. I bore the loss of it.  Of my hand you required it, whether stolen by day or stolen by night. ^39

This was my situation:  in the day the drought consumed me, and the frost by night; and my sleep fled from my eyes. ^40

These twenty years I have been in your house.  I served you fourteen years for your two daughters, and six years for your flock, and you have changed my wages ten times. ^41

Unless the [[people/YHVH|God]] of my father, the God of [[people/Abram|Abraham]], and the fear of [[people/Isaac|Isaac]], had been with me, surely now you would have sent me away empty.  God has seen my affliction and the labor of my hands, and rebuked you last night." ^42

[[people/Laban|Laban]] answered [[people/Jacob|Jacob]], "The daughters are my daughters, the children are my children, the flocks are my flocks, and all that you see is mine:  and what can I do this day to these my daughters, or to their children whom they have borne? ^43

Now come, let us make a covenant, you and I; and let it be for a witness between me and you." ^44

[[people/Jacob|Jacob]] took a stone, and set it up for a pillar. ^45

[[people/Jacob|Jacob]] said to his relatives, "Gather stones."  They took stones, and made a heap.  They ate there by the heap. ^46

[[people/Laban|Laban]] called it Jegar Sahadutha,{"Jegar Sahadutha" means "Witness Heap" in Aramaic.} but [[people/Jacob|Jacob]] called it Galeed.{"Galeed" means "Witness Heap" in Hebrew.} ^47

[[people/Laban|Laban]] said, "This heap is witness between me and you this day." Therefore it was named Galeed ^48

and Mizpah, for he said, "Yahweh watch between me and you, when we are absent one from another. ^49

If you afflict my daughters, or if you take wives besides my daughters, no man is with us; behold, [[people/YHVH|God]] is witness between me and you." ^50

[[people/Laban|Laban]] said to [[people/Jacob|Jacob]], "See this heap, and see the pillar, which I have set between me and you. ^51

May this heap be a witness, and the pillar be a witness, that I will not pass over this heap to you, and that you will not pass over this heap and this pillar to me, for harm. ^52

The [[people/YHVH|God]] of [[people/Abram|Abraham]], and the God of [[people/Nahor|Nahor]], the God of their father, judge between us."  Then [[people/Jacob|Jacob]] swore by the fear of his father, [[people/Isaac|Isaac]]. ^53

[[people/Jacob|Jacob]] offered a sacrifice in the mountain, and called his relatives to eat bread.  They ate bread, and stayed all night in the mountain. ^54

Early in the morning, [[people/Laban|Laban]] rose up, and kissed his sons and his daughters, and blessed them.  Laban departed and returned to his place. ^55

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