---
type: person
person_id: Bela_2
---
# Bela 

## Tribe
Benjamin


## Relationships
 - [[books/Genesis/Genesis 46#^21|Genesis 46:21]]: son of [[Benjamin|Benjamin]] 
 - [[books/Numbers/Numbers 26#^40|Numbers 26:40]]: father of [[Ard|Ard]] 
 - [[books/Numbers/Numbers 26#^40|Numbers 26:40]]: father of [[Naaman|Naaman]] 
 - [[books/1 Chronicles/1 Chronicles 7#^7|1 Chronicles 7:7]]: father of [[Ezbon_2|Ezbon]] 
 - [[books/1 Chronicles/1 Chronicles 7#^7|1 Chronicles 7:7]]: father of [[Uzzi_3|Uzzi]] 
 - [[books/1 Chronicles/1 Chronicles 7#^7|1 Chronicles 7:7]]: father of [[Uzziel_3|Uzziel]] 
 - [[books/1 Chronicles/1 Chronicles 7#^7|1 Chronicles 7:7]]: father of [[Jerimoth|Jerimoth]] 
 - [[books/1 Chronicles/1 Chronicles 7#^7|1 Chronicles 7:7]]: father of [[Iri|Iri]] 
 - [[books/1 Chronicles/1 Chronicles 8#^3|1 Chronicles 8:3]]: father of [[Abihud|Abihud]] 
 - [[books/1 Chronicles/1 Chronicles 8#^4|1 Chronicles 8:4]]: father of [[Abishua_2|Abishua]] 
 - [[books/1 Chronicles/1 Chronicles 8#^4|1 Chronicles 8:4]]: father of [[Ahoah|Ahoah]] 
 - [[books/1 Chronicles/1 Chronicles 8#^5|1 Chronicles 8:5]]: father of [[Gera_3|Gera]] 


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