class CustomTable {
	constructor(){
		this.tableElement = null;
		this.column = [];
	}

	setTotalColumn(totalColumn){
		this.column = [];
		for (let i = 0; i < totalColumn; i++){
			this.column[i] = {
				row: []
			};
		}
	}

	setTotalRow(totalRow, columnIndex){
		this.column[columnIndex].row = [];
		for (let i = 0; i < totalRow; i++){
			this.column[columnIndex].row[i] = {
				data: 0
			}
		}
	}

	setRowAsHeader(rowIndex){
		for (let i = 0; i < this.column.length; i++){
			if (this.column[i].row[rowIndex]){
				this.column[i].row[rowIndex].isHeader = true;
			}
		}
	}

	showTable(parentElement){
		let maxRow = 0;
		for (let i = 0; i < this.column.length; i++){
			if (maxRow < this.column[i].row.length){
				maxRow = this.column[i].row.length;
			}
		}

		let table = document.createElement("table");
		table.style.width = "100%";
		table.style.height = "100%";
		table.style.borderCollapse = "collapse";
		table.style.border = "2px solid #000000";
		for (let i = 0; i < maxRow; i++){
			let tr = document.createElement("tr");
			for (let j = 0; j < this.column.length; j++){
				//If it is a header row, use th instead of td
				let tableCell;
				if (this.column[j].row[i] && this.column[j].row[i].isHeader){
					let th = document.createElement("th");
					tableCell = th;
				} else {
					let td = document.createElement("td");
					tableCell = td;
				}
				if (this.column[j].row[i]){
					tableCell.innerText = this.column[j].row[i].data;
				} else {
					tableCell.innerText = "";
				}
				tableCell.style.border = "2px solid #000000";
				tableCell.style.padding = "8px";
				tr.appendChild(tableCell);
			}
			table.appendChild(tr);
		}
		parentElement.appendChild(table);
		this.tableElement = table;
	}
}

const ipaToGraphemeExtremeMap = new Map([
    ["b", [
        ["b", "bug"], ["bb", "bubble"]
    ]],
    ["d", [
        ["d", "dad"], ["dd", "add"], ["ed", "milled"]
    ]],
    ["f", [
        ["f", "fat"], ["ff", "cliff"], ["ph", "phone"], ["gh", "enough"], ["lf", "half"], ["ft", "often"]
    ]],
    ["g", [
        ["g", "gun"], ["gg", "egg"], ["gh", "ghost"], ["gu", "guest"], ["gue", "prologue"]
    ]],
    ["h", [
        ["h", "hop"], ["wh", "who"]
    ]],
    ["dʒ", [
        ["j", "jam"], ["ge", "wage"], ["g", "giraffe"], ["dge", "edge"], ["di", "soldier"], ["gg", "exaggerate"]
    ]],
    ["k", [
        ["k", "kit"], ["c", "cat"], ["ch", "Chris"], ["cc", "accent"], ["lk", "folk"], ["qu", "bouquet"], ["q", "queen"], ["ck", "rack"], ["x", "box"]
    ]],
    ["l", [
        ["l", "live"], ["ll", "well"]
    ]],
    ["m", [
        ["m", "man"], ["mm", "summer"], ["mb", "comb"], ["mn", "column"], ["lm", "palm"]
    ]],
    ["n", [
        ["n", "net"], ["nn", "funny"], ["kn", "know"], ["gn", "gnat"], ["pn", "pneumonic"], ["mn", "mnemonic"]
    ]],
    ["p", [
        ["p", "pin"], ["pp", "dippy"]
    ]],
    ["r", [
        ["r", "run"], ["rr", "carrot"], ["wr", "wrench"], ["rh", "rhyme"]
    ]],
    ["s", [
        ["s", "sit"], ["ss", "less"], ["c", "circle"], ["sc", "scene"], ["ps", "psycho"], ["st", "listen"], ["ce", "pace"], ["se", "course"]
    ]],
    ["t", [
        ["t", "tip"], ["tt", "matter"], ["th", "Thomas"], ["ed", "ripped"]
    ]],
    ["v", [
        ["v", "vine"], ["f", "of"], ["ph", "Stephen"], ["ve", "five"]
    ]],
    ["w", [
        ["w", "wit"], ["wh", "why"], ["u", "quick"], ["o", "choir"]
    ]],
    ["z", [
        ["z", "zed"], ["zz", "buzz"], ["s", "his"], ["ss", "scissors"], ["x", "xylophone"], ["ze", "craze"], ["se", "course"]
    ]],
    ["ʒ", [
        ["s", "treasure"], ["si", "division"], ["z", "azure"]
    ]],
    ["tʃ", [
        ["ch", "chip"], ["tch", "watch"], ["tu", "future"], ["te", "righteous"]
    ]],
    ["ʃ", [
        ["sh", "sham"], ["ce", "ocean"], ["s", "sure"], ["ci", "special"], ["si", "pension"], ["ch", "machine"], ["sci", "conscience"], ["ti", "station"]
    ]],
    ["θ", [
        ["th", "thongs"]
    ]],
    ["ð", [
        ["th", "leather"]
    ]],
    ["ŋ", [
        ["ng", "ring"], ["n", "pink"], ["ngue", "tongue"]
    ]],
    ["j", [
        ["y", "you"], ["i", "onion"], ["j", "hallelujah"]
    ]],

    // Vowels
    ["æ", [
        ["a", "cat"], ["ai", "plaid"], ["au", "laugh"]
    ]],
    ["eɪ", [
        ["a", "bay"], ["ai", "maid"], ["eigh", "weigh"], ["aigh", "straight"], ["ay", "pay"], ["er", "foyer"], ["et", "filet"], ["ei", "eight"], ["au", "gauge"], ["a_e", "mate"], ["ea", "break"], ["ey", "they"]
    ]],
    ["ɛ", [
        ["e", "end"], ["ea", "bread"], ["u", "bury"], ["ie", "friend"], ["ai", "said"], ["a", "many"], ["eo", "leopard"], ["ei", "heifer"], ["ae", "aesthetic"]
    ]],
    ["i", [
        ["e", "be"], ["ee", "bee"], ["ea", "meat"], ["y", "lady"], ["ey", "key"], ["oe", "phoenix"], ["ie", "grief"], ["i", "ski"], ["ei", "deceive"], ["eo", "people"], ["ay", "quay"]
    ]],
    ["ɪ", [
        ["i", "it"], ["e", "England"], ["o", "women"], ["u", "busy"], ["ui", "guild"], ["y", "gym"], ["ie", "sieve"]
    ]],
    ["aɪ", [
        ["i", "spider"], ["y", "sky"], ["igh", "night"], ["ie", "pie"], ["uy", "guy"], ["ye", "stye"], ["ai", "aisle"], ["is", "island"], ["eigh", "height"], ["i_e", "kite"]
    ]],
    ["ɒ", [
        ["a", "swan"], ["ho", "honest"], ["au", "maul"], ["aw", "slaw"], ["ough", "fought"]
    ]],
    ["oʊ", [
        ["o", "open"], ["oa", "moat"], ["o_e", "bone"], ["oe", "toe"], ["ow", "sow"], ["ough", "dough"], ["eau", "beau"], ["oo", "brooch"], ["ew", "sew"]
    ]],
    ["ʊ", [
        ["o", "wolf"], ["oo", "look"], ["u", "bush"], ["ou", "would"]
    ]],
    ["ʌ", [
        ["u", "lug"], ["o", "monkey"], ["oo", "blood"], ["ou", "double"]
    ]],
    ["ɔɪ", [
        ["oi", "join"], ["oy", "boy"], ["uoy", "buoy"]
    ]],
    ["aʊ", [
        ["ow", "now"], ["ou", "shout"], ["ough", "bough"]
    ]],
    ["u", [
        ["o", "who"], ["oo", "loon"], ["ew", "dew"], ["ue", "blue"], ["u_e", "flute"], ["oe", "shoe"], ["ough", "through"], ["ui", "fruit"], ["oew", "manoeuvre"], ["ou", "group"]
    ]],
    ["ə", [
        ["a", "about"], ["er", "ladder"], ["i", "pencil"], ["ar", "dollar"], ["our", "honour"], ["ur", "augur"]
    ]],

    // R-removed vowels: IPA symbols are non-rhotic.
    // Original English spellings and example words retain r.

    ["eə", [
        ["ai", "chair"], ["a_e", "dare"], ["ea", "pear"],
        ["e_e", "where"], ["ei", "their"], ["aye", "prayer"]
    ]],
    ["ɑ", [
        ["a", "arm"]
    ]],
    ["ɜ", [
        ["i", "bird"], ["e", "term"], ["u", "burn"],
        ["ea", "pearl"], ["o", "word"], ["ou", "journey"],
        ["y", "myrtle"]
    ]],
    ["ɔ", [
        ["aw", "paw"], ["a", "ball"], ["o", "fork"],
        ["oo", "poor"], ["o_e", "fore"], ["oa", "board"],
        ["ou", "four"], ["augh", "taught"], ["a", "war"],
        ["ough", "bought"], ["au", "sauce"]
    ]],
    ["ɪə", [
        ["ea", "ear"], ["ee", "steer"],
        ["e_e", "here"], ["ie", "tier"]
    ]],
    ["ʊə", [
        ["u_e", "cure"], ["ou", "tourist"]
    ]]
]);

const ipaToGraphemeReadableMap = new Map([
	["b", [["b", "bug"]]],
	["d", [["d", "dad"]]],
	["f", [["f", "fat"]]],
	["g", [["g", "gun"]]],
	["h", [["h", "hop"]]],
	["dʒ", [["j", "jam"]]],
	["k", [["k", "kit"]]],
	["l", [["l", "live"]]],
	["m", [["m", "man"]]],
	["n", [["n", "net"]]],
	["p", [["p", "pin"]]],
	["r", [["r", "run"]]],
	["s", [["s", "sit"]]],
	["t", [["t", "tip"]]],
	["v", [["v", "vine"]]],
	["w", [["w", "wit"]]],
	["z", [["z", "zed"]]],
	["ʒ", [["s", "treasure"]]],
	["tʃ", [["ch", "chip"]]],
	["ʃ", [["sh", "sham"]]],
	["θ", [["th", "thongs"]]],
	["ð", [["th", "leather"]]],
	["ŋ", [["ng", "ring"]]],
	["j", [["y", "you"]]],
	["æ", [["a", "cat"]]],
	["eɪ", [["ei", "eight"]]],
	["ɛ", [["e", "end"]]],
	["i", [["ee", "bee"]]],
	["ɪ", [["i", "it"]]],
	["aɪ", [["ai", "aisle"]]],
	["ɒ", [["o", "hot"]]],
	["oʊ", [["oa", "moat"]]],
	["ʊ", [["ou", "would"]]],
	["ʌ", [["u", "lug"]]],
	["ɔɪ", [["oi", "join"]]],
	["aʊ", [["ow", "now"]]],
	["u", [["oo", "loon"]]],
	["ə", [["a", "about"]]],
	["eə", [["ea", "pear"]]], //r removed
	["ɑ", [["a", "arm"]]],
	["ɜ", [["e", "term"]]], //r removed
	["ɔ", [["o", "fork"]]],
	["ɪə", [["ea", "ear"]]],
	["ʊə", [["ou", "tourist"]]]
]);

const graphemeToIPAExtremeMap = new Map();
ipaToGraphemeExtremeMap.forEach((graphemesExamplePair, ipa) => {
    graphemesExamplePair.forEach(([grapheme, example]) => {
		if (grapheme.includes("_")){
			return; //Ignore split graphemes
		}

        if (!graphemeToIPAExtremeMap.has(grapheme)) {
            graphemeToIPAExtremeMap.set(grapheme, []);
        }

        graphemeToIPAExtremeMap.get(grapheme).push([ipa, example]);
    });
});

let ipaToGraphemeMap = ipaToGraphemeExtremeMap;
let graphemeToIPAMap = graphemeToIPAExtremeMap;

function getRandomInt(min, max){
	return Math.floor(Math.random() * (max - min + 1) ) + min;
}

function isConsonantIPA(ipaInput){
	const consonantIPA = ["b", "d", "f", "g", "h", "ʤ", "dʒ", "k", "l", "m", "n", "p", "r", "s", "t", "v", "w", "z", "ʒ", "ʧ", "tʃ", "ʃ", "θ", "ð", "ŋ", "j"];
	return consonantIPA.includes(ipaInput);
}

function changeIPAMap(mapType){
	const mapStyleExtremeButton = document.querySelector("#map-style-extreme-button");
	const mapStyleReadableButton = document.querySelector("#map-style-readable-button");
	if (mapType == 0){ //Extreme
		ipaToGraphemeMap = ipaToGraphemeExtremeMap;
		mapStyleExtremeButton.classList.add("active");
		mapStyleReadableButton.classList.remove("active");
	} else if (mapType == 1){ //Readable
		ipaToGraphemeMap = ipaToGraphemeReadableMap;
		mapStyleExtremeButton.classList.remove("active");
		mapStyleReadableButton.classList.add("active");
	}
}

function sanitizeIPAInput(ipaString){
	//Remove gemination marks
	ipaString = ipaString.replace(/ː/g, "");

	//Remove stress marks
	ipaString = ipaString.replace(/ˈ/g, "");
	ipaString = ipaString.replace(/ˌ/g, "");

	//Remove syllable breaks where syllable breaks are periods surrounded by letters
	ipaString = ipaString.replace(/(?<=[a-zA-Z])\.(?=[a-zA-Z])/g, "");

	//Replace r-colored vowels with non-r-colored vowels
	ipaString = ipaString.replace(/ʳ/g, "r");
	ipaString = ipaString.replace(/ɝ/g, "ɜr");
	ipaString = ipaString.replace(/ɚ/g, "ər");

	//Remove ligatures like ʧ and ʤ
	ipaString = ipaString.replace(/ʧ/g, "tʃ");
	ipaString = ipaString.replace(/ʤ/g, "dʒ");

	//Replace e with ɛ
	ipaString = ipaString.replace(/e/g, "ɛ");

	return ipaString;
}

function convertIPAToGrapheme(){
	const ipaGraphemeInput = document.querySelector("#ipa-input");
	const ipaGraphemeOutput = document.querySelector("#grapheme-input");
	const favorLongMapsCheckbox = document.querySelector("#map-favor-long-checkbox");
	const ipaInputString = sanitizeIPAInput(ipaGraphemeInput.value);
	let splitGraphemeMemory = "";
	let graphemeOutputString = "";

	let changesHistory = new CustomTable();
	changesHistory.setTotalColumn(3);
	changesHistory.setTotalRow(1, 0);
	changesHistory.setTotalRow(1, 1);
	changesHistory.setTotalRow(1, 2);
	changesHistory.setRowAsHeader(0);
	changesHistory.column[0].row[0].data = "IPA";
	changesHistory.column[1].row[0].data = "Grapheme";
	changesHistory.column[2].row[0].data = "Example";

	for (let i = 0; i < ipaInputString.length; ){
		let ipaPossibleChanges = [];

		//Add possible changes for every length of IPA input from 1 to 2 characters
		for (let j = 1; j <= 2 && i + j <= ipaInputString.length; j++){
			//dʒ and tʃ grouping exception
			if (j == 1 && (ipaInputString.slice(i, i + 2) == "dʒ" || ipaInputString.slice(i, i + 2) == "tʃ")){
				continue;
			}

			let ipaSubstr = ipaInputString.slice(i, i + j);
			console.log("Reading substring: " + ipaSubstr);
			if (ipaToGraphemeMap.has(ipaSubstr)){
				for (const grapheme of ipaToGraphemeMap.get(ipaSubstr)){
					ipaPossibleChanges.push([j, grapheme[0], grapheme[1]]); //grapheme[0] is the grapheme, grapheme[1] is the example
					//console.log("Adding: " + [j, grapheme]);
				}
			}
		}
		
		//If empty
		if (ipaPossibleChanges.length == 0){
			graphemeOutputString += ipaInputString[i];
			i += 1;
			continue;
		}

		//If favor long maps is checked, filter out the shorter options
		if (favorLongMapsCheckbox.checked){
			const maxLength = Math.max(...ipaPossibleChanges.map(change => change[0]));
			ipaPossibleChanges = ipaPossibleChanges.filter(change => change[0] == maxLength);
		}

		//Choose one of the possible changes to add
		console.log(ipaPossibleChanges);
		const ipaChosenChange = ipaPossibleChanges[getRandomInt(0, ipaPossibleChanges.length - 1)];
		console.log("Chose: " + ipaChosenChange);
		
		//Add back the split grapheme if availible and if it is currently a consonant
		console.log("Current split grapheme memory: " + splitGraphemeMemory);
		if (splitGraphemeMemory != "" && isConsonantIPA(ipaInputString.slice(i, i + ipaChosenChange[0]))){
			ipaChosenChange[1] += splitGraphemeMemory;
			splitGraphemeMemory = "";
		}

		//Split the split grapheme
		if (ipaChosenChange[1].includes("_")){
			splitGraphemeMemory = ipaChosenChange[1].slice(ipaChosenChange[1].indexOf("_") + 1); //Split after
			ipaChosenChange[1] = ipaChosenChange[1].split("_")[0]; //Split before
		}

		//Add change
		graphemeOutputString += ipaChosenChange[1]; //Index 1 is the grapheme
		i += ipaChosenChange[0];
		changesHistory.column[0].row.push({data: ipaInputString.slice(i - ipaChosenChange[0], i)});
		changesHistory.column[1].row.push({data: ipaChosenChange[1]});
		changesHistory.column[2].row.push({data: ipaChosenChange[2]});
		console.log("Add length: " + ipaChosenChange[0]);
	}

	//Add split grapheme overflow
	if (splitGraphemeMemory != ""){
		graphemeOutputString += splitGraphemeMemory;
		splitGraphemeMemory = "";
	}

	ipaGraphemeOutput.value = graphemeOutputString;

	//Show changes history
	changesHistory.column[0].row.push({data: ipaGraphemeInput.value});
	changesHistory.column[1].row.push({data: graphemeOutputString});
	changesHistory.column[2].row.push({data: ""});
	const changesHistoryContainer = document.querySelector("#changes-history-container");
	changesHistoryContainer.innerHTML = "";
	changesHistory.showTable(changesHistoryContainer);
}

function sanitizeGraphemeInput(graphemeString){
	//Lowercase the string
	graphemeString = graphemeString.toLowerCase();

	//Remove apostrophes
	graphemeString = graphemeString.replace(/'/g, "");
	return graphemeString;
}

function convertGraphemeToIPA(){
	const ipaGraphemeInput = document.querySelector("#grapheme-input");
	const ipaGraphemeOutput = document.querySelector("#ipa-input");
	const favorLongMapsCheckbox = document.querySelector("#map-favor-long-checkbox");
	const graphemeInputString = sanitizeGraphemeInput(ipaGraphemeInput.value);
	let ipaOutputString = "";
	const changesHistory = new CustomTable();
	changesHistory.setTotalColumn(3);
	for (let column = 0; column < 3; column++){
		changesHistory.setTotalRow(1, column);
	}
	changesHistory.setRowAsHeader(0);
	changesHistory.column[0].row[0].data = "Grapheme";
	changesHistory.column[1].row[0].data = "IPA";
	changesHistory.column[2].row[0].data = "Example";

	for (let i = 0; i < graphemeInputString.length; ){
		let graphemePossibleChanges = [];

		//Add possible changes for every length of grapheme input from 1 to 4 characters
		for (let j = 1; j <= 4 && i + j <= graphemeInputString.length; j++){
			let graphemeSubstr = graphemeInputString.slice(i, i + j);
			console.log("Reading substring: " + graphemeSubstr);
			if (graphemeToIPAMap.has(graphemeSubstr)){
				for (const [ipa, example] of graphemeToIPAMap.get(graphemeSubstr)){
					graphemePossibleChanges.push([j, ipa, example]);
					//console.log("Adding: " + [j, ipa]);
				}
			}
		}
		
		//If empty
		if (graphemePossibleChanges.length == 0){
			ipaOutputString += graphemeInputString[i];
			i += 1;
			continue;
		}

		//If favor long maps is checked, filter out the shorter options
		if (favorLongMapsCheckbox.checked){
			const maxLength = Math.max(...graphemePossibleChanges.map(change => change[0]));
			graphemePossibleChanges = graphemePossibleChanges.filter(change => change[0] == maxLength);
		}

		//Choose one of the possible changes to add
		console.log(graphemePossibleChanges);
		const graphemeChosenChange = graphemePossibleChanges[getRandomInt(0, graphemePossibleChanges.length - 1)];
		console.log("Chose: " + graphemeChosenChange);

		//Add change
		ipaOutputString += graphemeChosenChange[1]; //Index 1 is the IPA; index 2 is its example
		changesHistory.column[0].row.push({data: graphemeInputString.slice(i, i + graphemeChosenChange[0])});
		changesHistory.column[1].row.push({data: graphemeChosenChange[1]});
		changesHistory.column[2].row.push({data: graphemeChosenChange[2]});
		i += graphemeChosenChange[0];
		console.log("Add length: " + graphemeChosenChange[0]);
	}

	ipaGraphemeOutput.value = ipaOutputString;

	//Show changes history
	changesHistory.column[0].row.push({data: graphemeInputString});
	changesHistory.column[1].row.push({data: ipaOutputString});
	changesHistory.column[2].row.push({data: ""});
	const changesHistoryContainer = document.querySelector("#changes-history-container");
	changesHistoryContainer.innerHTML = "";
	changesHistory.showTable(changesHistoryContainer);
}