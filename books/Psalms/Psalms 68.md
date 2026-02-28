---
type: chapter
book: Psalms 
book_id: 19 
chapter: 68
verses: 35
---
# Psalms 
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
## Chapter 68
<<For the Chief Musician.  A Psalm by David. A song.>> Let [[people/YHVH|God]] arise!  Let his enemies be scattered! Let them who hate him also flee before him. ^1

As smoke is driven away, so drive them away.  As wax melts before the fire, so let the wicked perish at the presence of [[people/YHVH|God]]. ^2

But let the righteous be glad.  Let them rejoice before [[people/YHVH|God]]. Yes, let them rejoice with gladness. ^3

Sing to [[people/YHVH|God]]!  Sing praises to his name!  Extol him who rides on the clouds:  to Yah, his name!  Rejoice before him! ^4

A father of the fatherless, and a defender of the widows, is [[people/YHVH|God]] in his holy habitation. ^5

[[people/YHVH|God]] sets the lonely in families.  He brings out the prisoners with singing, but the rebellious dwell in a sun-scorched land. ^6

[[people/YHVH|God]], when you went forth before your people, when you marched through the wilderness... Selah. ^7

The earth trembled.  The sky also poured down rain at the presence of the [[people/YHVH|God]] of Sinai--at the presence of God, the [[people/YHVH|God of Israel]]. ^8

You, [[people/YHVH|God]], sent a plentiful rain.  You confirmed your inheritance, when it was weary. ^9

Your congregation lived therein.  You, [[people/YHVH|God]], prepared your goodness for the poor. ^10

The [[people/YHVH|Lord]] announced the word.  The ones who proclaim it are a great company. ^11

"Kings of armies flee!  They flee!"  She who waits at home divides the spoil, ^12

while you sleep among the campfires, the wings of a dove sheathed with silver, her feathers with shining gold. ^13

When the [[people/YHVH|Almighty]] scattered kings in her, it snowed on Zalmon. ^14

The mountains of Bashan are majestic mountains. The mountains of Bashan are rugged. ^15

Why do you look in envy, you rugged mountains, at the mountain where [[people/YHVH|God]] chooses to reign?  Yes, Yahweh will dwell there forever. ^16

The chariots of [[people/YHVH|God]] are tens of thousands and thousands of thousands. The [[people/YHVH|Lord]] is among them, from Sinai, into the sanctuary. ^17

You have ascended on high.  You have led away captives. You have received gifts among men, yes, among the rebellious also, that Yah [[people/YHVH|God]] might dwell there. ^18

Blessed be the [[people/YHVH|Lord]], who daily bears our burdens, even the [[people/YHVH|God]] who is our salvation.  Selah. ^19

[[people/YHVH|God]] is to us a God of deliverance.  To Yahweh, the [[people/YHVH|Lord]], belongs escape from death. ^20

But [[people/YHVH|God]] will strike through the head of his enemies, the hairy scalp of such a one as still continues in his guiltiness. ^21

The [[people/YHVH|Lord]] said, "I will bring you again from Bashan, I will bring you again from the depths of the sea; ^22

That you may crush them, dipping your foot in blood, that the tongues of your dogs may have their portion from your enemies." ^23

They have seen your processions, [[people/YHVH|God]], even the processions of my God, my [[people/YHVH|King]], into the sanctuary. ^24

The singers went before, the minstrels followed after, in the midst of the ladies playing with tambourines, ^25

"Bless [[people/YHVH|God]] in the congregations, even the Lord in the assembly of Israel!" ^26

There is little Benjamin, their ruler, the princes of Judah, their council, the princes of Zebulun, and the princes of Naphtali. ^27

Your [[people/YHVH|God]] has commanded your strength.  Strengthen, God, that which you have done for us. ^28

Because of your temple at Jerusalem, kings shall bring presents to you. ^29

Rebuke the wild animal of the reeds, the multitude of the bulls, with the calves of the peoples.  Being humbled, may it bring bars of silver.  Scatter the nations that delight in war. ^30

Princes shall come out of Egypt.  Ethiopia shall hurry to stretch out her hands to [[people/YHVH|God]]. ^31

Sing to [[people/YHVH|God]], you kingdoms of the earth!  Sing praises to the [[people/YHVH|Lord]]!  Selah. ^32

To him who rides on the heaven of heavens, which are of old; behold, he utters his voice, a mighty voice. ^33

Ascribe strength to [[people/YHVH|God]]!  His excellency is over Israel, his strength is in the skies. ^34

You are awesome, [[people/YHVH|God]], in your sanctuaries. The [[people/YHVH|God of Israel]] gives strength and power to his people. Praise be to God! ^35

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