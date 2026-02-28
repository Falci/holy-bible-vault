---
type: person
person_id: Moses_1
---
# Moses 

## Tribe
Levi


## Relationships
 - [[books/Exodus/Exodus 2#^21|Exodus 2:21]]: husband of [[Zipporah|Zipporah]] 
 - [[books/Exodus/Exodus 2#^22|Exodus 2:22]]: father of [[Gershom|Gershom]] 
 - [[books/Exodus/Exodus 4#^14|Exodus 4:14]]: brother of [[Aaron|Aaron]] 
 - [[books/Exodus/Exodus 6#^20|Exodus 6:20]]: son of [[Amram|Amram]] 
 - [[books/Exodus/Exodus 6#^20|Exodus 6:20]]: son of [[Jochebed|Jochebed]] 
 - [[books/Exodus/Exodus 15#^20|Exodus 15:20]]: brother of [[Miriam|Miriam]] 
 - [[books/Exodus/Exodus 18#^4|Exodus 18:4]]: father of [[Eliezer_2|Eliezer]] 
 - [[books/Numbers/Numbers 10#^29|Numbers 10:29]]: brother-in-law of [[Hobab|Hobab]] 
 - [[books/Numbers/Numbers 12#^7|Numbers 12:7]]: servant of [[YHVH|YHVH]] 


```dataviewjs
const currentPath = dv.current().file.path;
const chapters = dv.pages().where(p => p.type === "chapter");
let results = [];

for (let p of chapters) {
    // Load the actual text content of the chapter file
    const content = await dv.io.load(p.file.path);
    const lines = content.split('\n');

    // Find the line that links to the current file
    const matchingLine = lines.find(line => line.includes(`[[${currentPath.replace('.md', '')}`) || line.includes(`${p.file.outlinks.find(ol => ol.path === currentPath)?.display}]]`));

    if (matchingLine) {
        // Extract the anchor (the block ID after the ^)
        const anchorMatch = matchingLine.match(/\^(\d+)/);
        const anchor = anchorMatch ? anchorMatch[1] : "";
        
        // Construct display: "Exodus 2:5"
        const display = `${p.book} ${p.chapter}${anchor ? ":" + anchor : ""}`;
        
        // Link to the block: [[Exodus 2#^5|Exodus 2:5]]
        results.push(dv.fileLink(`${p.file.name}#^${anchor}`, false, display));
    }
}

dv.header(2, 'Mention in verses:')
if (results.length > 0) {
    dv.list(results);
} else {
	dv.paragraph('No verses found')
}
```