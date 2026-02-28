---
type: person
person_id: Caleb_1
---
# Caleb 

## Tribe
Judah


## Relationships
 - [[books/Numbers/Numbers 13#^6|Numbers 13:6]]: son of [[Jephunneh|Jephunneh]] 
 - [[books/Numbers/Numbers 14#^24|Numbers 14:24]]: servant of [[YHVH|YHVH]] 
 - [[books/Joshua/Joshua 15#^16|Joshua 15:16]]: father of [[Achsah|Achsah]] 
 - [[books/Joshua/Joshua 15#^17|Joshua 15:17]]: brother of [[Kenaz_2|Kenaz]] 
 - [[books/1 Samuel/1 Samuel 25#^3|1 Samuel 25:3]]: ancestor of [[Nabal|Nabal]] 
 - [[books/1 Chronicles/1 Chronicles 4#^15|1 Chronicles 4:15]]: father of [[Iru|Iru]] 
 - [[books/1 Chronicles/1 Chronicles 4#^15|1 Chronicles 4:15]]: father of [[Elah_4|Elah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^15|1 Chronicles 4:15]]: father of [[Naam|Naam]] 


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