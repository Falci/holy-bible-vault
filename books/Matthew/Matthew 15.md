---
type: chapter
book: Matthew 
book_id: 40 
chapter: 15
verses: 39
---
# Matthew 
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
## Chapter 15
Then Pharisees and scribes came to [[people/YHVH|Jesus]] from Jerusalem, saying, ^1

"Why do your disciples disobey the tradition of the elders? For they don't wash their hands when they eat bread." ^2

He answered them, "Why do you also disobey the commandment of [[people/YHVH|God]] because of your tradition? ^3

For [[people/YHVH|God]] commanded, 'Honor your father and your mother,'{Exodus 20:12; Deuteronomy 5:16} and, 'He who speaks evil of father or mother, let him be put to death.'{Exodus 21:17; Leviticus 20:9} ^4

But you say, 'Whoever may tell his father or his mother, "Whatever help you might otherwise have gotten from me is a gift devoted to God," ^5

he shall not honor his father or mother.'  You have made the commandment of [[people/YHVH|God]] void because of your tradition. ^6

You hypocrites!  Well did [[people/Isaiah|Isaiah]] prophesy of you, saying, ^7

'These people draw near to me with their mouth, and honor me with their lips; but their heart is far from me. ^8

And in vain do they worship me, teaching as doctrine rules made by men.'"{Isaiah 29:13} ^9

He summoned the multitude, and said to them, "Hear, and understand. ^10

That which enters into the mouth doesn't defile the man; but that which proceeds out of the mouth, this defiles the man." ^11

Then the disciples came, and said to him, "Do you know that the Pharisees were offended, when they heard this saying?" ^12

But he answered, "Every plant which my heavenly Father didn't plant will be uprooted. ^13

Leave them alone.  They are blind guides of the blind. If the blind guide the blind, both will fall into a pit." ^14

[[people/Simon|Peter]] answered him, "Explain the parable to us." ^15

So [[people/YHVH|Jesus]] said, "Do you also still not understand? ^16

Don't you understand that whatever goes into the mouth passes into the belly, and then out of the body? ^17

But the things which proceed out of the mouth come out of the heart, and they defile the man. ^18

For out of the heart come forth evil thoughts, murders, adulteries, sexual sins, thefts, false testimony, and blasphemies. ^19

These are the things which defile the man; but to eat with unwashed hands doesn't defile the man." ^20

[[people/YHVH|Jesus]] went out from there, and withdrew into the region of Tyre and Sidon. ^21

Behold, a Canaanite woman came out from those borders, and cried, saying, "Have mercy on me, [[people/YHVH|Lord]], you son of David!  My daughter is severely demonized!" ^22

But he answered her not a word.  His disciples came and begged him, saying, "Send her away; for she cries after us." ^23

But he answered, "I wasn't sent to anyone but the lost sheep of the house of [[people/Jacob|Israel]]." ^24

But she came and worshiped him, saying, "[[people/YHVH|Lord]], help me." ^25

But he answered, "It is not appropriate to take the children's bread and throw it to the dogs." ^26

But she said, "Yes, [[people/YHVH|Lord]], but even the dogs eat the crumbs which fall from their masters' table." ^27

Then [[people/YHVH|Jesus]] answered her, "Woman, great is your faith! Be it done to you even as you desire."  And her daughter was healed from that hour. ^28

[[people/YHVH|Jesus]] departed there, and came near to the sea of Galilee; and he went up into the mountain, and sat there. ^29

Great multitudes came to him, having with them the lame, blind, mute, maimed, and many others, and they put them down at his feet. He healed them, ^30

so that the multitude wondered when they saw the mute speaking, injured whole, lame walking, and blind seeing--and they glorified the [[people/YHVH|God of Israel]]. ^31

[[people/YHVH|Jesus]] summoned his disciples and said, "I have compassion on the multitude, because they continue with me now three days and have nothing to eat.  I don't want to send them away fasting, or they might faint on the way." ^32

The disciples said to him, "Where should we get so many loaves in a deserted place as to satisfy so great a multitude?" ^33

[[people/YHVH|Jesus]] said to them, "How many loaves do you have?" They said, "Seven, and a few small fish." ^34

He commanded the multitude to sit down on the ground; ^35

and he took the seven loaves and the fish.  He gave thanks and broke them, and gave to the disciples, and the disciples to the multitudes. ^36

They all ate, and were filled.  They took up seven baskets full of the broken pieces that were left over. ^37

Those who ate were four thousand men, besides women and children. ^38

Then he sent away the multitudes, got into the boat, and came into the borders of Magdala. ^39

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