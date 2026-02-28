---
type: chapter
book: Jeremiah 
book_id: 24 
chapter: 22
verses: 30
---
# Jeremiah 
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
Thus said Yahweh:  Go down to the house of the king of Judah, and speak there this word, ^1

Say, Hear the word of Yahweh, king of Judah, who sits on the throne of [[people/David|David]], you, and your servants, and your people who enter in by these gates. ^2

Thus says Yahweh:  Execute you justice and righteousness, and deliver him who is robbed out of the hand of the oppressor: and do no wrong, do no violence, to the foreigner, the fatherless, nor the widow; neither shed innocent blood in this place. ^3

For if you do this thing indeed, then shall there enter in by the gates of this house kings sitting on the throne of [[people/David|David]], riding in chariots and on horses, he, and his servants, and his people. ^4

But if you will not hear these words, I swear by myself, says Yahweh, that this house shall become a desolation. ^5

For thus says Yahweh concerning the house of the king of Judah:  You are Gilead to me, [and] the head of Lebanon; [yet] surely I will make you a wilderness, [and] cities which are not inhabited. ^6

I will prepare destroyers against you, everyone with his weapons; and they shall cut down your choice cedars, and cast them into the fire. ^7

Many nations shall pass by this city, and they shall say every man to his neighbor, Why has Yahweh done thus to this great city? ^8

Then they shall answer, Because they forsook the covenant of Yahweh their God, and worshiped other gods, and served them. ^9

Don't you weep for the dead, neither bemoan him; but weep sore for him who goes away; for he shall return no more, nor see his native country. ^10

For thus says Yahweh touching [[people/Jehoahaz_2|Shallum]] the son of [[people/Josiah|Josiah]], king of Judah, who reigned instead of Josiah his father, [and] who went forth out of this place:  He shall not return there any more. ^11

But in the place where they have led him captive, there shall he die, and he shall see this land no more. ^12

Woe to him who builds his house by unrighteousness, and his chambers by injustice; who uses his neighbor's service without wages, and doesn't give him his hire; ^13

who says, I will build me a wide house and spacious chambers, and cuts him out windows; and it is ceiling with cedar, and painted with vermilion. ^14

Shall you reign, because you strive to excel in cedar? Didn't your father eat and drink, and do justice and righteousness? then it was well with him. ^15

He judged the cause of the poor and needy; then it was well. Wasn't this to know me? says Yahweh. ^16

But your eyes and your heart are not but for your covetousness, and for shedding innocent blood, and for oppression, and for violence, to do it. ^17

Therefore thus says Yahweh concerning [[people/Eliakim_2|Jehoiakim]] the son of [[people/Josiah|Josiah]], king of Judah:  they shall not lament for him, [saying], Ah my brother! or, Ah sister!  They shall not lament for him, [saying] Ah lord! or, Ah his glory! ^18

He shall be buried with the burial of a donkey, drawn and cast forth beyond the gates of Jerusalem. ^19

Go up to Lebanon, and cry; and lift up your voice in Bashan, and cry from Abarim; for all your lovers are destroyed. ^20

I spoke to you in your prosperity; but you said, I will not hear. This has been your manner from your youth, that you didn't obey my voice. ^21

The wind shall feed all your shepherds, and your lovers shall go into captivity:  surely then shall you be ashamed and confounded for all your wickedness. ^22

Inhabitant of Lebanon, who makes your nest in the cedars, how greatly to be pitied shall you be when pangs come on you, the pain as of a woman in travail! ^23

As I live, says Yahweh, though [[people/Jehoiachin|Coniah]] the son of [[people/Eliakim_2|Jehoiakim]] king of Judah were the signet on my right hand, yet would I pluck you there; ^24

and I will give you into the hand of those who seek your life, and into the hand of them of whom you are afraid, even into the hand of [[people/Nebuchadnezzar|Nebuchadnezzar]] king of Babylon, and into the hand of the Chaldeans. ^25

I will cast you out, and your mother who bore you, into another country, where you were not born; and there shall you die. ^26

But to the land whereunto their soul longs to return, there shall they not return. ^27

Is this man [[people/Jehoiachin|Coniah]] a despised broken vessel? is he a vessel in which none delights? why are they cast out, he and his seed, and are cast into the land which they don't know? ^28

O earth, earth, earth, hear the word of Yahweh. ^29

Thus says Yahweh, Write you this man childless, a man who shall not prosper in his days; for no more shall a man of his seed prosper, sitting on the throne of [[people/David|David]], and ruling in Judah. ^30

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