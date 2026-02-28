---
type: person
person_id: Ashhur_1
---
# Ashhur 

## Tribe
Judah


## Relationships
 - [[books/1 Chronicles/1 Chronicles 2#^24|1 Chronicles 2:24]]: son of [[Hezron_2|Hezron]] 
 - [[books/1 Chronicles/1 Chronicles 2#^24|1 Chronicles 2:24]]: son of [[Abijah_3|Abijah]] 
 - [[books/1 Chronicles/1 Chronicles 2#^24|1 Chronicles 2:24]]: father of [[Tekoa|Tekoa]] 
 - [[books/1 Chronicles/1 Chronicles 4#^5|1 Chronicles 4:5]]: husband of [[Helah|Helah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^5|1 Chronicles 4:5]]: husband of [[Naarah|Naarah]] 
 - [[books/1 Chronicles/1 Chronicles 4#^6|1 Chronicles 4:6]]: father of [[Ahuzzam|Ahuzzam]] 
 - [[books/1 Chronicles/1 Chronicles 4#^6|1 Chronicles 4:6]]: father of [[Hepher_2|Hepher]] 
 - [[books/1 Chronicles/1 Chronicles 4#^6|1 Chronicles 4:6]]: father of [[Temeni|Temeni]] 
 - [[books/1 Chronicles/1 Chronicles 4#^6|1 Chronicles 4:6]]: father of [[Haahashtari|Haahashtari]] 
 - [[books/1 Chronicles/1 Chronicles 4#^7|1 Chronicles 4:7]]: father of [[Zereth|Zereth]] 
 - [[books/1 Chronicles/1 Chronicles 4#^7|1 Chronicles 4:7]]: father of [[Izhar_2|Izhar]] 
 - [[books/1 Chronicles/1 Chronicles 4#^7|1 Chronicles 4:7]]: father of [[Ethnan|Ethnan]] 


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