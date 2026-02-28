---
type: chapter
book: Luke 
book_id: 42 
chapter: 22
verses: 71
---
# Luke 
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
## Chapter 22
Now the feast of unleavened bread, which is called the Passover, drew near. ^1

The chief priests and the scribes sought how they might put him to death, for they feared the people. ^2

[[people/Satan|Satan]] entered into Judas, who was surnamed Iscariot, who was numbered with the twelve. ^3

He went away, and talked with the chief priests and captains about how he might deliver him to them. ^4

They were glad, and agreed to give him money. ^5

He consented, and sought an opportunity to deliver him to them in the absence of the multitude. ^6

The day of unleavened bread came, on which the Passover must be sacrificed. ^7

He sent [[people/Simon|Peter]] and [[people/John_2|John]], saying, "Go and prepare the Passover for us, that we may eat." ^8

They said to him, "Where do you want us to prepare?" ^9

He said to them, "Behold, when you have entered into the city, a man carrying a pitcher of water will meet you. Follow him into the house which he enters. ^10

Tell the master of the house, 'The [[people/YHVH|Teacher]] says to you, "Where is the guest room, where I may eat the Passover with my disciples?"' ^11

He will show you a large, furnished upper room. Make preparations there." ^12

They went, found things as he had told them, and they prepared the Passover. ^13

When the hour had come, he sat down with the twelve apostles. ^14

He said to them, "I have earnestly desired to eat this Passover with you before I suffer, ^15

for I tell you, I will no longer by any means eat of it until it is fulfilled in the Kingdom of [[people/YHVH|God]]." ^16

He received a cup, and when he had given thanks, he said, "Take this, and share it among yourselves, ^17

for I tell you, I will not drink at all again from the fruit of the vine, until the Kingdom of [[people/YHVH|God]] comes." ^18

He took bread, and when he had given thanks, he broke it, and gave to them, saying, "This is my body which is given for you. Do this in memory of me." ^19

Likewise, he took the cup after supper, saying, "This cup is the new covenant in my blood, which is poured out for you. ^20

But behold, the hand of him who betrays me is with me on the table. ^21

The [[people/YHVH|Son of Man]] indeed goes, as it has been determined, but woe to that man through whom he is betrayed!" ^22

They began to question among themselves, which of them it was who would do this thing. ^23

There arose also a contention among them, which of them was considered to be greatest. ^24

He said to them, "The kings of the nations lord it over them, and those who have authority over them are called 'benefactors.' ^25

But not so with you.  But one who is the greater among you, let him become as the younger, and one who is governing, as one who serves. ^26

For who is greater, one who sits at the table, or one who serves? Isn't it he who sits at the table?  But I am in the midst of you as one who serves. ^27

But you are those who have continued with me in my trials. ^28

I confer on you a kingdom, even as my [[people/YHVH_2|Father]] conferred on me, ^29

that you may eat and drink at my table in my Kingdom. You will sit on thrones, judging the twelve tribes of Israel." ^30

The Lord said, "[[people/Simon|Simon]], Simon, behold, [[people/Satan|Satan]] asked to have you, that he might sift you as wheat, ^31

but I prayed for you, that your faith wouldn't fail. You, when once you have turned again, establish your brothers{The word for "brothers" here may be also correctly translated "brothers and sisters" or "siblings."}." ^32

He said to him, "[[people/YHVH|Lord]], I am ready to go with you both to prison and to death!" ^33

He said, "I tell you, [[people/Simon|Peter]], the rooster will by no means crow today until you deny that you know me three times." ^34

He said to them, "When I sent you out without purse, and wallet, and shoes, did you lack anything?"  They said, "Nothing." ^35

Then he said to them, "But now, whoever has a purse, let him take it, and likewise a wallet.  Whoever has none, let him sell his cloak, and buy a sword. ^36

For I tell you that this which is written must still be fulfilled in me:  'He was counted with the lawless.'{Isaiah 53:12} For that which concerns me has an end." ^37

They said, "[[people/YHVH|Lord]], behold, here are two swords."  He said to them, "That is enough." ^38

He came out, and went, as his custom was, to the Mount of Olives. His disciples also followed him. ^39

When he was at the place, he said to them, "Pray that you don't enter into temptation." ^40

He was withdrawn from them about a stone's throw, and he knelt down and prayed, ^41

saying, "[[people/YHVH_2|Father]], if you are willing, remove this cup from me. Nevertheless, not my will, but yours, be done." ^42

An angel from heaven appeared to him, strengthening him. ^43

Being in agony he prayed more earnestly.  His sweat became like great drops of blood falling down on the ground. ^44

When he rose up from his prayer, he came to the disciples, and found them sleeping because of grief, ^45

and said to them, "Why do you sleep?  Rise and pray that you may not enter into temptation." ^46

While he was still speaking, behold, a multitude, and he who was called [[people/Judas|Judas]], one of the twelve, was leading them. He came near to [[people/YHVH|Jesus]] to kiss him. ^47

But [[people/YHVH|Jesus]] said to him, "[[people/Judas|Judas]], do you betray the [[people/YHVH|Son of Man]] with a kiss?" ^48

When those who were around him saw what was about to happen, they said to him, "[[people/YHVH|Lord]], shall we strike with the sword?" ^49

A certain one of them struck the servant of the high priest, and cut off his right ear. ^50

But [[people/YHVH|Jesus]] answered, "Let me at least do this"--and he touched his ear, and healed him. ^51

[[people/YHVH|Jesus]] said to the chief priests, captains of the temple, and elders, who had come against him, "Have you come out as against a robber, with swords and clubs? ^52

When I was with you in the temple daily, you didn't stretch out your hands against me.  But this is your hour, and the power of darkness." ^53

They seized him, and led him away, and brought him into the high priest's house.  But [[people/Simon|Peter]] followed from a distance. ^54

When they had kindled a fire in the middle of the courtyard, and had sat down together, [[people/Simon|Peter]] sat among them. ^55

A certain servant girl saw him as he sat in the light, and looking intently at him, said, "This man also was with him." ^56

He denied Jesus, saying, "Woman, I don't know him." ^57

After a little while someone else saw him, and said, "You also are one of them!"  But [[people/Simon|Peter]] answered, "Man, I am not!" ^58

After about one hour passed, another confidently affirmed, saying, "Truly this man also was with him, for he is a Galilean!" ^59

But [[people/Simon|Peter]] said, "Man, I don't know what you are talking about!" Immediately, while he was still speaking, a rooster crowed. ^60

The [[people/YHVH|Lord]] turned, and looked at [[people/Simon|Peter]].  Then Peter remembered the Lord's word, how he said to him, "Before the rooster crows you will deny me three times." ^61

He went out, and wept bitterly. ^62

The men who held [[people/YHVH|Jesus]] mocked him and beat him. ^63

Having blindfolded him, they struck him on the face and asked him, "Prophesy!  Who is the one who struck you?" ^64

They spoke many other things against him, insulting him. ^65

As soon as it was day, the assembly of the elders of the people was gathered together, both chief priests and scribes, and they led him away into their council, saying, ^66

"If you are the [[people/YHVH|Christ]], tell us."  But he said to them, "If I tell you, you won't believe, ^67

and if I ask, you will in no way answer me or let me go. ^68

From now on, the [[people/YHVH|Son of Man]] will be seated at the right hand of the power of [[people/YHVH|God]]." ^69

They all said, "Are you then the [[people/YHVH|Son of God]]?"  He said to them, "You say it, because I am." ^70

They said, "Why do we need any more witness?  For we ourselves have heard from his own mouth!" ^71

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