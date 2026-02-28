---
type: chapter
book: Matthew 
book_id: 40 
chapter: 9
verses: 38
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
## Chapter 9
He entered into a boat, and crossed over, and came into his own city. ^1

Behold, they brought to him a man who was paralyzed, lying on a bed. [[people/YHVH|Jesus]], seeing their faith, said to the paralytic, "Son, cheer up! Your sins are forgiven you." ^2

Behold, some of the scribes said to themselves, "This man blasphemes." ^3

[[people/YHVH|Jesus]], knowing their thoughts, said, "Why do you think evil in your hearts? ^4

For which is easier, to say, 'Your sins are forgiven;' or to say, 'Get up, and walk?' ^5

But that you may know that the [[people/YHVH|Son of Man]] has authority on earth to forgive sins..." (then he said to the paralytic), "Get up, and take up your mat, and go up to your house." ^6

He arose and departed to his house. ^7

But when the multitudes saw it, they marveled and glorified [[people/YHVH|God]], who had given such authority to men. ^8

As [[people/YHVH|Jesus]] passed by from there, he saw a man called [[people/Matthew|Matthew]] sitting at the tax collection office.  He said to him, "Follow me." He got up and followed him. ^9

It happened as he sat in the house, behold, many tax collectors and sinners came and sat down with [[people/YHVH|Jesus]] and his disciples. ^10

When the Pharisees saw it, they said to his disciples, "Why does your teacher eat with tax collectors and sinners?" ^11

When [[people/YHVH|Jesus]] heard it, he said to them, "Those who are healthy have no need for a physician, but those who are sick do. ^12

But you go and learn what this means:  'I desire mercy, and not sacrifice,'{Hosea 6:6} for I came not to call the righteous, but sinners to repentance.{NU omits "to repentance".}" ^13

Then [[people/John|John]]'s disciples came to him, saying, "Why do we and the Pharisees fast often, but your disciples don't fast?" ^14

Jesus said to them, "Can the friends of the bridegroom mourn, as long as the bridegroom is with them?  But the days will come when the bridegroom will be taken away from them, and then they will fast. ^15

No one puts a piece of unshrunk cloth on an old garment; for the patch would tear away from the garment, and a worse hole is made. ^16

Neither do people put new wine into old wineskins, or else the skins would burst, and the wine be spilled, and the skins ruined.  No, they put new wine into fresh wineskins, and both are preserved." ^17

While he told these things to them, behold, a ruler came and worshiped him, saying, "My daughter has just died, but come and lay your hand on her, and she will live." ^18

[[people/YHVH|Jesus]] got up and followed him, as did his disciples. ^19

Behold, a woman who had an issue of blood for twelve years came behind him, and touched the fringe{or, tassel} of his garment; ^20

for she said within herself, "If I just touch his garment, I will be made well." ^21

But [[people/YHVH|Jesus]], turning around and seeing her, said, "[[people/Daughter|Daughter]], cheer up! Your faith has made you well."  And the woman was made well from that hour. ^22

When [[people/YHVH|Jesus]] came into the ruler's house, and saw the flute players, and the crowd in noisy disorder, ^23

he said to them, "Make room, because the girl isn't dead, but sleeping."  They were ridiculing him. ^24

But when the crowd was put out, he entered in, took her by the hand, and the girl arose. ^25

The report of this went out into all that land. ^26

As [[people/YHVH|Jesus]] passed by from there, two blind men followed him, calling out and saying, "Have mercy on us, son of David!" ^27

When he had come into the house, the blind men came to him. [[people/YHVH|Jesus]] said to them, "Do you believe that I am able to do this?" They told him, "Yes, [[people/YHVH|Lord]]." ^28

Then he touched their eyes, saying, "According to your faith be it done to you." ^29

Their eyes were opened.  [[people/YHVH|Jesus]] strictly charged them, saying, "See that no one knows about this." ^30

But they went out and spread abroad his fame in all that land. ^31

As they went out, behold, a mute man who was demon possessed was brought to him. ^32

When the demon was cast out, the mute man spoke. The multitudes marveled, saying, "Nothing like this has ever been seen in Israel!" ^33

But the Pharisees said, "By the prince of the demons, he casts out demons." ^34

[[people/YHVH|Jesus]] went about all the cities and the villages, teaching in their synagogues, and preaching the Good News of the Kingdom, and healing every disease and every sickness among the people. ^35

But when he saw the multitudes, he was moved with compassion for them, because they were harassed{TR reads "weary" instead of "harassed"} and scattered, like sheep without a shepherd. ^36

Then he said to his disciples, "The harvest indeed is plentiful, but the laborers are few. ^37

Pray therefore that the Lord of the harvest will send out laborers into his harvest." ^38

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