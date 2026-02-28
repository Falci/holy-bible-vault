---
type: person
person_id: Obed-edom_2
---
# Obed-edom 

## Tribe
Levi


## Relationships
 - [[books/1 Chronicles/1 Chronicles 15#^18|1 Chronicles 15:18]]: descendant of [[Levi|Levi]] 
 - [[books/1 Chronicles/1 Chronicles 26#^4|1 Chronicles 26:4]]: father of [[Shemaiah_9|Shemaiah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^4|1 Chronicles 26:4]]: father of [[Jehozabad_2|Jehozabad]] 
 - [[books/1 Chronicles/1 Chronicles 26#^4|1 Chronicles 26:4]]: father of [[Joah_3|Joah]] 
 - [[books/1 Chronicles/1 Chronicles 26#^4|1 Chronicles 26:4]]: father of [[Sacar|Sacar]] 
 - [[books/1 Chronicles/1 Chronicles 26#^4|1 Chronicles 26:4]]: father of [[Nethanel_5|Nethanel]] 
 - [[books/1 Chronicles/1 Chronicles 26#^5|1 Chronicles 26:5]]: father of [[Ammiel_3|Ammiel]] 
 - [[books/1 Chronicles/1 Chronicles 26#^5|1 Chronicles 26:5]]: father of [[Issachar_2|Issachar]] 
 - [[books/1 Chronicles/1 Chronicles 26#^5|1 Chronicles 26:5]]: father of [[Peullethai|Peullethai]] 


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