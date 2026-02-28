---
type: chapter
book: 1 Samuel 
book_id: 9 
chapter: 17
verses: 58
---
# 1 Samuel 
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
## Chapter 17
Now the Philistines gathered together their armies to battle; and they were gathered together at Socoh, which belongs to Judah, and encamped between Socoh and Azekah, in Ephesdammim. ^1

[[people/Saul|Saul]] and the men of Israel were gathered together, and encamped in the valley of Elah, and set the battle in array against the Philistines. ^2

The Philistines stood on the mountain on the one side, and Israel stood on the mountain on the other side: and there was a valley between them. ^3

There went out a champion out of the camp of the Philistines, named [[people/Goliath|Goliath]], of Gath, whose height was six cubits and a span. ^4

He had a helmet of brass on his head, and he was clad with a coat of mail; and the weight of the coat was five thousand shekels of brass. ^5

He had brass shin armor on his legs, and a javelin of brass between his shoulders. ^6

The staff of his spear was like a weaver's beam; and his spear's head [weighed] six hundred shekels of iron: and his shield bearer went before him. ^7

He stood and cried to the armies of Israel, and said to them, Why are you come out to set your battle in array? am I not a Philistine, and you servants to [[people/Saul|Saul]]? choose you a man for you, and let him come down to me. ^8

If he be able to fight with me, and kill me, then will we be your servants; but if I prevail against him, and kill him, then shall you be our servants, and serve us. ^9

[[people/Goliath|The Philistine]] said, I defy the armies of Israel this day; give me a man, that we may fight together. ^10

When [[people/Saul|Saul]] and all Israel heard those words of the Philistine, they were dismayed, and greatly afraid. ^11

Now [[people/David|David]] was the son of that Ephrathite of Bethlehem Judah, whose name was [[people/Jesse|Jesse]]; and he had eight sons:  and the man was an old man in the days of [[people/Saul|Saul]], stricken [in years] among men. ^12

The three eldest sons of [[people/Jesse|Jesse]] had gone after [[people/Saul|Saul]] to the battle: and the names of his three sons who went to the battle were [[people/Eliab_3|Eliab]] the firstborn, and next to him [[people/Abinadab_2|Abinadab]], and the third [[people/Shammah_2|Shammah]]. ^13

[[people/David|David]] was the youngest; and the three eldest followed [[people/Saul|Saul]]. ^14

Now [[people/David|David]] went back and forth from [[people/Saul|Saul]] to feed his father's sheep at Bethlehem. ^15

[[people/Goliath|The Philistine]] drew near morning and evening, and presented himself forty days. ^16

[[people/Jesse|Jesse]] said to [[people/David|David]] his son, Take now for your brothers an ephah of this parched grain, and these ten loaves, and carry [them] quickly to the camp to your brothers; ^17

and bring these ten cheeses to the captain of their thousand, and look how your brothers fare, and take their pledge. ^18

Now [[people/Saul|Saul]], and they, and all the men of Israel, were in the valley of Elah, fighting with the Philistines. ^19

[[people/David|David]] rose up early in the morning, and left the sheep with a keeper, and took, and went, as [[people/Jesse|Jesse]] had commanded him; and he came to the place of the wagons, as the army which was going forth to the fight shouted for the battle. ^20

Israel and the Philistines put the battle in array, army against army. ^21

[[people/David|David]] left his baggage in the hand of the keeper of the baggage, and ran to the army, and came and greeted his brothers. ^22

As he talked with them, behold, there came up the champion, the Philistine of Gath, [[people/Goliath|Goliath]] by name, out of the ranks of the Philistines, and spoke according to the same words: and [[people/David|David]] heard them. ^23

All the men of Israel, when they saw the man, fled from him, and were sore afraid. ^24

The men of Israel said, Have you seen this man who is come up? surely to defy Israel is he come up:  and it shall be, that the man who kills him, the king will enrich him with great riches, and will give him his daughter, and make his father's house free in Israel. ^25

[[people/David|David]] spoke to the men who stood by him, saying, What shall be done to the man who kills this Philistine, and takes away the reproach from Israel? for who is this uncircumcised Philistine, that he should defy the armies of the living God? ^26

The people answered him after this manner, saying, So shall it be done to the man who kills him. ^27

[[people/Eliab_3|Eliab]] his eldest brother heard when he spoke to the men; and Eliab's anger was kindled against [[people/David|David]], and he said, Why are you come down? and with whom have you left those few sheep in the wilderness? I know your pride, and the naughtiness of your heart; for you have come down that you might see the battle. ^28

[[people/David|David]] said, What have I now done?  Is there not a cause? ^29

He turned away from him toward another, and spoke after the same manner:  and the people answered him again after the former manner. ^30

When the words were heard which [[people/David|David]] spoke, they rehearsed them before [[people/Saul|Saul]]; and he sent for him. ^31

[[people/David|David]] said to [[people/Saul|Saul]], Let no man's heart fail because of him; your servant will go and fight with this Philistine. ^32

[[people/Saul|Saul]] said to [[people/David|David]], You are not able to go against this Philistine to fight with him; for you are but a youth, and he a man of war from his youth. ^33

[[people/David|David]] said to [[people/Saul|Saul]], Your servant was keeping his father's sheep; and when there came a lion, or a bear, and took a lamb out of the flock, ^34

I went out after him, and struck him, and delivered it out of his mouth; and when he arose against me, I caught him by his beard, and struck him, and killed him. ^35

Your servant struck both the lion and the bear: and this uncircumcised Philistine shall be as one of them, seeing he has defied the armies of the living God. ^36

[[people/David|David]] said, Yahweh who delivered me out of the paw of the lion, and out of the paw of the bear, he will deliver me out of the hand of this Philistine.  [[people/Saul|Saul]] said to David, Go, and Yahweh shall be with you. ^37

[[people/Saul|Saul]] clad [[people/David|David]] with his clothing, and he put a helmet of brass on his head, and he clad him with a coat of mail. ^38

[[people/David|David]] girded his sword on his clothing, and he tried to go; for he had not proved it.  David said to [[people/Saul|Saul]], I can't go with these; for I have not proved them.  David put them off him. ^39

He took his staff in his hand, and chose him five smooth stones out of the brook, and put them in the shepherd's bag which he had, even in his wallet; and his sling was in his hand: and he drew near to the Philistine. ^40

[[people/Goliath|The Philistine]] came on and drew near to [[people/David|David]]; and the man who bore the shield went before him. ^41

When the Philistine looked about, and saw [[people/David|David]], he disdained him; for he was but a youth, and ruddy, and withal of a fair face. ^42

[[people/Goliath|The Philistine]] said to [[people/David|David]], Am I a dog, that you come to me with sticks?  The Philistine cursed David by his gods. ^43

[[people/Goliath|The Philistine]] said to [[people/David|David]], Come to me, and I will give your flesh to the birds of the sky, and to the animals of the field. ^44

Then said [[people/David|David]] to the Philistine, You come to me with a sword, and with a spear, and with a javelin:  but I come to you in the name of Yahweh of Armies, the [[people/YHVH|God]] of the armies of Israel, whom you have defied. ^45

This day will Yahweh deliver you into my hand; and I will strike you, and take your head from off you; and I will give the dead bodies of the army of the Philistines this day to the birds of the sky, and to the wild animals of the earth; that all the earth may know that there is a [[people/YHVH|God]] in Israel, ^46

and that all this assembly may know that Yahweh doesn't save with sword and spear:  for the battle is Yahweh's, and he will give you into our hand. ^47

It happened, when the Philistine arose, and came and drew near to meet [[people/David|David]], that David hurried, and ran toward the army to meet the Philistine. ^48

[[people/David|David]] put his hand in his bag, and took there a stone, and slang it, and struck the Philistine in his forehead; and the stone sank into his forehead, and he fell on his face to the earth. ^49

So [[people/David|David]] prevailed over the Philistine with a sling and with a stone, and struck the Philistine, and killed him; but there was no sword in the hand of David. ^50

Then [[people/David|David]] ran, and stood over the Philistine, and took his sword, and drew it out of the sheath of it, and killed him, and cut off his head therewith.  When the Philistines saw that their champion was dead, they fled. ^51

The men of Israel and of Judah arose, and shouted, and pursued the Philistines, until you come to Gai, and to the gates of Ekron. The wounded of the Philistines fell down by the way to Shaaraim, even to Gath, and to Ekron. ^52

The children of [[people/Jacob|Israel]] returned from chasing after the Philistines, and they plundered their camp. ^53

[[people/David|David]] took the head of the Philistine, and brought it to Jerusalem; but he put his armor in his tent. ^54

When [[people/Saul|Saul]] saw [[people/David|David]] go forth against the Philistine, he said to [[people/Abner|Abner]], the captain of the army, Abner, whose son is this youth? Abner said, As your soul lives, O king, I can't tell. ^55

The king said, "Inquire whose son the young man is!" ^56

As [[people/David|David]] returned from the slaughter of the Philistine, [[people/Abner|Abner]] took him, and brought him before [[people/Saul|Saul]] with the head of the Philistine in his hand. ^57

[[people/Saul|Saul]] said to him, Whose son are you, you young man? [[people/David|David]] answered, I am the son of your servant [[people/Jesse|Jesse]] the Bethlehemite. ^58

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