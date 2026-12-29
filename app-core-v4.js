
    // Excluded ISO numeric code (376) per user requirement
    const EXCLUDED_NUMS = new Set(["376"]);

    // Comprehensive World Countries Database (~194 countries, Israel strictly excluded)
    const COUNTRIES = [
      // EUROPA
      { num: "008", iso2: "al", name: "Albania", region: "Europe", aliases: [] },
      { num: "276", iso2: "de", name: "Alemania", region: "Europe", aliases: [] },
      { num: "020", iso2: "ad", name: "Andorra", region: "Europe", aliases: [] },
      { num: "040", iso2: "at", name: "Austria", region: "Europe", aliases: [] },
      { num: "056", iso2: "be", name: "Bélgica", region: "Europe", aliases: ["belgica"] },
      { num: "112", iso2: "by", name: "Bielorrusia", region: "Europe", aliases: [] },
      { num: "070", iso2: "ba", name: "Bosnia y Herzegovina", region: "Europe", aliases: ["bosnia"] },
      { num: "100", iso2: "bg", name: "Bulgaria", region: "Europe", aliases: [] },
      { num: "196", iso2: "cy", name: "Chipre", region: "Europe", aliases: [] },
      { num: "336", iso2: "va", name: "Ciudad del Vaticano", region: "Europe", aliases: ["vaticano"] },
      { num: "191", iso2: "hr", name: "Croacia", region: "Europe", aliases: [] },
      { num: "208", iso2: "dk", name: "Dinamarca", region: "Europe", aliases: [] },
      { num: "703", iso2: "sk", name: "Eslovaquia", region: "Europe", aliases: [] },
      { num: "705", iso2: "si", name: "Eslovenia", region: "Europe", aliases: [] },
      { num: "724", iso2: "es", name: "España", region: "Europe", aliases: ["espana"] },
      { num: "233", iso2: "ee", name: "Estonia", region: "Europe", aliases: [] },
      { num: "246", iso2: "fi", name: "Finlandia", region: "Europe", aliases: [] },
      { num: "250", iso2: "fr", name: "Francia", region: "Europe", aliases: [] },
      { num: "300", iso2: "gr", name: "Grecia", region: "Europe", aliases: [] },
      { num: "348", iso2: "hu", name: "Hungría", region: "Europe", aliases: ["hungria"] },
      { num: "372", iso2: "ie", name: "Irlanda", region: "Europe", aliases: [] },
      { num: "352", iso2: "is", name: "Islandia", region: "Europe", aliases: [] },
      { num: "380", iso2: "it", name: "Italia", region: "Europe", aliases: [] },
      { num: "428", iso2: "lv", name: "Letonia", region: "Europe", aliases: [] },
      { num: "438", iso2: "li", name: "Liechtenstein", region: "Europe", aliases: [] },
      { num: "440", iso2: "lt", name: "Lituania", region: "Europe", aliases: [] },
      { num: "442", iso2: "lu", name: "Luxemburgo", region: "Europe", aliases: [] },
      { num: "807", iso2: "mk", name: "Macedonia del Norte", region: "Europe", aliases: ["macedonia"] },
      { num: "470", iso2: "mt", name: "Malta", region: "Europe", aliases: [] },
      { num: "498", iso2: "md", name: "Moldavia", region: "Europe", aliases: [] },
      { num: "492", iso2: "mc", name: "Mónaco", region: "Europe", aliases: ["monaco"] },
      { num: "499", iso2: "me", name: "Montenegro", region: "Europe", aliases: [] },
      { num: "578", iso2: "no", name: "Noruega", region: "Europe", aliases: [] },
      { num: "528", iso2: "nl", name: "Países Bajos", region: "Europe", aliases: ["holanda"] },
      { num: "616", iso2: "pl", name: "Polonia", region: "Europe", aliases: [] },
      { num: "620", iso2: "pt", name: "Portugal", region: "Europe", aliases: [] },
      { num: "826", iso2: "gb", name: "Reino Unido", region: "Europe", aliases: ["uk", "ru", "united kingdom", "reino unido de gran bretaña e irlanda del norte"] },
      { num: "203", iso2: "cz", name: "República Checa", region: "Europe", aliases: ["chequia"] },
      { num: "642", iso2: "ro", name: "Rumanía", region: "Europe", aliases: ["rumania"] },
      { num: "643", iso2: "ru", name: "Rusia", region: "Europe", aliases: [] },
      { num: "674", iso2: "sm", name: "San Marino", region: "Europe", aliases: [] },
      { num: "688", iso2: "rs", name: "Serbia", region: "Europe", aliases: [] },
      { num: "752", iso2: "se", name: "Suecia", region: "Europe", aliases: [] },
      { num: "756", iso2: "ch", name: "Suiza", region: "Europe", aliases: [] },
      { num: "804", iso2: "ua", name: "Ucrania", region: "Europe", aliases: [] },

      // AMÉRICA
      { num: "028", iso2: "ag", name: "Antigua y Barbuda", region: "Americas", aliases: [] },
      { num: "032", iso2: "ar", name: "Argentina", region: "Americas", aliases: [] },
      { num: "044", iso2: "bs", name: "Bahamas", region: "Americas", aliases: [] },
      { num: "052", iso2: "bb", name: "Barbados", region: "Americas", aliases: [] },
      { num: "084", iso2: "bz", name: "Belice", region: "Americas", aliases: [] },
      { num: "068", iso2: "bo", name: "Bolivia", region: "Americas", aliases: [] },
      { num: "076", iso2: "br", name: "Brasil", region: "Americas", aliases: ["brazil"] },
      { num: "124", iso2: "ca", name: "Canadá", region: "Americas", aliases: ["canada"] },
      { num: "152", iso2: "cl", name: "Chile", region: "Americas", aliases: [] },
      { num: "170", iso2: "co", name: "Colombia", region: "Americas", aliases: [] },
      { num: "188", iso2: "cr", name: "Costa Rica", region: "Americas", aliases: [] },
      { num: "192", iso2: "cu", name: "Cuba", region: "Americas", aliases: [] },
      { num: "212", iso2: "dm", name: "Dominica", region: "Americas", aliases: [] },
      { num: "218", iso2: "ec", name: "Ecuador", region: "Americas", aliases: [] },
      { num: "222", iso2: "sv", name: "El Salvador", region: "Americas", aliases: [] },
      { num: "840", iso2: "us", name: "Estados Unidos", region: "Americas", aliases: ["eeuu", "usa"] },
      { num: "308", iso2: "gd", name: "Granada", region: "Americas", aliases: [] },
      { num: "320", iso2: "gt", name: "Guatemala", region: "Americas", aliases: [] },
      { num: "328", iso2: "gy", name: "Guyana", region: "Americas", aliases: [] },
      { num: "332", iso2: "ht", name: "Haití", region: "Americas", aliases: ["haiti"] },
      { num: "340", iso2: "hn", name: "Honduras", region: "Americas", aliases: [] },
      { num: "388", iso2: "jm", name: "Jamaica", region: "Americas", aliases: [] },
      { num: "484", iso2: "mx", name: "México", region: "Americas", aliases: ["mexico"] },
      { num: "558", iso2: "ni", name: "Nicaragua", region: "Americas", aliases: [] },
      { num: "591", iso2: "pa", name: "Panamá", region: "Americas", aliases: ["panama"] },
      { num: "600", iso2: "py", name: "Paraguay", region: "Americas", aliases: [] },
      { num: "604", iso2: "pe", name: "Perú", region: "Americas", aliases: ["peru"] },
      { num: "214", iso2: "do", name: "República Dominicana", region: "Americas", aliases: ["dominicana"] },
      { num: "659", iso2: "kn", name: "San Cristóbal y Nieves", region: "Americas", aliases: [] },
      { num: "670", iso2: "vc", name: "San Vicente y las Granadinas", region: "Americas", aliases: [] },
      { num: "662", iso2: "lc", name: "Santa Lucía", region: "Americas", aliases: [] },
      { num: "740", iso2: "sr", name: "Surinam", region: "Americas", aliases: [] },
      { num: "780", iso2: "tt", name: "Trinidad y Tobago", region: "Americas", aliases: [] },
      { num: "858", iso2: "uy", name: "Uruguay", region: "Americas", aliases: [] },
      { num: "862", iso2: "ve", name: "Venezuela", region: "Americas", aliases: [] },

      // ASIA (Palestina incluida, Israel estrictamente excluido)
      { num: "004", iso2: "af", name: "Afganistán", region: "Asia", aliases: ["afganistan"] },
      { num: "682", iso2: "sa", name: "Arabia Saudita", region: "Asia", aliases: ["arabia saudi"] },
      { num: "051", iso2: "am", name: "Armenia", region: "Asia", aliases: [] },
      { num: "031", iso2: "az", name: "Azerbaiyán", region: "Asia", aliases: ["azerbaiyan"] },
      { num: "048", iso2: "bh", name: "Baréin", region: "Asia", aliases: ["barein"] },
      { num: "050", iso2: "bd", name: "Bangladés", region: "Asia", aliases: ["bangladesh"] },
      { num: "096", iso2: "bn", name: "Brunéi", region: "Asia", aliases: ["brunei"] },
      { num: "064", iso2: "bt", name: "Bután", region: "Asia", aliases: ["butan"] },
      { num: "116", iso2: "kh", name: "Camboya", region: "Asia", aliases: [] },
      { num: "634", iso2: "qa", name: "Catar", region: "Asia", aliases: ["qatar"] },
      { num: "156", iso2: "cn", name: "China", region: "Asia", aliases: [] },
      { num: "408", iso2: "kp", name: "Corea del Norte", region: "Asia", aliases: [] },
      { num: "410", iso2: "kr", name: "Corea del Sur", region: "Asia", aliases: ["república de corea", "republica de corea"] },
      { num: "784", iso2: "ae", name: "Emiratos Árabes Unidos", region: "Asia", aliases: ["emiratos", "eau"] },
      { num: "608", iso2: "ph", name: "Filipinas", region: "Asia", aliases: [] },
      { num: "268", iso2: "ge", name: "Georgia", region: "Asia", aliases: [] },
      { num: "356", iso2: "in", name: "India", region: "Asia", aliases: [] },
      { num: "360", iso2: "id", name: "Indonesia", region: "Asia", aliases: [] },
      { num: "368", iso2: "iq", name: "Irak", region: "Asia", aliases: ["iraq"] },
      { num: "364", iso2: "ir", name: "Irán", region: "Asia", aliases: ["iran"] },
      { num: "392", iso2: "jp", name: "Japón", region: "Asia", aliases: ["japon"] },
      { num: "400", iso2: "jo", name: "Jordania", region: "Asia", aliases: [] },
      { num: "398", iso2: "kz", name: "Kazajistán", region: "Asia", aliases: ["kazajistan"] },
      { num: "417", iso2: "kg", name: "Kirguistán", region: "Asia", aliases: ["kirguistan"] },
      { num: "414", iso2: "kw", name: "Kuwait", region: "Asia", aliases: [] },
      { num: "418", iso2: "la", name: "Laos", region: "Asia", aliases: [] },
      { num: "422", iso2: "lb", name: "Líbano", region: "Asia", aliases: ["libano"] },
      { num: "458", iso2: "my", name: "Malasia", region: "Asia", aliases: [] },
      { num: "462", iso2: "mv", name: "Maldivas", region: "Asia", aliases: [] },
      { num: "496", iso2: "mn", name: "Mongolia", region: "Asia", aliases: [] },
      { num: "104", iso2: "mm", name: "Myanmar", region: "Asia", aliases: ["birmania"] },
      { num: "524", iso2: "np", name: "Nepal", region: "Asia", aliases: [] },
      { num: "512", iso2: "om", name: "Omán", region: "Asia", aliases: ["oman"] },
      { num: "586", iso2: "pk", name: "Pakistán", region: "Asia", aliases: ["pakistan"] },
      { num: "275", iso2: "ps", name: "Palestina", region: "Asia", aliases: [] },
      { num: "702", iso2: "sg", name: "Singapur", region: "Asia", aliases: [] },
      { num: "760", iso2: "sy", name: "Siria", region: "Asia", aliases: [] },
      { num: "144", iso2: "lk", name: "Sri Lanka", region: "Asia", aliases: [] },
      { num: "764", iso2: "th", name: "Tailandia", region: "Asia", aliases: [] },
      { num: "158", iso2: "tw", name: "Taiwán", region: "Asia", aliases: ["taiwan"] },
      { num: "762", iso2: "tj", name: "Tayikistán", region: "Asia", aliases: ["tayikistan"] },
      { num: "626", iso2: "tl", name: "Timor Oriental", region: "Asia", aliases: [] },
      { num: "795", iso2: "tm", name: "Turkmenistán", region: "Asia", aliases: ["turkmenistan"] },
      { num: "792", iso2: "tr", name: "Turquía", region: "Asia", aliases: ["turquia"] },
      { num: "860", iso2: "uz", name: "Uzbekistán", region: "Asia", aliases: ["uzbekistan"] },
      { num: "704", iso2: "vn", name: "Vietnam", region: "Asia", aliases: [] },
      { num: "887", iso2: "ye", name: "Yemen", region: "Asia", aliases: [] },

      // ÁFRICA
      { num: "024", iso2: "ao", name: "Angola", region: "Africa", aliases: [] },
      { num: "012", iso2: "dz", name: "Argelia", region: "Africa", aliases: [] },
      { num: "204", iso2: "bj", name: "Benín", region: "Africa", aliases: ["benin"] },
      { num: "072", iso2: "bw", name: "Botsuana", region: "Africa", aliases: [] },
      { num: "854", iso2: "bf", name: "Burkina Faso", region: "Africa", aliases: [] },
      { num: "108", iso2: "bi", name: "Burundi", region: "Africa", aliases: [] },
      { num: "132", iso2: "cv", name: "Cabo Verde", region: "Africa", aliases: [] },
      { num: "120", iso2: "cm", name: "Camerún", region: "Africa", aliases: ["camerun"] },
      { num: "148", iso2: "td", name: "Chad", region: "Africa", aliases: [] },
      { num: "174", iso2: "km", name: "Comoras", region: "Africa", aliases: [] },
      { num: "384", iso2: "ci", name: "Costa de Marfil", region: "Africa", aliases: [] },
      { num: "818", iso2: "eg", name: "Egipto", region: "Africa", aliases: [] },
      { num: "232", iso2: "er", name: "Eritrea", region: "Africa", aliases: [] },
      { num: "748", iso2: "sz", name: "Esuatini", region: "Africa", aliases: ["suazilandia"] },
      { num: "231", iso2: "et", name: "Etiopía", region: "Africa", aliases: ["etiopia"] },
      { num: "266", iso2: "ga", name: "Gabón", region: "Africa", aliases: ["gabon"] },
      { num: "270", iso2: "gm", name: "Gambia", region: "Africa", aliases: [] },
      { num: "288", iso2: "gh", name: "Ghana", region: "Africa", aliases: [] },
      { num: "324", iso2: "gn", name: "Guinea", region: "Africa", aliases: [] },
      { num: "624", iso2: "gw", name: "Guinea-Bisáu", region: "Africa", aliases: ["guinea bisau"] },
      { num: "226", iso2: "gq", name: "Guinea Ecuatorial", region: "Africa", aliases: [] },
      { num: "404", iso2: "ke", name: "Kenia", region: "Africa", aliases: ["kenya"] },
      { num: "426", iso2: "ls", name: "Lesoto", region: "Africa", aliases: [] },
      { num: "430", iso2: "lr", name: "Liberia", region: "Africa", aliases: [] },
      { num: "434", iso2: "ly", name: "Libia", region: "Africa", aliases: [] },
      { num: "450", iso2: "mg", name: "Madagascar", region: "Africa", aliases: [] },
      { num: "454", iso2: "mw", name: "Malaui", region: "Africa", aliases: [] },
      { num: "466", iso2: "ml", name: "Malí", region: "Africa", aliases: ["mali"] },
      { num: "504", iso2: "ma", name: "Marruecos", region: "Africa", aliases: [] },
      { num: "480", iso2: "mu", name: "Mauricio", region: "Africa", aliases: [] },
      { num: "478", iso2: "mr", name: "Mauritania", region: "Africa", aliases: [] },
      { num: "508", iso2: "mz", name: "Mozambique", region: "Africa", aliases: [] },
      { num: "516", iso2: "na", name: "Namibia", region: "Africa", aliases: [] },
      { num: "562", iso2: "ne", name: "Níger", region: "Africa", aliases: ["niger"] },
      { num: "566", iso2: "ng", name: "Nigeria", region: "Africa", aliases: [] },
      { num: "140", iso2: "cf", name: "República Centroafricana", region: "Africa", aliases: ["centroafricana"] },
      { num: "178", iso2: "cg", name: "República del Congo", region: "Africa", aliases: ["congo brazzaville", "congo-brazzaville"] },
      { num: "180", iso2: "cd", name: "República Democrática del Congo", region: "Africa", aliases: ["rd congo", "rdc", "congo kinshasa", "congo-kinshasa"] },
      { num: "646", iso2: "rw", name: "Ruanda", region: "Africa", aliases: [] },
      { num: "678", iso2: "st", name: "Santo Tomé y Príncipe", region: "Africa", aliases: [] },
      { num: "686", iso2: "sn", name: "Senegal", region: "Africa", aliases: [] },
      { num: "690", iso2: "sc", name: "Seychelles", region: "Africa", aliases: [] },
      { num: "694", iso2: "sl", name: "Sierra Leona", region: "Africa", aliases: [] },
      { num: "706", iso2: "so", name: "Somalia", region: "Africa", aliases: [] },
      { num: "710", iso2: "za", name: "Sudáfrica", region: "Africa", aliases: ["sudafrica"] },
      { num: "729", iso2: "sd", name: "Sudán", region: "Africa", aliases: ["sudan"] },
      { num: "728", iso2: "ss", name: "Sudán del Sur", region: "Africa", aliases: [] },
      { num: "834", iso2: "tz", name: "Tanzania", region: "Africa", aliases: [] },
      { num: "768", iso2: "tg", name: "Togo", region: "Africa", aliases: [] },
      { num: "788", iso2: "tn", name: "Túnez", region: "Africa", aliases: ["tunez"] },
      { num: "800", iso2: "ug", name: "Uganda", region: "Africa", aliases: [] },
      { num: "262", iso2: "dj", name: "Yibuti", region: "Africa", aliases: [] },
      { num: "894", iso2: "zm", name: "Zambia", region: "Africa", aliases: [] },
      { num: "716", iso2: "zw", name: "Zimbabue", region: "Africa", aliases: [] },

      // OCEANÍA
      { num: "036", iso2: "au", name: "Australia", region: "Oceania", aliases: [] },
      { num: "242", iso2: "fj", name: "Fiyi", region: "Oceania", aliases: [] },
      { num: "584", iso2: "mh", name: "Islas Marshall", region: "Oceania", aliases: [] },
      { num: "090", iso2: "sb", name: "Islas Salomón", region: "Oceania", aliases: [] },
      { num: "296", iso2: "ki", name: "Kiribati", region: "Oceania", aliases: [] },
      { num: "583", iso2: "fm", name: "Micronesia", region: "Oceania", aliases: [] },
      { num: "520", iso2: "nr", name: "Nauru", region: "Oceania", aliases: [] },
      { num: "554", iso2: "nz", name: "Nueva Zelanda", region: "Oceania", aliases: [] },
      { num: "585", iso2: "pw", name: "Palaos", region: "Oceania", aliases: [] },
      { num: "598", iso2: "pg", name: "Papúa Nueva Guinea", region: "Oceania", aliases: [] },
      { num: "882", iso2: "ws", name: "Samoa", region: "Oceania", aliases: [] },
      { num: "776", iso2: "to", name: "Tonga", region: "Oceania", aliases: [] },
      { num: "798", iso2: "tv", name: "Tuvalu", region: "Oceania", aliases: [] },
      { num: "548", iso2: "vu", name: "Vanuatu", region: "Oceania", aliases: [] },
    ];

    const COUNTRY_BY_NUM = new Map(COUNTRIES.map(c => [c.num, c]));
    const REGION_LABELS = { all: "Todo el mundo", Europe: "Europa", Americas: "América", Asia: "Asia", Africa: "África", Oceania: "Oceanía" };

    // Themes Catalog
    const THEMES = [
      { id: "default", name: "Atardecer Mango", price: 0, colors: ["#FF9F1C", "#FFD166", "#FFF8EE"] },
      { id: "oasis", name: "Oasis Esmeralda", price: 200, colors: ["#10B981", "#6EE7B7", "#F0FAF6"] },
      { id: "dune", name: "Duna Dorada", price: 300, colors: ["#C8963E", "#E8C56B", "#FCF6EC"] },
      { id: "ocean", name: "Océano Atlántico", price: 350, colors: ["#0284C7", "#38BDF8", "#EFF8FC"] },
      { id: "cedar", name: "Bosque de Cedro", price: 400, colors: ["#427A43", "#86B884", "#F3F8F2"] },
      { id: "night", name: "Noche del Desierto", price: 500, colors: ["#FF9F1C", "#433754", "#18141F"] },
    ];

    const BACKGROUNDS = [{id:"plain",name:"Liso",price:0,pattern:"linear-gradient(135deg,#fff8ee,#ffdfab)"},{id:"dots",name:"Constelación",price:120,pattern:"radial-gradient(#b68a50 1px,transparent 1px) 0 0/14px 14px,#fff8ee"},{id:"grid",name:"Atlas",price:180,pattern:"linear-gradient(#b5d1d8 1px,transparent 1px) 0 0/18px 18px,linear-gradient(90deg,#b5d1d8 1px,transparent 1px) 0 0/18px 18px,#eff8fc"},{id:"waves",name:"Ondas",price:240,pattern:"repeating-radial-gradient(ellipse at 0% 100%,#e0efe0 0 12px,#86b884 13px 15px,#e0efe0 16px 25px)"}];
    THEMES.push(...[{"id":"lavender","name":"Lavanda","price":250,"colors":["#7955a8","#c9b5ed","#f8f4ff"]},{"id":"coral","name":"Arrecife Coral","price":350,"colors":["#b94b50","#f2a5a0","#fff5f1"]},{"id":"arctic","name":"Glaciar Ártico","price":450,"colors":["#24748d","#a5dce7","#f1fbff"]},{"id":"midnight","name":"Medianoche","price":650,"colors":["#8c9fea","#b4c3ff","#20243a"]}]);

THEMES.push(...[{"id":"caribbean","name":"Bahía Caribeña","price":180,"colors":["#007f83","#83e3d3","#eafff8"]},{"id":"papaya","name":"Papaya Tropical","price":280,"colors":["#d44b36","#ffc46e","#fff1d9"]},{"id":"hibiscus","name":"Hibisco","price":480,"colors":["#a91c66","#f6a9ce","#fff0f8"]},{"id":"lagoon","name":"Laguna de Curaçao","price":750,"colors":["#244bc4","#74e1f4","#edf9ff"]},{"id":"matcha","name":"Matcha Suave","price":950,"colors":["#65743c","#c5cba0","#f1f0df"]},{"id":"terracotta","name":"Terracota","price":1250,"colors":["#a34e38","#d9a58e","#f4e4d8"]},{"id":"neonlime","name":"Lima Eléctrica","price":1800,"colors":["#b9fa24","#3c5124","#172019"]},{"id":"ultraviolet","name":"Ultravioleta","price":2700,"colors":["#c49aff","#51328a","#201431"]},{"id":"cyber","name":"Cian Neón","price":3800,"colors":["#35f4e4","#214b58","#10262e"]},{"id":"rosewood","name":"Palo de Rosa","price":4800,"colors":["#dba1a1","#65424d","#33242e"]},{"id":"saffron","name":"Azafrán","price":6200,"colors":["#a95b00","#f0bd4b","#fff6d8"]},{"id":"obsidian","name":"Obsidiana","price":9000,"colors":["#d5d9df","#454951","#191c21"]},{"id":"peacock","name":"Pavo Real","price":12000,"colors":["#e7c36a","#225b69","#102f40"]}]);BACKGROUNDS.push(...[{"id":"diagonal","name":"Rayas diagonales","price":100,"pattern":"repeating-linear-gradient(45deg,transparent 0 15px,#779aab55 15px 17px,transparent 17px 30px),#edf3f3"},{"id":"diamonds","name":"Rombos","price":220,"pattern":"repeating-linear-gradient(45deg,transparent 0 20px,#779aab55 20px 21px),repeating-linear-gradient(-45deg,transparent 0 20px,#779aab55 20px 21px),#edf3f3"},{"id":"rings","name":"Círculos concéntricos","price":340,"pattern":"repeating-radial-gradient(circle at center,transparent 0 10px,#779aab55 11px 12px,transparent 13px 22px) 0 0/72px 72px,#edf3f3"},{"id":"checker","name":"Damero","price":450,"pattern":"conic-gradient(#779aab55 25%,transparent 0 50%,#779aab55 0 75%,transparent 0) 0 0/44px 44px,#edf3f3"},{"id":"triangles","name":"Mosaico triangular","price":650,"pattern":"repeating-conic-gradient(from 30deg,#779aab55 0 60deg,transparent 60deg 120deg) 0 0/48px 42px,#edf3f3"},{"id":"crosses","name":"Cruces cartográficas","price":850,"pattern":"linear-gradient(#779aab55,#779aab55) center/2px 12px no-repeat,linear-gradient(#779aab55,#779aab55) center/12px 2px no-repeat,#edf3f3"},{"id":"contours","name":"Curvas de nivel","price":1200,"pattern":"repeating-radial-gradient(ellipse at 15% 30%,transparent 0 14px,#779aab55 15px 16px,transparent 17px 25px),#edf3f3"},{"id":"arches","name":"Arcadas","price":1600,"pattern":"radial-gradient(ellipse at 50% 100%,transparent 55%,#779aab55 57% 60%,transparent 62%) 0 0/48px 28px,#edf3f3"},{"id":"weave","name":"Tejido","price":2200,"pattern":"repeating-linear-gradient(90deg,transparent 0 5px,#779aab55 6px 7px),repeating-linear-gradient(0deg,transparent 0 5px,#779aab55 6px 7px),#edf3f3"},{"id":"sunburst","name":"Rayos solares","price":3000,"pattern":"repeating-conic-gradient(from 15deg at 50% 50%,transparent 0 14deg,#779aab55 15deg 16deg,transparent 17deg 30deg),#edf3f3"}]);
const retiredThemeIds=new Set(["dune","arctic","alpine","kyoto","astral","heritage"]);function shopThemes(){return THEMES.filter(t=>!retiredThemeIds.has(t.id)||saved.unlockedThemes.includes(t.id)).sort((a,b)=>a.price-b.price);}
    // Useful In-Game Power-Ups Catalog
    const POWERUPS = [
      { id: "fifty", name: "Comodín 50/50", desc: "Elimina 2 opciones erróneas en el Quiz sin gastar monedas en partida.", price: 45, icon: "💡", qty: 3 },
      { id: "shield", name: "Escudo de Racha", desc: "Protege tu racha automáticamente si fallas una respuesta.", price: 80, icon: "🛡️", qty: 2 },
      { id: "doubleCoins", name: "Doble Monedas (x2)", desc: "Duplica las monedas ganadas durante tus próximos 10 aciertos.", price: 260, icon: "✨", qty: 10 },
      { id: "hints", name: "Paquete de Pistas (+5)", desc: "5 pistas gratis para Letra o Ubicar en Mapa y Arrastra al Mapa.", price: 100, icon: "📍", qty: 5 },
    ];

    // Persistent State
    const STORAGE_KEY = "geokuest_state_v3";
    const defaultSaved = {
      coins: 100,
      theme: "default",
      unlockedThemes: ["default"],
      lastDaily: 0,
      learning:{correct:0,wrong:0,countries:{},records:{},review:[]}, mapStyle:"theme",
      background: "plain",
      unlockedBackgrounds: ["plain"],
      inventory: { fifty: 0, shield: 0, doubleCoins: 0, hints: 0 },
    };

    let saved = { ...defaultSaved };
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("geokuest_state_v2");
      if (raw) {
        const parsed = JSON.parse(raw);
        saved = { ...defaultSaved, ...parsed, inventory: { ...defaultSaved.inventory, ...(parsed.inventory || {}) } };
      }
    } catch (e) {}
    function persist() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (e) {}
    }

    const L=saved.learning; const en=false; const tr=(a,b)=>en?b:a; const cname=c=>en?new Intl.DisplayNames(["en"],{type:"region"}).of(c.iso2.toUpperCase()):c.name;
    const CAPITALS=new Map((window.GEO_LEARNING||[]).map(c=>[c.id,c]));L.capitals=L.capitals||{};L.capitalReview=Array.isArray(L.capitalReview)?L.capitalReview:[];try{const old=JSON.parse(localStorage.getItem("geokuest_capitals_v1")||"{}");for(const [r,v] of Object.entries(old)){if(["all","Europe","Asia","Africa","Americas","Oceania"].includes(r)&&Number.isInteger(v?.score)&&Number.isInteger(v?.total)&&v.total>0&&v.score>=0&&v.score<=v.total){const k=r+":capital:"+v.total;L.records[k]=Math.max(L.records[k]||0,v.score);}}}catch{}; const state = { quizCapital:false,quizSetupCapital:false,practice:false,reviewMode:false,screen:"home",sessionCoins:0,
      streak: 0,
      region: "all",
      worldTopo: null,
      quizPool: [], quizRound: 0, quizScore: 0, quizCurrent: null, quizLocked: false,
      mapTypePool: [], mapTypeFound: new Set(), mapTypeCurrent: null,
      dragPool: [], dragFound: new Set(), dragCurrent: null, dragLives: 3, dragScore: 0,
    };

    // Helpers
    const normalizeText = (str) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    const flagImageSources = (iso2) => {
      const code = String(iso2 || "").trim().toLowerCase();
      if(code==="af")return ["https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Taliban.svg"];
      // Tres fuentes independientes: PNG y dos CDNs de SVG.
      return [
        `https://flagcdn.com/w320/${code}.png`,
        `https://flagcdn.io/flags/4x3/${code}.svg`,
        `https://flags.restcountries.com/v5/svg/${code}.svg`
      ];
    };
    function setFlagImage(id, country) {
      const img = document.getElementById(id);
      if (!img || !country) return;
      const code = String(country.iso2 || "").trim().toLowerCase();
      const info=window.GEO_LEARNING?.find(x=>x.id===code);
      const test=id==="quiz-flag-img"&&!state.quizCapital||id==="maptype-flag-img"||id==="drag-flag-img";
      const clue=(info?.flag||"").replace(new RegExp(country.name,"gi"),"este país");
      img.alt=test?(clue||"Bandera por identificar"):`Bandera de ${country.name}`;
      const sources = flagImageSources(code);
      let sourceIndex = 0;
      let fallback = img.parentElement.querySelector(".flag-fallback");
      if (!fallback) {
        fallback = document.createElement("span");
        fallback.className = "flag-fallback hidden w-full h-full items-center justify-center text-5xl";
        fallback.setAttribute("aria-hidden", "true");
        img.parentElement.appendChild(fallback);
      }
      // No usamos letras de códigos de país: en algunos equipos los emojis de banderas
      // se muestran como dos letras. Si fallan las tres imágenes, mostramos un globo.
      fallback.classList.remove("ku-flag-description");fallback.setAttribute("aria-hidden","true");fallback.textContent = "🌐";
      fallback.classList.add("hidden");
      fallback.classList.remove("flex");
      img.style.display = "block";
      img.onerror = () => {
        sourceIndex += 1;
        if (sourceIndex < sources.length) {
          img.src = sources[sourceIndex];
          return;
        }
        img.style.display = "none";
        fallback.classList.remove("hidden");
        fallback.classList.add("flex");
        if(test&&clue){fallback.textContent=clue;fallback.setAttribute("aria-hidden","false");fallback.classList.add("ku-flag-description");}
      };
      img.onload = () => {
        img.style.display = "block";
        fallback.classList.add("hidden");
        fallback.classList.remove("flex");
      };
      img.src = sources[sourceIndex];
    }
    const getFilteredCountries = () => state.region === "all" ? [...COUNTRIES] : COUNTRIES.filter(c => c.region === state.region);

    function showToast(msg, icon = "✅") {
      const t = document.getElementById("toast");
      document.getElementById("toast-icon").textContent = icon;
      document.getElementById("toast-msg").textContent = msg;
      t.classList.remove("opacity-0", "translate-y-4");
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => t.classList.add("opacity-0", "translate-y-4"), 2200);
    }

    function addCoins(baseAmount) {if(state.practice)return 0;
      let mult = 1;
      if (saved.inventory.doubleCoins > 0) {
        mult = 2;
        saved.inventory.doubleCoins--;
      }
      const bonus = (state.streak > 0 && state.streak % 3 === 0) ? 5 : 0;
      const total = baseAmount * mult + bonus;
      saved.coins += total;state.sessionCoins+=total;
      persist();
      updateUI();
      return total;
    }

    function breakStreak() {state.cleanStreak=0;state.runErrors=(state.runErrors||0)+1;if(state.daily){state.streak=0;updateUI();return;}
      if (!state.practice && saved.inventory.shield > 0) {
        saved.inventory.shield--;
        persist();
        updateUI();
        showToast("¡Escudo de Racha activado!", "🛡️");
        return;
      }
      state.streak = 0;
      updateUI();
    }

    function spendCoins(amount) {
      if (saved.coins < amount) {
        showToast(`Necesitas ${amount} monedas`, "🪙");
        return false;
      }
      saved.coins -= amount;
      persist();
      updateUI();
      return true;
    }

    function updateUI() {
      document.getElementById("header-coins").textContent = saved.coins;
      document.getElementById("header-streak").textContent = state.streak;


      document.documentElement.setAttribute("data-background", saved.background || "plain");
      document.documentElement.dataset.mapStyle=saved.mapStyle;refreshAtlasPaint();
      // Apply Theme
      if (saved.theme === "default") document.documentElement.removeAttribute("data-theme");
      else document.documentElement.setAttribute("data-theme", saved.theme);

      // GeoKuest es completamente gratuito; el espacio publicitario permanece visible.

      // Hint costs labels
      const fCount = saved.inventory.fifty || 0;
      const hCount = saved.inventory.hints || 0;
      document.querySelectorAll(".quiz-hint-badge").forEach(el => {
        el.textContent = fCount > 0 ? `Tienes ${fCount}` : "-20🪙";
      });
      document.querySelectorAll(".hint-letter-badge").forEach(el => {
        el.textContent = hCount > 0 ? `Tienes ${hCount}` : "-25🪙";
      });
      document.querySelectorAll(".hint-locate-badge").forEach(el => {
        el.textContent = hCount > 0 ? `Tienes ${hCount}` : "-35🪙";
      });

      // Active boosts bar on Home
      const boostsBar = document.getElementById("active-boosts-bar");
      if (boostsBar) {
        const badges = [];
        if (saved.inventory.shield > 0) badges.push(`<span class="px-3 py-1 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-700 text-xs font-bold">🛡️ Escudos: ${saved.inventory.shield}</span>`);
        if (saved.inventory.doubleCoins > 0) badges.push(`<span class="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-800 text-xs font-bold">✨ x2 Monedas: ${saved.inventory.doubleCoins} aciertos</span>`);
        if (saved.inventory.hints > 0) badges.push(`<span class="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 text-xs font-bold">📍 Pistas: ${saved.inventory.hints}</span>`);
        if (saved.inventory.fifty > 0) badges.push(`<span class="px-3 py-1 rounded-full bg-mango-500/15 border border-mango-500/30 text-mango-700 text-xs font-bold">💡 50/50: ${saved.inventory.fifty}</span>`);
        boostsBar.innerHTML = badges.join("");
        boostsBar.classList.toggle("hidden", badges.length === 0);
        boostsBar.classList.toggle("flex", badges.length > 0);
      }

      // Daily reward button
      const now = Date.now();
      const ready = now - saved.lastDaily >= 24 * 60 * 60 * 1000;
      const dBtn = document.getElementById("daily-reward-btn");
      const dTxt = document.getElementById("daily-reward-text");
      if (ready) {
        dBtn.classList.remove("opacity-60");
        dTxt.textContent = "Reclamar recompensa diaria (+50 🪙)";
      } else {
        dBtn.classList.add("opacity-60");
        dTxt.textContent = "Recompensa diaria reclamada ✓";
      }
    }

    function claimDailyReward() {
      const now = Date.now();
      if (now - saved.lastDaily < 24 * 60 * 60 * 1000) {
        showToast("Vuelve mañana para +50 monedas", "⏳");
        return;
      }
      saved.lastDaily = now;
      saved.coins += 50;
      persist();
      updateUI();
      if (prefs.motion!==false) kuestCelebrate(14);
      showToast("¡+50 monedas diarias!", "🎁");
    }

    function openCoinsInfo() {
      const now = Date.now();
      if (now - saved.lastDaily >= 24 * 60 * 60 * 1000) claimDailyReward();
      else openShopModal();
    }

    // Navigation & Modals
    function showScreen(name) {if(name==="home"){if(gameActive&&!confirm("¿Salir de la partida? Perderás esta sesión."))return;stopGame();gameHud();expedition=null;state.quizRun=(state.quizRun||0)+1;state.quizLocked=true;state.mapTypeCurrent=null;state.dragCurrent=null;} if(name==="home"&&["tienda","progreso","practica","ajustes","ayuda","desafio","logros","pasaporte","inventario","misiones","expediciones"].includes(currentPage)){location.href=pageUrl("");return;}document.querySelectorAll(".standalone-panel,.standalone-content").forEach(el=>el.classList.add("hidden"));state.screen=name;document.body.classList.toggle("gk-focus-session",name!=="home");if(name==="home"){state.practice=false;state.reviewMode=false;}
      document.getElementById("streak-pill").hidden = name === "home";
      if (name === "home") { state.streak = 0; updateUI(); }
      ["home", "quiz", "maptype", "dragmap"].forEach(id => {
        const el = document.getElementById(`screen-${id}`);
        el.classList.add("hidden");
        el.classList.remove("flex");
      });
      const target = document.getElementById(`screen-${name}`);
      target.classList.remove("hidden");
      target.classList.add("flex");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function closeModal(id) { document.getElementById(id).classList.add("hidden"); }
function openFaqModal() { document.getElementById("faq-modal").classList.remove("hidden"); }
    function openLegalModal() { document.getElementById("legal-modal").classList.remove("hidden"); }
let shopTab = "themes";
    function openShopModal(tab = shopTab) {
      shopTab = tab;equipOptions();document.getElementById("map-palette").value=saved.mapStyle;
      document.getElementById("shop-balance").textContent = saved.coins + " 🪙";
      document.querySelectorAll("[data-shop]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.shop===tab)));
      const grid=document.getElementById("shop-catalog");if(tab==="maps"||tab==="emblems"){grid.innerHTML=collectibleShop(tab);addPreviews(tab);document.getElementById("shop-modal").classList.remove("hidden");return;}
      const items=tab==="themes"?shopThemes():tab==="backgrounds"?BACKGROUNDS:POWERUPS;
      grid.innerHTML=items.map(t=>{
        const cosmetic=tab!=="powerups";
        const owned=tab==="themes"?saved.unlockedThemes.includes(t.id):tab==="backgrounds"?saved.unlockedBackgrounds.includes(t.id):false;
        const active=tab==="themes"?saved.theme===t.id:tab==="backgrounds"?saved.background===t.id:false;
        const action=tab==="themes"?"selectOrBuyTheme":tab==="backgrounds"?"selectOrBuyBackground":"buyPowerup";
        const preview=tab==="themes"?'<div class="shop-preview" style="background:linear-gradient(135deg,'+t.colors[2]+','+t.colors[1]+')">'+t.colors.map(c=>'<span style="background:'+c+'"></span>').join("")+'</div>':tab==="backgrounds"?'<div class="shop-preview" style="background:'+t.pattern+'"></div>':'<div class="shop-preview bg-sand-200 text-4xl">'+t.icon+'</div>';
        return '<article class="shop-item">'+preview+'<h3 class="font-display font-extrabold text-lg">'+t.name+'</h3><p class="text-xs text-cocoa-800">'+(cosmetic?(owned?"En tu colección":"Desbloqueo permanente"):t.desc+" · Tienes "+(saved.inventory[t.id]||0))+'</p><button '+(active||(!owned&&saved.coins<t.price)?"disabled ":"")+'onclick="'+action+'(\''+t.id+'\')" class="btn-plump btn-plump-amber w-full">'+(active?"Equipado ✓":owned?"Equipar":(saved.coins<t.price?"Faltan "+(t.price-saved.coins)+" 🪙":t.price+" 🪙 · "+(cosmetic?"Desbloquear":"Comprar")))+'</button></article>';
      }).join("");
      addPreviews(tab);document.getElementById("shop-modal").classList.remove("hidden");
    }
    function selectOrBuyBackground(id){
      const item=BACKGROUNDS.find(x=>x.id===id);if(!item)return;
      if(!saved.unlockedBackgrounds.includes(id)){if(!spendCoins(item.price))return;saved.unlockedBackgrounds.push(id);}
      saved.background=id;persist();updateUI();openShopModal();showToast("Fondo aplicado","🎨");
    }

    function buyPowerup(id) {
      const p = POWERUPS.find(x => x.id === id);
      if (!p || !spendCoins(p.price)) return;
      saved.inventory[id] = (saved.inventory[id] || 0) + p.qty;
      persist();
      updateUI();
      openShopModal();
      showToast(`+${p.qty} ${p.name}`, p.icon);
    }

    function selectOrBuyTheme(id) {
      const t = THEMES.find(x => x.id === id);
      if (!t) return;
      const unlocked = saved.unlockedThemes.includes(id);
      if (!unlocked) {
        if (!spendCoins(t.price)) return;
        saved.unlockedThemes.push(id);
      }
      saved.theme = id;
      persist();
      updateUI();
      openShopModal();
      showToast(`Tema "${t.name}" aplicado`, "🎨");
    }

    function setRegion(region) {
      state.region = region;const capitalLink=document.getElementById("capital-mode-link");if(capitalLink)capitalLink.href="/capitales/?region="+encodeURIComponent(region);
      document.querySelectorAll(".region-pill").forEach(btn => {
        if (btn.dataset.region === region) {
          btn.className = "region-pill whitespace-nowrap px-4 py-2 rounded-2xl text-sm font-bold transition-all bg-cocoa-900 text-sand-100 shadow-sm";
        } else {
          btn.className = "region-pill whitespace-nowrap px-4 py-2 rounded-2xl text-sm font-bold transition-all glass-card text-cocoa-800 hover:bg-peach-100";
        }
      });
    }

    // ==================== GAME 1: QUIZ ====================
    function openQuizSetup(mode="quiz") {
      stopGame();gameHud();state.quizSetupCapital=mode==="capital";
      const modal=document.getElementById("quiz-setup-modal"),cap=state.quizSetupCapital;
      if(cap&&CAPITALS.size<COUNTRIES.length){showToast("No se pudieron cargar las capitales. Recarga la página.");return;}
      const total=getFilteredCountries().length, select=modal.querySelector(".setup-count"),custom=modal.querySelector(".setup-custom"),customWrap=modal.querySelector(".setup-custom-wrap"),start=modal.querySelector(".setup-start"),form=modal.querySelector("form");
      modal.querySelector("h2").textContent=cap?"Capitales":"Quiz de banderas";
      modal.querySelector("details").open=false;
      select.replaceChildren();
      for(const n of [10,25,50].filter(n=>n<total))select.add(new Option(n+" preguntas",String(n)));
      select.add(new Option("Todas ("+total+")","all"));
      select.add(new Option("Otra cantidad","custom"));
      select.value=total>10?"10":"all";custom.max=String(total);custom.value="";
      const count=()=>select.value==="all"?total:select.value==="custom"?custom.valueAsNumber:Number(select.value);
      function refresh(){
        const n=count(),valid=Number.isInteger(n)&&n>=1&&n<=total;
        customWrap.hidden=select.value!=="custom";custom.required=select.value==="custom";custom.disabled=select.value!=="custom";
        modal.querySelector(".setup-summary").textContent=(valid?n+(n===1?" pregunta":" preguntas"):"Elige la cantidad")+" · "+settingsSummary();
        start.textContent=valid?"Jugar "+n+(n===1?" pregunta":" preguntas")+" →":"Jugar →";
        start.disabled=!valid;
      }
      bindConfig(modal,refresh);select.onchange=refresh;custom.oninput=refresh;
      form.onsubmit=e=>{e.preventDefault();const n=count();if(Number.isInteger(n)&&n>=1&&n<=total&&form.reportValidity())startQuiz(select.value==="all"?"all":n,false,false,cap);};
      const reviewBtn=document.getElementById("capital-review-btn"),pending=getFilteredCountries().filter(c=>L.capitalReview.includes(c.iso2)).length;
      reviewBtn.hidden=!cap||!pending;reviewBtn.textContent="Repasar errores ("+pending+")";reviewBtn.onclick=()=>startQuiz("all",true,false,true);
      refresh();modal.classList.remove("hidden");start.focus();
    }

    function startQuiz(count,reviewMode=false,daily=false,capitalMode=false) {state.quizCapital=!!capitalMode&&!daily&&!expedition;state.daily=daily;state.dailyDay=dayKey();state.quizRun=(state.quizRun||0)+1;state.practice=state.reviewMode=reviewMode;state.sessionCoins=0;
      closeModal("quiz-setup-modal");
      const filtered = expedition?shuffle(expedition.pool):daily?dailyPool(state.dailyDay):shuffle(reviewMode?(state.quizCapital?getFilteredCountries().filter(c=>L.capitalReview.includes(c.iso2)):COUNTRIES.filter(c=>L.review.includes(c.iso2))):shuffle(getFilteredCountries()));
      state.quizPool = count === "all" ? filtered : filtered.slice(0, Math.min(count, filtered.length));
      state.streak = 0; updateUI();
      state.quizRound = 0;
      state.quizScore = 0;
      document.getElementById("quiz-score").textContent = "0";
      document.getElementById("quiz-total").textContent = state.quizPool.length;
      document.getElementById("quiz-region-badge").textContent = REGION_LABELS[state.region];
      showScreen("quiz");
      beginGame("quiz",daily||reviewMode);nextQuizQuestion();
    }

    function nextQuizQuestion() {
      if(state.screen!=="quiz"||!gameActive)return;
      if (state.quizRound >= state.quizPool.length) {const routeContext=expedition?{id:expedition.id,i:expedition.i}:null;stopGame();gameHud();achievementFinish(state.quizCapital?"capital":"quiz",state.quizScore,state.quizPool.length);if(state.daily){saved.dailyChallenge={day:state.dailyDay,score:state.quizScore};persist();refreshChallenge();}else if(!state.reviewMode)best(state.quizCapital?"capital":"quiz",state.quizScore,state.quizPool.length);
        if (prefs.motion!==false) kuestCelebrate(22);
        document.getElementById("results-title").textContent = state.daily?"¡Desafío diario completado!":state.quizCapital?"¡Capitales completado!":"¡Quiz completado!";
        document.getElementById("results-subtitle").textContent = `Acertaste ${state.quizScore} de ${state.quizPool.length}.`;
        resultDetails(state.quizScore);resultContinuation(routeContext);document.getElementById("results-score").textContent = `${state.quizScore}/${state.quizPool.length}`;
        document.getElementById("results-coins").textContent = `+${state.sessionCoins}`;
        document.getElementById("results-retry-btn").onclick = () => { closeModal("results-modal"); if(state.daily)location.href="/desafio/";else if(currentPage==="expediciones")location.href="/expediciones/";else openQuizSetup(state.quizCapital?"capital":"quiz"); };
        document.getElementById("results-modal").classList.remove("hidden");
        return;
      }

      state.quizLocked = false;state.quizHintUsed=false;document.getElementById("capital-continue").hidden=true;
      state.quizCurrent = state.quizPool[state.quizRound++];
      document.getElementById("quiz-round").textContent = state.quizRound;
      document.getElementById("quiz-progress").style.width = `${(state.quizRound / state.quizPool.length) * 100}%`;
      setFlagImage("quiz-flag-img", state.quizCurrent);
      document.getElementById("quiz-feedback").textContent = "";document.getElementById("quiz-feedback").classList.remove("game-learning-note");
      const cap=state.quizCapital,now=CAPITALS.get(state.quizCurrent.iso2),prompt=document.getElementById("capital-prompt");prompt.hidden=!cap;const capitalRole={nr:"¿Cuál es la sede de gobierno de ",za:"¿Cuál es la capital administrativa de ",sz:"¿Cuál es la capital administrativa de ",bo:"¿Cuál es la capital constitucional de ",lk:"¿Cuál es la capital legislativa de ",ch:"¿Cuál es la ciudad federal de ",nl:"¿Cuál es la capital oficial de "};prompt.textContent=cap?(capitalRole[state.quizCurrent.iso2]||"¿Cuál es la capital de ")+cname(state.quizCurrent)+"?":"";document.getElementById("screen-quiz").classList.toggle("capital-quiz",cap);
      let distractors;if(cap){const used=new Set([now?.capital]);const choices=shuffle(COUNTRIES.filter(c=>c.iso2!==state.quizCurrent.iso2&&CAPITALS.has(c.iso2)));const near=choices.filter(c=>c.region===state.quizCurrent.region),far=choices.filter(c=>c.region!==state.quizCurrent.region);distractors=[];for(const c of [...near,...far]){const city=CAPITALS.get(c.iso2).capital;if(!used.has(city)){used.add(city);distractors.push(c);}if(distractors.length===3)break;}}else {const current=state.quizCurrent,ambiguous=[["td","ro"],["id","mc"]],blocked=new Set(ambiguous.find(g=>g.includes(current.iso2))||[current.iso2]);const pool=shuffle(COUNTRIES.filter(c=>!blocked.has(c.iso2)&&c.iso2!==current.iso2));const near=pool.filter(c=>c.region===current.region),far=pool.filter(c=>c.region!==current.region);distractors=[...near.slice(0,2),...far,...near.slice(2)].slice(0,3);}
      const options = shuffle([state.quizCurrent, ...distractors]);
      const container = document.getElementById("quiz-options");
      container.innerHTML = "";
      options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt-btn w-full py-4 px-5 rounded-3xl glass-card hover:bg-peach-100 border-2 border-peach-200 font-bold text-cocoa-900 text-base shadow-sm transition-all active:scale-[0.98]";
        btn.textContent = cap?(CAPITALS.get(opt.iso2)?.capital||cname(opt)):cname(opt);
        btn.dataset.iso2 = opt.iso2;
        btn.onclick = () => selectQuizOption(btn, opt);
        container.appendChild(btn);
      });
    }


    function learningNote(c){const d=window.GEO_LEARNING?.find(x=>x.id===c?.iso2);return d?d.capital+" · "+d.geo:"";}
    function learningFeedback(id,c,prefix,showCapital=true){const el=document.getElementById(id);if(!el)return;const d=window.GEO_LEARNING?.find(x=>x.id===c?.iso2);if(!d||document.documentElement.lang==="en")return;const note=showCapital?learningNote(c):d.geo;el.textContent=prefix+" "+note;el.classList.add("game-learning-note");state.lastLearning={name:cname(c),note:learningNote(c)};}
    function showLastLearning(){const box=document.getElementById("result-learning-note");if(!box)return;box.hidden=!state.lastLearning;if(state.lastLearning){box.textContent="Para recordar: "+state.lastLearning.name+" · "+state.lastLearning.note;}}
    function selectQuizOption(btn, chosen) {
      if (state.quizLocked||!gameActive||!checkDeadline()) return;
      state.quizLocked = true;const correct=chosen.iso2===state.quizCurrent.iso2;if(!correct||!state.quizHintUsed){if(state.quizCapital)trackCapital(state.quizCurrent,correct);else track(state.quizCurrent,correct);}
      document.querySelectorAll(".quiz-opt-btn").forEach(b=>b.disabled=true);
      if (chosen.iso2 === state.quizCurrent.iso2) {
        btn.className = "quiz-opt-btn w-full py-4 px-5 rounded-3xl bg-emerald-500 border-2 border-emerald-600 font-bold text-white text-base shadow-md scale-[1.02]";
        state.quizScore++;
        if(!state.quizHintUsed){state.streak++;achievementHit();}
        const earned = state.daily||state.quizHintUsed?0:addCoins(10);
        document.getElementById("quiz-score").textContent = state.quizScore;
        document.getElementById("quiz-feedback").innerHTML = `<span class="text-emerald-500">¡Correcto! ${state.daily?"":"+"+earned+" 🪙"}</span>`;
      } else {
        btn.className = "quiz-opt-btn w-full py-4 px-5 rounded-3xl bg-rose-500 border-2 border-rose-600 font-bold text-white text-base shadow-md animate-shake";
        breakStreak();
        document.querySelectorAll(".quiz-opt-btn").forEach(b => {
          if (b.dataset.iso2 === state.quizCurrent.iso2) {
            b.className = "quiz-opt-btn w-full py-4 px-5 rounded-3xl bg-emerald-500/20 border-2 border-emerald-500 font-bold text-emerald-600 text-base";
          }
        });
        document.getElementById("quiz-feedback").innerHTML = `<span class="text-rose-500">${state.quizCapital?(CAPITALS.get(state.quizCurrent.iso2)?.capital||cname(state.quizCurrent)):cname(state.quizCurrent)}</span>`;learningFeedback("quiz-feedback",state.quizCurrent,state.quizCapital?"Respuesta:":"Era "+cname(state.quizCurrent)+".");
      }
      const geo=CAPITALS.get(state.quizCurrent.iso2),feedback=document.getElementById("quiz-feedback");
      if(geo&&document.documentElement.lang!=="en"){
        const message=correct?(state.quizHintUsed?"Acierto con pista":state.daily?"Correcto":"Correcto · "+feedback.textContent.replace("¡Correcto! ","").replace("🪙","monedas")):"Respuesta correcta";
        feedback.textContent=message+" · "+cname(state.quizCurrent)+" · "+geo.capital;
        const line=document.createElement("div");line.className="ku-feedback-detail";
        line.textContent=state.quizCapital?geo.geo:geo.flag;
        feedback.append(line);feedback.classList.add("game-learning-note");
      }
      if(!correct&&loseLife())return;const run=state.quizRun;const advance=()=>{if(state.quizRun===run&&gameActive&&state.quizLocked){document.getElementById("capital-continue").hidden=true;nextQuizQuestion();}};{const next=document.getElementById("capital-continue");next.textContent=state.quizRound>=state.quizPool.length?tr("Ver resultados","See results"):tr("Siguiente pregunta →","Next question →");next.hidden=false;next.onclick=advance;next.focus({preventScroll:true});return;}
    }

    function useQuizHint() {if(state.daily){showToast("El desafío diario no permite pistas.");return;}
      if (state.quizLocked||!gameActive) return;if(state.quizHintUsed){showToast("Ya utilizaste la pista en esta pregunta.");return;}
      if (saved.inventory.fifty > 0) {
        saved.inventory.fifty--;
        persist();
        updateUI();
      } else if (!spendCoins(20)) {
        return;
      }
      state.quizHintUsed=true;const wrong = [...document.querySelectorAll(".quiz-opt-btn")].filter(b => b.dataset.iso2 !== state.quizCurrent.iso2 && !b.disabled);
      shuffle(wrong).slice(0, 2).forEach(b => { b.disabled = true; b.classList.add("opacity-25", "pointer-events-none"); });
      showToast("2 opciones eliminadas", "💡");
    }

    // ==================== WORLD MAP ENGINE (with CDN Fallback) ====================
    const maps = {};
    let worldDataPromise;
    function loadWorldData(){if(!worldDataPromise)worldDataPromise=fetchWorldData().catch(e=>{worldDataPromise=null;throw e;});return worldDataPromise;}
    async function fetchWorldData() {
      if (state.worldTopo) return state.worldTopo;
      const urls = [
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
        "https://unpkg.com/world-atlas@2/countries-110m.json"
      ];
      for (const url of urls) {
        try {
          const res = await fetch(url);
          if (res.ok) {
            state.worldTopo = await res.json();
            return state.worldTopo;
          }
        } catch (e) {}
      }
      throw new Error("No se pudo cargar el atlas mundial.");
    }

    let mapLibrariesPromise;
    function loadMapLibraries() {
      if (!mapLibrariesPromise) mapLibrariesPromise = Promise.all([["https://d3js.org/d3.v7.min.js","d3"],["https://unpkg.com/topojson-client@3","topojson"]].map(([url,key])=>new Promise((resolve,reject)=>{if(window[key])return resolve();const script=document.createElement("script");script.src=url;script.onload=resolve;script.onerror=()=>{script.remove();reject(new Error("No se pudo cargar el mapa. Inténtalo de nuevo."));};document.head.appendChild(script);}))).catch(e=>{mapLibrariesPromise=null;throw e;});
      return mapLibrariesPromise;
    }
    // Tiny-country locations from Natural Earth admin-0 tiny countries (public domain).
    // Cape Verde and Seychelles use the locations of Praia and Victoria respectively.
    const TINY_COUNTRY_POINTS = {"132":[-23.51,14.92],"174":[43.337943,-11.715556],"212":[-61.353676,15.431584],"275":[35.256649,32.101111],"296":[173.135158,1.364258],"308":[-61.676858,12.108371],"336":[12.450447,41.900704],"422":[35.808634,33.874486],"438":[9.539139,47.126776],"442":[6.090256,49.763919],"462":[73.502231,4.186659],"470":[14.438179,35.882081],"480":[57.58566,-20.302275],"492":[7.397135,43.75027],"520":[166.937483,-0.523069],"548":[166.927066,-15.367957],"583":[158.242015,6.885942],"584":[168.728966,7.31346],"585":[134.579241,7.507494],"659":[-62.578066,17.147172],"662":[-60.977964,13.878097],"670":[-61.201711,13.231854],"674":[12.458794,43.940943],"678":[6.617199,0.246807],"690":[55.45,-4.62],"702":[103.81482,1.359364],"776":[-175.235333,-21.158188],"780":[-61.255189,10.436803],"798":[179.203974,-8.499724],"882":[-172.41373,-13.63737],"052":[-59.554306,13.174672],"048":[50.553638,26.069443],"096":[114.567455,4.434669],"028":[-61.785804,17.072942],"020":[1.547698,42.536813]};
    function mapFeatureNum(f) {
      const id = String(f.id ?? "").padStart(3,"0");
      if(COUNTRY_BY_NUM.has(id)||EXCLUDED_NUMS.has(id)) return id;
      return ({France:"250",Norway:"578",Palestine:"275","West Bank":"275",Gaza:"275"})[f.properties?.name]||id;
    }
    function playableMapFeatures(features) {
      const normalized=features.map(f=>({...f,id:mapFeatureNum(f)}));
      return normalized.concat(Object.entries(TINY_COUNTRY_POINTS).map(([id,coordinates])=>({type:"Feature",id,properties:{marker:true},geometry:{type:"Point",coordinates}})));
    }
    function initMapRetry(container,key) {
      container.innerHTML='<div class="w-full h-full flex flex-col gap-3 items-center justify-center p-4 text-center"><p role="alert">No se pudo cargar el mapa. Comprueba tu conexión.</p><button type="button" class="btn-plump btn-plump-amber">Reintentar</button></div>';
      container.querySelector("button").onclick=()=>key==="dragmap"?startDragMap(state.practice):startMapType();
    }
    async function initMap(key, containerId, onCountryClick) {
      const container = document.getElementById(containerId);
      const tokenAtLoad=gameToken;
      delete maps[key];
      container.innerHTML = `<div class="w-full h-full flex items-center justify-center text-sm font-bold text-cocoa-800">Cargando mapa mundial...</div>`;
      try {
        const [, topo] = await Promise.all([loadMapLibraries(), loadWorldData()]);
        if(tokenAtLoad!==gameToken||state.screen!==key)return false;
        const countriesGeo = topojson.feature(topo, topo.objects.countries);
        const width = 960, height = 500;
        container.innerHTML = "";
        const svg = d3.select(container).append("svg")
          .attr("viewBox", `0 0 ${width} ${height}`)
          .attr("preserveAspectRatio", "xMidYMid meet")
          .attr("class", "world-svg");

        atlasPaint(svg,saved.mapStyle||"theme");
        const g = svg.append("g");
        const projection = d3.geoNaturalEarth1().fitSize([width - 24, height - 24], countriesGeo);
        const path = d3.geoPath(projection);
        const markerPath=d3.geoPath(projection);
        const markerRadius=()=>Math.min(18,Math.max(4.5,6*width/Math.max(320,svg.node().clientWidth||width)));
        const features=playableMapFeatures(countriesGeo.features);
        const usable=new Set(features.filter(f=>COUNTRY_BY_NUM.has(f.id)&&f.geometry).map(f=>f.id));
        const zoom = d3.zoom().scaleExtent([1, 32]).on("zoom", (e) => {
          g.attr("transform", e.transform);
          markerPath.pointRadius(markerRadius()/e.transform.k);
          g.selectAll('.country-marker').attr('d',markerPath);
        });
        svg.call(zoom);
        markerPath.pointRadius(markerRadius());

        const paths = g.selectAll("path")
          .data(features)
          .enter()
          .append("path")
          .attr("d", d=>d.properties?.marker?markerPath(d):path(d))
          .attr("class", d => {
            const num = String(d.id).padStart(3, "0");
            return !COUNTRY_BY_NUM.has(num)||EXCLUDED_NUMS.has(num) ? "country-path country-excluded" : d.properties?.marker ? "country-path country-marker" : "country-path";
          })
          .attr("vector-effect",d=>d.properties?.marker?"non-scaling-stroke":null)
          .style("stroke",d=>d.properties?.marker?"#596a70":null)
          .style("stroke-width",d=>d.properties?.marker?"1.1px":null)
          .attr("data-num", d => String(d.id).padStart(3, "0"))
          .on("click", function (e, d) {
            const num = String(d.id).padStart(3, "0");
            if (EXCLUDED_NUMS.has(num)||!COUNTRY_BY_NUM.has(num)) return;
            if (onCountryClick) onCountryClick(num, d, this);
          });

        maps[key] = { svg, g, zoom, path, paths, features, usable, width, height };
        return true;
      } catch (err) {
        if(tokenAtLoad===gameToken&&state.screen===key)initMapRetry(container,key);
        return false;
      }
    }

    function zoomMapBy(key, factor) {
      if (maps[key]) maps[key].svg.transition().duration(280).call(maps[key].zoom.scaleBy, factor);
    }
    function resetMapView(key) {
      if (maps[key]) maps[key].svg.transition().duration(450).call(maps[key].zoom.transform, d3.zoomIdentity);
    }
    function focusOnCountry(key, numId, highlightClass) {
      const m = maps[key];
      if (!m) return;
      const matching=m.features.filter(f=>String(f.id).padStart(3,"0")===numId);
      const feature=matching.find(f=>f.properties?.marker)||matching[0];
      if (!feature) return;
      const [[x0, y0], [x1, y1]] = m.path.bounds(feature);
      const dx = Math.max(10, x1 - x0), dy = Math.max(10, y1 - y0);
      const x = (x0 + x1) / 2, y = (y0 + y1) / 2;
      const scale = Math.max(1.5, Math.min(feature.properties?.marker?16:8, 0.5 / Math.max(dx / m.width, dy / m.height)));
      m.svg.transition().duration(650).call(
        m.zoom.transform,
        d3.zoomIdentity.translate(m.width / 2 - scale * x, m.height / 2 - scale * y).scale(scale)
      );
      if (highlightClass) {
        m.paths.filter(d => String(d.id).padStart(3, "0") === numId).classed(highlightClass, true);
      }
    }

    // ==================== GAME 2: MAPA Y ESCRITURA ====================
    async function startMapType() {stopGame();state.daily=false;state.practice=false;state.sessionCoins=0;
      state.streak = 0; updateUI();
      showScreen("maptype");
      state.mapTypeCurrent=null;state.mapTypePool = shuffle(getFilteredCountries());
      state.mapTypeFound = new Set();
      document.getElementById("maptype-total").textContent = state.mapTypePool.length;
      updateMapTypeStats();
      const token=gameToken;const ready=await initMap("maptype", "maptype-svg-container", null);
      if(!ready||token!==gameToken||state.screen!=="maptype")return;
      state.mapTypePool=state.mapTypePool.filter(c=>maps.maptype.usable.has(c.num));
      document.getElementById("maptype-total").textContent=state.mapTypePool.length;updateMapTypeStats();
      if(!state.mapTypePool.length){initMapRetry(document.getElementById("maptype-svg-container"),"maptype");return;}
      beginGame("map");nextMapTypeCountry();
    }

    function updateMapTypeStats() {
      const found = state.mapTypeFound.size;
      const total = state.mapTypePool.length || 1;
      document.getElementById("maptype-count").textContent = found;
      document.getElementById("maptype-percent").textContent = Math.round((found / total) * 100);
    }

    function nextMapTypeCountry() {
      const remaining = state.mapTypePool.filter(c => !state.mapTypeFound.has(c.num));
      if (!remaining.length) {
        state.mapTypeCurrent=null;best("map",state.mapTypeFound.size,state.mapTypePool.length);finish("map",state.mapTypeFound.size,state.mapTypePool.length);
        return;
      }
      state.mapTypeCurrent = remaining[0];
      setFlagImage("maptype-flag-img", state.mapTypeCurrent);
      document.getElementById("maptype-input").value = "";
      document.getElementById("maptype-feedback").textContent = `Región: ${REGION_LABELS[state.mapTypeCurrent.region]}`;
    }

    function checkMapTypeAnswer() {
      if (!gameActive||!checkDeadline()||!state.mapTypeCurrent) return;
      const inputEl = document.getElementById("maptype-input");
      const val = normalizeText(inputEl.value);
      if (!val) return;
      const valid = [cname(state.mapTypeCurrent),state.mapTypeCurrent.name, ...(state.mapTypeCurrent.aliases || [])].map(normalizeText);
      track(state.mapTypeCurrent,valid.includes(val));
      if (valid.includes(val)) {
        const justFound = state.mapTypeCurrent;
        state.mapTypeFound.add(justFound.num);
        state.streak++;achievementHit();
        const earned = addCoins(15);
        updateMapTypeStats();
        showToast(`¡${cname(justFound)}! +${earned} 🪙`, "🌍");

        // Highlight & smoothly zoom/pan to the newly found country
        if (maps["maptype"]) {
          maps["maptype"].paths.classed("country-just-found", false);
          maps["maptype"].paths.filter(d => String(d.id).padStart(3, "0") === justFound.num)
            .classed("country-hint", false)
            .classed("country-found", true)
            .classed("country-just-found", true);
        }
        focusOnCountry("maptype", justFound.num, "country-found");

        // Show floating country name badge on the map
        const banner = document.getElementById("maptype-found-banner");
        const bannerName = document.getElementById("maptype-found-banner-name");
        if (banner && bannerName) {
          bannerName.textContent = cname(justFound);
          banner.classList.remove("hidden");
          clearTimeout(window._foundBannerTimer);
          window._foundBannerTimer = setTimeout(() => banner.classList.add("hidden"), 3200);
        }

        nextMapTypeCountry();
      } else {
        inputEl.classList.add("animate-shake", "border-rose-400");
        breakStreak();
        document.getElementById("maptype-feedback").innerHTML = `<span class="text-rose-500">Incorrecto, sigue intentando.</span>`;learningFeedback("maptype-feedback",state.mapTypeCurrent,"Pista:",false);if(loseLife())return;
        setTimeout(() => inputEl.classList.remove("animate-shake", "border-rose-400"), 400);
      }
    }

    function useMapTypeHintLetter() {
      if (!state.mapTypeCurrent) return;
      if (saved.inventory.hints > 0) {
        saved.inventory.hints--;
        persist();
        updateUI();
      } else if (!spendCoins(25)) {
        return;
      }
      document.getElementById("maptype-feedback").innerHTML = `<span class="text-mango-600">Empieza por "${cname(state.mapTypeCurrent)[0]}" (${cname(state.mapTypeCurrent).length} letras)</span>`;
    }

    function useMapTypeHintLocate() {
      if (!state.mapTypeCurrent) return;
      if (saved.inventory.hints > 0) {
        saved.inventory.hints--;
        persist();
        updateUI();
      } else if (!spendCoins(35)) {
        return;
      }
      focusOnCountry("maptype", state.mapTypeCurrent.num, "country-hint");
      showToast("País iluminado en el mapa", "📍");
    }

    function skipMapTypeCountry() {
      if (!gameActive||!checkDeadline()||!state.mapTypeCurrent) return;
      state.mapTypePool=state.mapTypePool.filter(c=>c.num!==state.mapTypeCurrent.num).concat(state.mapTypeCurrent);
      breakStreak();if(loseLife())return;
      nextMapTypeCountry();
    }
    document.getElementById("maptype-input").addEventListener("keydown", e => { if (e.key === "Enter") checkMapTypeAnswer(); });

    // ==================== GAME 3: ARRASTRA AL MAPA ====================
    async function startDragMap(practice=false) {stopGame();state.daily=false;state.practice=practice;state.sessionCoins=0;
      state.streak = 0; updateUI();
      showScreen("dragmap");
      state.dragCurrent=null;state.dragPool = shuffle(getFilteredCountries());
      state.dragFound = new Set();
      state.dragLives = practice?Infinity:Number(prefs.difficulty)||3;
      state.dragScore = 0;
      updateDragHUD();
      const token=gameToken;const ready=await initMap("dragmap", "dragmap-svg-container", (numId, d, pathEl) => checkDragDrop(numId, pathEl));
      if(!ready||token!==gameToken||state.screen!=="dragmap")return;
      state.dragPool=state.dragPool.filter(c=>maps.dragmap.usable.has(c.num));
      if(!state.dragPool.length){initMapRetry(document.getElementById("dragmap-svg-container"),"dragmap");return;}
      beginGame("drag",practice);nextDragCountry();
    }

    function updateDragHUD() {
      document.getElementById("drag-found-count").textContent = state.dragScore;
      document.getElementById("drag-lives").textContent = state.practice?"∞":("❤️".repeat(Math.max(0,state.dragLives))||"💔");
    }

    function nextDragCountry() {
      const remaining = state.dragPool.filter(c => !state.dragFound.has(c.num));
      if (!remaining.length) {
        state.dragCurrent=null;if(!state.practice)best("drag",state.dragScore,state.dragPool.length);finish("drag",state.dragScore,state.dragPool.length);
        return;
      }
      state.dragCurrent = remaining[0];
      setFlagImage("drag-flag-img", state.dragCurrent);
      document.getElementById("drag-region-label").textContent = REGION_LABELS[state.dragCurrent.region];
      document.getElementById("drag-feedback").textContent = tr("Arrastra la bandera o toca su país. Los círculos representan países pequeños; amplía para distinguirlos.","Drag or tap the country. Circles represent small countries; zoom in to distinguish them.");
    }

    function checkDragDrop(targetNumId, pathEl) {
      if (!gameActive || !checkDeadline() || !state.dragCurrent || EXCLUDED_NUMS.has(targetNumId)) return;
      track(state.dragCurrent,targetNumId===state.dragCurrent.num);
      if (targetNumId === state.dragCurrent.num) {
        state.dragFound.add(targetNumId);
        state.dragScore++;
        state.streak++;achievementHit();
        const earned = addCoins(25);
        updateDragHUD();
        showToast(`¡${cname(state.dragCurrent)}! +${earned} 🪙`, "📍");
        maps.dragmap.paths.filter(d=>d.id===targetNumId).classed("country-hint", false).classed("country-found", true);
        nextDragCountry();
      } else {
        const wrong = COUNTRY_BY_NUM.get(targetNumId);
        breakStreak();learningFeedback("drag-feedback",state.dragCurrent,"Pista:",false);
        if(!state.practice){state.dragLives--;if(loseLife()){updateDragHUD();return;}}
        updateDragHUD();
        d3.select(pathEl).classed("country-wrong", true);
        setTimeout(() => d3.select(pathEl).classed("country-wrong", false), 450);
        document.getElementById("drag-feedback").innerHTML = `<span class="text-rose-500">Ese es ${wrong ? cname(wrong) : "otro territorio"}.</span>`;learningFeedback("drag-feedback",state.dragCurrent,"Pista:",false);
        if (state.dragLives <= 0) {state.dragCurrent=null;best("drag",state.dragScore,state.dragPool.length);
          document.getElementById("results-title").textContent = "Sin vidas";
          document.getElementById("results-subtitle").textContent = `Colocaste ${state.dragScore} banderas.`;
          document.getElementById("results-score").textContent = state.dragScore;
          document.getElementById("results-coins").textContent = `+${state.sessionCoins}`;
          document.getElementById("results-retry-btn").onclick = () => { closeModal("results-modal"); startDragMap(); };
          document.getElementById("results-modal").classList.remove("hidden");
        }
      }
    }

    function useDragHint() {
      if (!state.dragCurrent) return;
      if (saved.inventory.hints > 0) {
        saved.inventory.hints--;
        persist();
        updateUI();
      } else if (!spendCoins(35)) {
        return;
      }
      focusOnCountry("dragmap", state.dragCurrent.num, "country-hint");
      showToast("Zona iluminada en el mapa", "📍");
    }

    function skipDragCountry() {
      if (!gameActive||!checkDeadline()||!state.dragCurrent) return;
      breakStreak();if(!state.practice){state.dragLives--;updateDragHUD();if(loseLife())return;}
      state.dragPool=state.dragPool.filter(c=>c.num!==state.dragCurrent.num).concat(state.dragCurrent);
      nextDragCountry();
    }

    // Pointer Drag & Drop (Mouse + Touch)
    (function setupStickerDrag() {
      const sticker = document.getElementById("drag-sticker");
      let isDragging = false, clone = null, lastHovered = null;
      sticker.addEventListener("pointerdown", e => {
        if (!state.dragCurrent||!gameActive) return;
        isDragging = true;
        clone = sticker.cloneNode(true);
        clone.classList.add("sticker-floating");
        clone.style.width = `${sticker.offsetWidth}px`;
        clone.style.left = `${e.clientX}px`;
        clone.style.top = `${e.clientY}px`;
        document.body.appendChild(clone);
        sticker.style.opacity = "0.35";
        sticker.setPointerCapture(e.pointerId);
      });
      window.addEventListener("pointermove", e => {
        if (!isDragging || !clone) return;
        clone.style.left = `${e.clientX}px`;
        clone.style.top = `${e.clientY}px`;
        const el = document.elementFromPoint(e.clientX, e.clientY);
        if (lastHovered && lastHovered !== el) lastHovered.classList.remove("country-drag-over");
        if (el && el.classList && el.classList.contains("country-path") && !el.classList.contains("country-excluded")) {
          el.classList.add("country-drag-over");
          lastHovered = el;
        } else {
          lastHovered = null;
        }
      });
      window.addEventListener("pointercancel",()=>{if(!isDragging)return;isDragging=false;sticker.style.opacity="1";clone?.remove();clone=null;lastHovered?.classList.remove("country-drag-over");lastHovered=null;});
      window.addEventListener("pointerup", e => {
        if (!isDragging) return;
        isDragging = false;
        sticker.style.opacity = "1";
        if (clone) { clone.remove(); clone = null; }
        if(lastHovered)lastHovered.classList.remove("country-drag-over");
        lastHovered=null;
        const target=document.elementFromPoint(e.clientX,e.clientY);
        if(target?.classList.contains("country-path")&&!target.classList.contains("country-excluded"))checkDragDrop(target.getAttribute("data-num"),target);
      });
    })();

    function trackCapital(c,ok){const id=c.iso2;if(!state.practice){const d=L.capitals[id]||{correct:0,wrong:0};d[ok?"correct":"wrong"]++;L.capitals[id]=d;L[ok?"correct":"wrong"]++;}if(ok)L.capitalReview=L.capitalReview.filter(x=>x!==id);else if(!L.capitalReview.includes(id))L.capitalReview.push(id);persist();}
    function track(c,ok){const d=L.countries[c.iso2]||{correct:0,wrong:0};d[ok?"correct":"wrong"]++;L.countries[c.iso2]=d;L[ok?"correct":"wrong"]++;if(ok)L.review=L.review.filter(x=>x!==c.iso2);else if(!L.review.includes(c.iso2))L.review.push(c.iso2);persist();}
    function best(mode,n,total){const k=state.region+":"+mode+":"+total;L.records[k]=Math.max(L.records[k]||0,n);persist();}
    function review(){if(!L.review.length){showToast(tr("Sin errores pendientes","No mistakes to review"));return;}startQuiz("all",true);}
    function finish(mode,n,total){stopGame();gameHud();achievementFinish(mode,n,total);document.getElementById("results-title").textContent=tr("¡Mapa completado!","Map completed!");document.getElementById("results-subtitle").textContent="";resultDetails(n);document.getElementById("results-score").textContent=n+"/"+total;document.getElementById("results-coins").textContent="+"+state.sessionCoins;const p=state.practice;document.getElementById("results-retry-btn").onclick=()=>{closeModal("results-modal");p?startDragMap(true):openGameSetup(mode);};document.getElementById("results-modal").classList.remove("hidden");}
    function progress(){const mastered=c=>(L.countries[c.iso2]?.correct||0)>=2&&!L.review.includes(c.iso2);const total=L.correct+L.wrong;document.getElementById("progress-data").innerHTML=emblemCollectionMarkup()+'<div class="grid grid-cols-2 gap-3 mb-4">'+[[tr("Aciertos","Correct"),L.correct],[tr("Precisión","Accuracy"),total?Math.round(100*L.correct/total)+"%":"—"],[tr("Dominados","Mastered"),COUNTRIES.filter(mastered).length+"/"+COUNTRIES.length],[tr("Para repasar","To review"),L.review.length]].map(([k,v])=>'<div class="glass-card rounded-3xl p-4">'+k+'<strong class="block text-2xl">'+v+'</strong></div>').join("")+'</div>'+Object.keys(REGION_LABELS).map(region=>{const pool=region==="all"?COUNTRIES:COUNTRIES.filter(c=>c.region===region),n=pool.filter(mastered).length;return '<div class="glass-card rounded-3xl p-4 mb-2"><strong>'+REGION_LABELS[region]+' '+(n===pool.length?"🏅":"")+'</strong><span class="float-right">'+n+'/'+pool.length+'</span><div class="h-2 bg-sand-200 rounded-full mt-2"><div class="h-2 bg-mango-500 rounded-full" style="width:'+100*n/pool.length+'%"></div></div><p class="text-xs mt-2">'+Object.entries(L.records).filter(([k])=>k.startsWith(region+":")).map(([k,v])=>{const [,m,t]=k.split(":");return ({quiz:tr("Banderas","Flags"),map:tr("Escritura","Typing"),drag:tr("Mapa","Map"),capital:"Capitales"}[m])+": "+v+"/"+t;}).join(" · ")+'</p></div>';}).join("")+'<div class="glass-card rounded-3xl p-4 mb-2"><strong>Capitales dominadas</strong><span class="float-right">'+COUNTRIES.filter(c=>(L.capitals[c.iso2]?.correct||0)>=2&&!L.capitalReview.includes(c.iso2)).length+'/'+COUNTRIES.length+'</span><p class="text-xs mt-2">'+L.capitalReview.length+' capitales para repasar</p><button class="btn-plump btn-plump-sand w-full mt-2" onclick="closeModal(\'progress-modal\');setRegion(\'all\');openQuizSetup(\'capital\')">Practicar capitales</button></div><p class="text-xs">'+tr("Insignia: dos aciertos por país y ningún error pendiente. Datos locales.","Badge: two correct answers per country and no outstanding mistakes. Local data.")+'</p>';document.getElementById("progress-modal").classList.remove("hidden");}
    async function shareCard(){const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1080;const c=canvas.getContext("2d");const g=c.createLinearGradient(0,0,1080,1080);g.addColorStop(0,"#153b2a");g.addColorStop(1,"#497b50");c.fillStyle=g;c.fillRect(0,0,1080,1080);function panel(x,y,w,h,r,fill){c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();}function label(t,x,y,size,color,weight=700){c.fillStyle=color;c.font=weight+" "+size+"px system-ui";c.textAlign="center";c.fillText(t,x,y);}c.strokeStyle="#ffffff25";c.lineWidth=2;for(let i=0;i<8;i++){c.beginPath();c.arc(950,100,100+i*55,0,Math.PI*2);c.stroke();}panel(52,52,976,976,64,"#e7c77f");panel(65,65,950,950,54,"#fffaf0");panel(100,100,880,180,36,"#e4eddd");panel(144,144,90,90,25,"#28563d");label("G",189,210,65,"#fff9eb",900);label("GeoKuest",570,185,66,"#28563d",900);label(tr("EXPLORA EL MUNDO","EXPLORE THE WORLD"),570,231,22,"#56705b",800);label(tr("RESULTADO DE PARTIDA","GAME RESULT"),540,351,29,"#6b795f",800);const gold=c.createLinearGradient(0,380,0,690);gold.addColorStop(0,"#ffe7a2");gold.addColorStop(1,"#eeb64e");panel(180,390,720,285,48,gold);label("✦",240,460,48,"#98641e");label("✦",840,460,48,"#98641e");label(document.getElementById("results-score").textContent,540,580,132,"#284b36",900);label(tr("PUNTUACIÓN","SCORE"),540,638,25,"#75521e",800);panel(180,710,720,110,30,"#e4eddd");label(REGION_LABELS[state.region]||"",540,779,43,"#28563d",800);label(tr("¿Puedes superarme?","Can you beat me?"),540,900,42,"#28563d",800);label("geokuest.pages.dev",540,955,27,"#627763",600);const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));if(!blob)return;const file=new File([blob],"geokuest-result.png",{type:"image/png"});if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:"GeoKuest"});return;}catch(e){if(e.name==="AbortError")return;}}const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
    async function shareScore(){const text=tr("Mi resultado en GeoKuest: ","My GeoKuest score: ")+document.getElementById("results-score").textContent+" https://geokuest.pages.dev/";try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);showToast(tr("Copiado","Copied"));}}catch(e){if(e.name!=="AbortError")window.prompt("Copy",text);}}
    if(en){document.documentElement.lang="en";document.title="GeoKuest — Free geography games";document.getElementById("lang-link").href="/";document.getElementById("lang-link").textContent="Español";Object.assign(REGION_LABELS,{all:"Worldwide",Europe:"Europe",Americas:"Americas",Africa:"Africa",Oceania:"Oceania"});const d={"Adivina las banderas del":"Guess the flags of the","mundo":"world","banderas del mundo":"world flags","Elige un modo, acumula monedas y desbloquea temas.":"Choose a mode, earn coins and unlock themes.","Todo el mundo":"Worldwide","Europa":"Europe","América":"Americas","África":"Africa","Oceanía":"Oceania","Tienda":"Shop","Temas":"Themes","Fondos":"Backgrounds","Ayudas":"Hints","Quiz de Banderas":"Flag Quiz","Quiz de banderas":"Flag Quiz","Mapa y Escritura":"Map & Typing","Arrastra al Mapa":"Drag to Map","Jugar":"Play","Jugar de nuevo":"Play again","Volver al inicio":"Back home","Puntuación":"Score","Monedas":"Coins","¡Quiz completado!":"Quiz completed!","Sin vidas":"Out of lives","Pista":"Hint","Saltar":"Skip","Inicio":"Home","Reclamar recompensa diaria (+50 🪙)":"Claim daily reward (+50 🪙)"};Object.assign(d,{"1 bandera y 4 opciones. Elige 10, 25, 50 o todas las banderas.":"1 flag and 4 choices. Pick 10, 25, 50 or all flags.","Escribe el país en español y pinta el mapa mundial de verde.":"Type the country name and fill the world map.","Arrastra la bandera sobre el mapa o toca su territorio correcto.":"Drag the flag onto the map or tap the correct country.","+10 🪙 por acierto":"+10 🪙 per correct answer","+15 🪙 por acierto":"+15 🪙 per correct answer","+25 🪙 por acierto":"+25 🪙 per correct answer","Selecciona cuántas banderas quieres jugar:":"Choose how many flags to play:","10 banderas":"10 flags","25 banderas":"25 flags","50 banderas":"50 flags","¡Todas!":"All flags!","Cancelar":"Cancel","← Inicio":"← Home","Aciertos:":"Correct:","Mundo":"World","🌍 Ver todo el mapa":"🌍 View full map","Comprobar":"Check","Con o sin tildes.":"Accents are optional.","🔤 Letra":"🔤 Letter","📍 Ubicar":"📍 Locate","Saltar →":"Skip →","aciertos":"correct","🌍 Ver todo":"🌍 View all","Arrastra o toca su país":"Drag or tap its country","Región:":"Region:","Suelta la bandera encima del territorio.":"Drop the flag onto its territory.","📍 Iluminar":"📍 Highlight","— Aprende geografía jugando.":"— Learn geography by playing.","Q&A / Ayuda":"Q&A / Help","Legal y Privacidad":"Legal & Privacy","Tienda GeoKuest":"GeoKuest Shop","Personaliza tu aventura.":"Customize your adventure.","Tus monedas":"Your coins","🎨 Temas":"🎨 Themes","▧ Fondos":"▧ Backgrounds","💡 Ayudas":"💡 Hints","Mapa / Map":"Map","Tema / Theme":"Theme","Contraste / Contrast":"High contrast","Monedas virtuales ganadas jugando. Sin dinero real.":"Virtual coins earned by playing. No real money.","❓ Preguntas Frecuentes":"❓ Frequently asked questions","¿GeoKuest es gratis?":"Is GeoKuest free?","Sí. Todos los modos de juego y el contenido educativo son gratuitos. La web puede mostrar publicidad discreta para ayudar a mantener el proyecto.":"Yes. All game modes and educational content are free. The site may display discreet advertising to support the project.","¿Se guarda mi progreso?":"Is my progress saved?","Las monedas, el tema y los datos de juego se guardan localmente en este dispositivo mediante el almacenamiento del navegador. Si cambias de dispositivo o navegador, el progreso puede no transferirse.":"Coins, themes and game data are stored locally in your browser. Progress may not transfer to another browser or device.","¿Cómo se consiguen y gastan las monedas?":"How do I earn and spend coins?","¿Por qué no aparece un territorio concreto?":"Why is a particular territory missing?","⚖️ Aviso Legal y Privacidad":"⚖️ Legal notice and privacy","1. Aviso Legal":"1. Legal notice","2. Política de Privacidad":"2. Privacy policy","3. Cookies y Publicidad":"3. Cookies and advertising","¡Terminado!":"Finished!","Recompensa diaria reclamada ✓":"Daily reward claimed ✓","¡Escudo de Racha activado!":"Streak shield activated!","Fondo aplicado":"Background applied","2 opciones eliminadas":"2 choices removed","País iluminado en el mapa":"Country highlighted on the map","Zona iluminada en el mapa":"Area highlighted on the map","Arrastra la bandera o toca su país en el mapa.":"Drag the flag or tap its country on the map.","Incorrecto, sigue intentando.":"Incorrect, try again.","En tu colección":"In your collection","Desbloqueo permanente":"Permanent unlock","Equipado ✓":"Equipped ✓","Equipar":"Equip","Desbloquear":"Unlock","Comprar":"Buy"});document.getElementById("maptype-input").placeholder="Type the country name...";function translate(n){if(n.nodeType===3){const v=n.nodeValue.trim();if(d[v]&&d[v]!==v)n.nodeValue=n.nodeValue.replace(v,d[v]);else {const w=v.replace(/^Tienes (\d+)/,"You have $1").replace(/^Faltan (\d+)/,"Need $1 more").replace(/ · Desbloquear$/," · Unlock").replace(/ · Comprar$/," · Buy").replace(/^Acertaste (\d+) de (\d+)\.$/,"You got $1 of $2 correct.").replace(/^Colocaste (\d+) banderas\.$/,"You placed $1 flags.").replace(/^¡Correcto!/,"Correct!").replace(/^Era /,"It was ").replace(/^Región: /,"Region: ");if(w!==v)n.nodeValue=n.nodeValue.replace(v,w);}}else if(n.nodeType===1&&!["SCRIPT","STYLE"].includes(n.tagName)){if(n.dataset.en){if(n.textContent!==n.dataset.en)n.textContent=n.dataset.en;}else Array.from(n.childNodes).forEach(translate);}}translate(document.body);new MutationObserver(ms=>ms.forEach(m=>{if(m.type==="characterData")translate(m.target);else m.addedNodes.forEach(translate);})).observe(document.body,{subtree:true,childList:true,characterData:true});}
    function closeNav(){document.getElementById("main-menu").open=false;}
    document.addEventListener("click",e=>{if(!e.target.closest("#main-menu"))closeNav();});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeNav();});
    function pageUrl(p){return (en?"/en/":"/")+(p?p+"/":"");}
    const currentPage=location.pathname.replace(/^\/en(?=\/)/,"").split("/").filter(Boolean)[0]||"";
    document.querySelectorAll("[data-page]").forEach(a=>a.href=pageUrl(a.dataset.page));
    function mountPage(){const ids={tienda:"shop-modal",progreso:"progress-modal",ayuda:"faq-modal"};if(ids[currentPage]){const el=document.getElementById(ids[currentPage]);document.getElementById("screen-home").classList.add("hidden");el.classList.add("standalone-panel");document.querySelector("main").append(el);const close=el.querySelector('button[onclick^="closeModal"]');if(close){close.textContent="←";close.onclick=()=>location.href=pageUrl("");}if(currentPage==="tienda")openShopModal();if(currentPage==="progreso")progress();if(currentPage==="ayuda")openFaqModal();}else if(["practica","ajustes"].includes(currentPage)){document.getElementById("screen-home").classList.add("hidden");const el=document.createElement("section");el.className="standalone-content glass-card rounded-4xl";el.innerHTML=currentPage==="practica"?'<h1>'+tr("Práctica","Practice")+'</h1><p>'+tr("Aprende a tu ritmo.","Learn at your own pace.")+'</p><button class="btn-plump btn-plump-amber" onclick="review()">'+tr("Repasar errores","Review mistakes")+' ('+L.review.length+')</button><button class="btn-plump btn-plump-sand" onclick="startDragMap(true)">'+tr("Mapa sin vidas","Unlimited map practice")+'</button>':'<h1>'+tr("Ajustes","Settings")+'</h1><p>'+tr("Personalización","Customization")+'</p><a class="btn-plump btn-plump-amber" href="'+pageUrl("tienda")+'">'+tr("Temas y mapas","Themes and maps")+'</a>';document.querySelector("main").append(el);}}
    function dayKey(){return new Date().toISOString().slice(0,10);}
    function dailyPool(day){let seed=2166136261;for(const ch of day)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;const pool=[...COUNTRIES].sort((a,b)=>a.iso2<b.iso2?-1:a.iso2>b.iso2?1:0);for(let i=pool.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[pool[i],pool[j]]=[pool[j],pool[i]];}return pool.slice(0,10);}
    function refreshChallenge(){const d=saved.dailyChallenge,done=d?.day===dayKey();const status=document.getElementById("challenge-status"),card=document.getElementById("daily-challenge");if(status)status.textContent=done?"Completado hoy · "+d.score+"/10":"10 banderas · Un reto nuevo cada día";if(card){card.classList.toggle("is-completed",done);const cta=card.querySelector(".btn-plump");if(cta)cta.textContent=done?"Ver resultado →":"Jugar →";}}
    function startDaily(){if(saved.dailyChallenge?.day===dayKey()){showToast("Ya completaste el reto de hoy.");return;}state.region="all";startQuiz(10,false,true);}
    function mountDaily(){if(currentPage!=="desafio")return;document.getElementById("screen-home").classList.add("hidden");const el=document.createElement("section");el.className="standalone-content glass-card rounded-4xl";const done=saved.dailyChallenge?.day===dayKey();el.innerHTML='<h1>Desafío diario</h1><p>10 banderas iguales para todos. Sin pistas. Nuevo reto a las 00:00 UTC.</p>'+(done?'<strong>Tu resultado de hoy: '+saved.dailyChallenge.score+'/10</strong><p>Vuelve mañana.</p>':'<button class="btn-plump btn-plump-amber" onclick="startDaily()">Empezar desafío →</button>')+'<a href="/">Volver al inicio</a>';document.querySelector("main").append(el);}
 
const A=saved.achievements ||= {streak:0,unlocked:{},runs:{},days:[],perfect:0,completed:0};
A.unlocked ||= {}; A.runs ||= {}; A.days ||= [];
function achievementDefs(){
const defs=[];
const add=(id,group,name,desc,icon,tier,value,target)=>defs.push({id,group,name,desc,icon,tier,value,target});
[5,10,25,50,75,100,150,195].forEach((n,i)=>add("streak"+n,"Rachas",["En marcha","Imparable","En llamas","Sin frenos","Gran racha","Centenario","Leyenda","Racha mundial"][i],n+" aciertos consecutivos","flame",i,A.streak||0,n));
[10,50,100,250,500,1000,2500,5000].forEach((n,i)=>add("xp"+n,"Experiencia",["Primeros pasos","Aprendiz","Viajero","Explorador","Cartógrafo","Veterano","Erudito","Maestro mundial"][i],n+" respuestas correctas acumuladas","star",i,L.correct||0,n));
Object.keys(REGION_LABELS).filter(r=>r!=="all").forEach((r,i)=>add("region"+r,"Exploración",REGION_LABELS[r]+" conquistada","Acierta todos los países de esta región en un quiz","globe",i+2,A.runs["quiz:"+r]||0,1));
[["quiz","Vuelta al mundo","Acierta todas las banderas del mundo en una partida"],["map","Atlas completo","Escribe todos los países del mundo en una partida"],["drag","Mapa del mundo completo","Ubica todos los países del mundo en una partida"]].forEach(([m,n,d])=>add("world"+m,"Especiales",n,d,"globe",7,A.runs[m+":all"]||0,1));
[1,5,10,25,50].forEach((n,i)=>add("perfect"+n,"Especiales",["Precisión","Sin errores","Perfeccionista","Maestría","50 partidas perfectas"][i],n+" quizzes perfectos de al menos 10 preguntas","diamond",i+1,A.perfect||0,n));
[1,3,7,15,30].forEach((n,i)=>add("daily"+n,"Especiales",["El primer reto","Constancia","Una semana de retos","Quince desafíos","Treinta desafíos"][i],n+" desafíos diarios completados en días distintos","calendar",i+1,A.days.length,n));
add("dailyperfect","Especiales","Día perfecto","Consigue 10/10 en un desafío diario","diamond",5,A.runs.dailyPerfect||0,1);
[25,50,100,150,195].forEach((n,i)=>add("known"+n,"Exploración","Pasaporte "+n,"Acierta "+n+" países distintos al menos una vez","globe",i+1,COUNTRIES.filter(c=>(L.countries[c.iso2]?.correct||0)>0).length,n));
return defs;}
function checkAchievements(notify=true){const fresh=[];for(const d of achievementDefs())if(d.value>=d.target&&!A.unlocked[d.id]){A.unlocked[d.id]=new Date().toISOString();fresh.push(d.name);}persist();if(notify&&prefs.notifications!==false&&fresh.length){const el=document.createElement("div");el.className="achievement-toast";el.textContent="Logro desbloqueado: "+fresh.join(" · ");document.body.append(el);setTimeout(()=>el.remove(),4000);}}
function achievementHit(){renderRank();if(state.practice)return;state.cleanStreak=(state.cleanStreak||0)+1;state.runBest=Math.max(state.runBest||0,state.cleanStreak);week().correct++;A.streak=Math.max(A.streak||0,state.cleanStreak);checkAchievements();}
function achievementFinish(mode,n,total){if(state.practice)return;const w=week();w.runs++;if(!state.runErrors&&n===total&&total>=10)w.perfect++;if(expeditionDone()){checkAchievements();return;}if(mode==="quiz"&&state.daily){if(!A.days.includes(state.dailyDay))A.days.push(state.dailyDay);if(n===10)A.runs.dailyPerfect=1;}else{if(mode==="quiz"&&n===total&&total>=10)A.perfect=(A.perfect||0)+1;if(!state.runErrors&&n===total&&total===getFilteredCountries().length)A.runs[mode+":"+state.region]=1;}checkAchievements();}
function achievementIcon(type){const paths={flame:'<path d="M24 5c3 10-6 12-3 19 3-2 5-5 5-8 9 7 11 15 5 21-7 7-20 3-20-7 0-8 7-12 13-25Z"/><path d="M24 25c-7 7-5 13 1 13 5 0 7-6-1-13Z" fill="none"/>',star:'<path d="m24 5 6 12 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2Z"/>',globe:'<circle cx="24" cy="24" r="18"/><ellipse cx="24" cy="24" rx="8" ry="18" fill="none"/><path d="M6 24h36M10 15h28M10 33h28" fill="none"/>',crown:'<path d="m5 13 10 9 9-15 9 15 10-9-5 24H10Z"/><path d="M11 41h26" fill="none"/>',diamond:'<path d="m5 17 9-10h20l9 10-19 25Z"/><path d="M5 17h38M14 7l10 35L34 7" fill="none"/>',calendar:'<rect x="7" y="10" width="34" height="31" rx="5"/><path d="M7 20h34M16 5v10M32 5v10m-15 15 5 5 10-11" fill="none"/>'};return '<svg viewBox="0 0 48 48" width="42" height="42" fill="currentColor" fill-opacity=".35" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">'+(paths[type]||atlasIcons[type]||paths.star)+'</svg>';}
function mountAchievements(){if(currentPage!=="logros")return;checkAchievements(false);document.getElementById("screen-home").classList.add("hidden");const el=document.createElement("section");el.className="standalone-content achievement-page";const ds=achievementDefs();const count=ds.filter(d=>A.unlocked[d.id]).length;el.innerHTML='<div class="achievement-hero"><span>COLECCIÓN PERSONAL</span><h1>Tu sala de logros</h1><p>'+count+' de '+ds.length+' insignias desbloqueadas</p><div class="achievement-meter"><i style="width:'+100*count/ds.length+'%"></i></div></div>'+["Rachas","Exploración","Experiencia","Especiales"].map(g=>'<h2>'+g+'</h2><div class="achievement-grid">'+ds.filter(d=>d.group===g).map(d=>{const won=!!A.unlocked[d.id];return '<article class="achievement-card '+(won?"won":"locked")+'" data-tier="'+d.tier+'"><div class="achievement-medal">'+achievementIcon(d.icon)+'</div><strong>'+d.name+'</strong><p>'+d.desc+'</p><div class="achievement-meter"><i style="width:'+Math.min(100,100*d.value/d.target)+'%"></i></div><small>'+(won?"Desbloqueado ✓":Math.min(d.value,d.target)+" / "+d.target)+'</small></article>'}).join("")+'</div>').join("");document.querySelector("main").append(el);}


const prefs=saved.preferences ||= {difficulty:3,time:0,motion:true,notifications:true};
let gameTimer=null,gameEnd=0,gameActive=false,gameLives=Infinity,gameMax=Infinity,gameMode="",gameToken=0;
function rankInfo(){const xp=Math.max(0,L.correct||0)*10,level=1+Math.floor(xp/200);const rank=level>=50?"Maestro mundial":level>=35?"Geógrafo":level>=20?"Cartógrafo":level>=10?"Explorador":level>=5?"Viajero":"Principiante";return {xp,level,rank,progress:xp%200};}
function renderRank(){const r=rankInfo();const el=document.getElementById("rank-summary");if(el)el.innerHTML='<div><small>NIVEL '+r.level+'</small><strong>'+r.rank+'</strong></div><div class="rank-track"><div class="achievement-meter" role="progressbar" aria-label="Experiencia del nivel actual" aria-valuemin="0" aria-valuemax="200" aria-valuenow="'+r.progress+'"><i style="width:'+r.progress/2+'%"></i></div><small>'+r.progress+' / 200 XP</small><small class="rank-next">'+(r.progress===0?'Inicio del nivel · ':'')+(200-r.progress)+' XP para nivel '+(r.level+1)+'</small></div>';const h=document.getElementById("rank-header");if(h){h.textContent="Nv. "+r.level;h.setAttribute("aria-label","Nivel "+r.level+". Mi progreso");}}
function applyPrefs(){renderEmblem();document.documentElement.classList.toggle("reduce-game-motion",!prefs.motion);renderRank();}
function stopGame(){clearInterval(gameTimer);gameTimer=null;gameActive=false;gameToken++;}
function gameHud(){const el=document.getElementById("game-status");if(!el)return;el.hidden=!gameActive;const seconds=gameEnd?Math.max(0,Math.ceil((gameEnd-Date.now())/1000)):0;el.innerHTML='<span>'+ (gameMax===Infinity?"Sin límite de vidas":'<span class="game-hearts">'+Array.from({length:gameMax},(_,i)=>'<span class="'+(i<gameLives?'':'lost')+'">♥</span>').join("")+'</span>')+'</span><strong>'+(gameEnd?Math.floor(seconds/60)+":"+String(seconds%60).padStart(2,"0"):"Sin límite de tiempo")+'</strong>';}
function beginGame(mode,unlimited=false){stopGame();state.lastLearning=null;showLastLearning();gameMode=mode;gameActive=true;state.cleanStreak=0;state.runErrors=0;state.runBest=0;state.runStarted=Date.now();gameMax=gameLives=unlimited?Infinity:Number(prefs.difficulty)||3;gameEnd=!unlimited&&Number(prefs.time)>0?Date.now()+Number(prefs.time)*1000:0;gameHud();if(gameEnd)gameTimer=setInterval(()=>{gameHud();if(Date.now()>=gameEnd)endGameEarly("Tiempo agotado");},200);}
function checkDeadline(){if(gameActive&&gameEnd&&Date.now()>=gameEnd){endGameEarly("Tiempo agotado");return false;}return gameActive;}
function loseLife(){if(!gameActive||gameMax===Infinity)return false;gameLives=Math.max(0,gameLives-1);gameHud();if(!gameLives){endGameEarly("Sin vidas");return true;}return false;}
function endGameEarly(reason){if(!gameActive)return;showLastLearning();const routeContext=expedition?{id:expedition.id,i:expedition.i}:null;expedition=null;const m=gameMode;stopGame();gameHud();state.quizLocked=true;state.quizRun=(state.quizRun||0)+1;state.mapTypeCurrent=null;state.dragCurrent=null;const n=m==="quiz"?state.quizScore:m==="map"?state.mapTypeFound.size:state.dragScore;const total=m==="quiz"?state.quizPool.length:m==="map"?state.mapTypePool.length:state.dragPool.length;if(m==="quiz"&&state.quizCapital&&!state.practice)best("capital",n,total);resultDetails(n);resultContinuation(routeContext);document.getElementById("results-title").textContent=reason;document.getElementById("results-subtitle").textContent="Partida finalizada · "+(state.runErrors||0)+" errores · "+Math.floor((Date.now()-state.runStarted)/1000)+" s";document.getElementById("results-score").textContent=n+"/"+total;document.getElementById("results-coins").textContent="+"+state.sessionCoins;document.getElementById("results-retry-btn").onclick=()=>{closeModal("results-modal");m==="quiz"?openQuizSetup(state.quizCapital?"capital":"quiz"):openGameSetup(m);};document.getElementById("results-modal").classList.remove("hidden");}
function configMarkup(){return '<div class="game-config"><label>Dificultad<select class="difficulty-choice"><option value="5">Fácil · 5 vidas</option><option value="3">Normal · 3 vidas</option><option value="1">Experto · 1 vida</option></select></label><label>Tiempo<select class="time-choice"><option value="0">Sin límite</option><option value="30">30 segundos</option><option value="60">1 minuto</option><option value="120">2 minutos</option><option value="300">5 minutos</option></select></label></div>';}
function settingsSummary(){const d=Number(prefs.difficulty)||3,t=Number(prefs.time)||0;return ({5:"Fácil",3:"Normal",1:"Experto"}[d]||"Normal")+" · "+(t?t<60?t+" s":t/60+" min":"Sin límite de tiempo");}
function bindConfig(el,onChange=()=>{}){const d=el.querySelector(".difficulty-choice"),t=el.querySelector(".time-choice");d.value=String(prefs.difficulty);t.value=String(prefs.time);d.onchange=()=>{prefs.difficulty=Number(d.value);persist();onChange();};t.onchange=()=>{prefs.time=Number(t.value);persist();onChange();};}
function mountSetupDialogs(){
  for(const id of ["quiz-setup-modal","game-config-modal"]){
    const modal=document.getElementById(id),quiz=id==="quiz-setup-modal";
    if(!modal)continue;
    const surface=modal.querySelector(".modal-surface");
    surface.classList.add("simple-setup");modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-labelledby",id+"-title");
    surface.innerHTML=`<h2 class="font-display font-extrabold setup-title" id="${id}-title"></h2><p class="setup-summary" aria-live="polite"></p><form class="setup-form"><details class="setup-details"><summary>Personalizar partida</summary><div class="setup-fields">${quiz?'<label class="setup-quantity">Cantidad de preguntas<select class="setup-count"></select></label><label class="setup-custom-wrap" hidden>Otra cantidad<input class="setup-custom" type="number" min="1" step="1" inputmode="numeric"></label>':''}${configMarkup()}</div></details><button class="setup-start btn-plump btn-plump-amber w-full" type="submit">Jugar →</button></form>${quiz?'<button id="capital-review-btn" class="setup-review" type="button" hidden>Repasar capitales</button>':''}<button type="button" class="setup-cancel">Cancelar</button>`;
    surface.querySelector(".setup-cancel").onclick=()=>closeModal(id);
  }
}
function openGameSetup(mode){const el=document.getElementById("game-config-modal");el.querySelector("h2").textContent=mode==="map"?"Escribe el país":"Ubica el país";el.querySelector("details").open=false;const refresh=()=>{el.querySelector(".setup-summary").textContent=REGION_LABELS[state.region]+" · "+settingsSummary();};bindConfig(el,refresh);refresh();el.querySelector("form").onsubmit=e=>{e.preventDefault();closeModal("game-config-modal");mode==="map"?startMapType():startDragMap();};el.classList.remove("hidden");el.querySelector(".setup-start").focus();}
function mountGameSettings(){if(currentPage!=="ajustes")return;const el=document.querySelector(".standalone-content");if(!el)return;el.innerHTML='<h1>Ajustes</h1><p>Personaliza tu experiencia de juego.</p><div class="settings-section"><h2>Partidas</h2>'+configMarkup()+'</div><div class="settings-section"><h2>Accesibilidad</h2><label class="setting-toggle">Animaciones <input type="checkbox" id="pref-motion"></label><label class="setting-toggle">Avisos de logros <input type="checkbox" id="pref-notifications"></label><label>Estilo del mapa<select id="pref-map"><option value="theme">Según el tema</option><option value="atlas">Atlas</option><option value="mono">Monocromo</option><option value="contrast">Alto contraste</option></select></label></div><div class="settings-section"><h2>Apariencia</h2><a href="/tienda/">Temas y fondos →</a></div><div class="settings-section"><h2>Tus datos</h2><button id="export-progress">Descargar copia de mi progreso</button><small>Tu progreso se guarda aquí. Descarga una copia para trasladarlo a otro dispositivo.</small><p id="backup-status" role="status"></p><a href="/guias/transferir-progreso/">Cómo transferir el progreso →</a></div>';bindConfig(el);for(const k of ["motion","notifications"]){const input=document.getElementById("pref-"+k);input.checked=prefs[k]!==false;input.onchange=()=>{prefs[k]=input.checked;persist();applyPrefs();};}const map=document.getElementById("pref-map");map.value=saved.mapStyle||"theme";map.onchange=()=>{saved.mapStyle=map.value;persist();updateUI();};const status=document.getElementById("backup-status");status.textContent="Última copia preparada: "+backupDate();document.getElementById("export-progress").onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(saved,null,2)],{type:"application/json"}));const a=document.createElement("a");a.href=url;a.download="geokuest-progreso-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);try{localStorage.setItem("geokuest_backup_prepared_v1",new Date().toISOString());status.textContent="Última copia preparada: "+backupDate();}catch{};showToast("Copia preparada; comprueba el archivo descargado");};}

    document.addEventListener("keydown",e=>{if(state.screen!=="quiz"||!gameActive||state.quizLocked||e.repeat||e.ctrlKey||e.altKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||document.querySelector("#main-menu[open]"))return;if(/^[1-4]$/.test(e.key)){const b=document.querySelectorAll(".quiz-opt-btn")[Number(e.key)-1];if(b&&!b.disabled){e.preventDefault();b.click();}}});

const exclusiveMaps=[["imperial","Atlas imperial",4500,"#b8c5b6","#e9d8ae","#88774e"],["polar","Expedición polar",6500,"#a4c9d9","#f6f9fc","#658ca2"],["nocturnal","Observatorio nocturno",9000,"#18243b","#495b78","#9ab3dc"],["jade","Dinastía de jade",12000,"#193f3c","#a7c7a6","#557c69"],["royal","Cartografía real",18000,"#262b42","#d8b46b","#876b39"]],collectionThemes=[["silk","Ruta de la seda",2400,"#a66a42","#dfb982","#f9f0df","#392c22"],["alpine","Refugio alpino",3200,"#38634e","#a7bba3","#eef2e8","#263d30"],["kyoto","Jardín de Kioto",4000,"#a64c63","#e5b7bc","#fff0ee","#4a3037"],["astral","Observatorio astral",6000,"#52659a","#a7b6e2","#e9edf8","#28314e"],["heritage","Heritage",8500,"#8a6935","#d8bf82","#f5edda","#3e3426"]],emblems=[["compass","Brújula de plata",1500,"#8295a2","globe"],["sun","Horizonte Dorado",3000,"#c28d3e","traveler-sun"],["jadecrest","Escudo de jade",5500,"#44836a","diamond"],["royalcrest","Corona cartográfica",10000,"#b38b42","crown"],["astralcrest","Amatista",16000,"#9073ad","min-amethyst"]];
exclusiveMaps.push(...atlasMaps);emblems.push(...atlasBadges);
saved.unlockedMaps ||= [];saved.unlockedEmblems ||= [];saved.emblem ||= "";
// Migrate old single-emblem saves: every purchased emblem can now be worn together.
saved.equippedEmblems=[...new Set(Array.isArray(saved.equippedEmblems)?saved.equippedEmblems:saved.unlockedEmblems)].filter(id=>saved.unlockedEmblems.includes(id)&&emblems.some(e=>e[0]===id));
saved.emblem=saved.equippedEmblems[0]||"";
function emblemEquipped(id){return saved.equippedEmblems.includes(id);}
function toggleEmblem(id){if(!saved.unlockedEmblems.includes(id))return;const i=saved.equippedEmblems.indexOf(id);if(i>=0)saved.equippedEmblems.splice(i,1);else saved.equippedEmblems.push(id);saved.emblem=saved.equippedEmblems[0]||"";}
function emblemIconMarkup(e){return '<span class="equipped-emblem-icon" style="color:'+e[3]+'" title="'+e[1]+'" aria-label="'+e[1]+'">'+achievementIcon(e[4])+'</span>';}
THEMES.push(...collectionThemes.map(([id,name,price,a,b,c])=>({id,name,price,colors:[a,b,c],collection:true})));
function equipOptions(){const opts=exclusiveMaps.filter(m=>saved.unlockedMaps.includes(m[0])).map(m=>'<option value="'+m[0]+'">'+m[1]+'</option>').join("");for(const id of ["map-palette","pref-map"]){const el=document.getElementById(id);if(el){el.querySelectorAll("option[data-exclusive]").forEach(o=>o.remove());el.insertAdjacentHTML("beforeend",opts.replaceAll("<option ","<option data-exclusive "));el.value=saved.mapStyle||"theme";}}}
function equipCollectible(kind,id){const isMap=kind==="maps",item=(isMap?exclusiveMaps:emblems).find(x=>x[0]===id);if(!item)return;const owned=isMap?saved.unlockedMaps:saved.unlockedEmblems;if(!owned.includes(id)){if(!confirm("¿Desbloquear "+item[1]+" por "+item[2].toLocaleString("es-ES")+" monedas?")||!spendCoins(item[2]))return;owned.push(id);}if(isMap)saved.mapStyle=id;else toggleEmblem(id);persist();updateUI();equipOptions();renderEmblem();openShopModal(kind);}
function renderEmblem(){
  const el=document.getElementById("personal-emblem");if(!el)return;
  const items=saved.equippedEmblems.map(id=>emblems.find(e=>e[0]===id)).filter(Boolean);
  el.hidden=!items.length;el.classList.add("emblem-stack");el.style.color="";el.title=items.map(e=>e[1]).join(" · ");
  const bar=el.closest("#site-header .glass-card"),actions=el.parentElement;
  if(bar&&actions!==bar)bar.insertBefore(el,actions);
  el.innerHTML=items.length?'<a class="emblem-stack-link" href="/inventario/" aria-label="Emblemas activos: '+items.map(e=>e[1]).join(', ')+'. Ver inventario">'+items.map(emblemIconMarkup).join("")+'</a>':"";
}
function emblemCollectionMarkup(){const items=saved.equippedEmblems.map(id=>emblems.find(e=>e[0]===id)).filter(Boolean);return items.length?'<section class="glass-card rounded-3xl p-4 mb-3"><strong>Emblemas activos · '+items.length+'</strong><div class="emblem-collection">'+items.map(emblemIconMarkup).join("")+'</div><a class="text-sm font-bold" href="/inventario/">Ver inventario →</a></section>':"";}
function collectibleShop(tab){const isMap=tab==="maps";return (isMap?exclusiveMaps:emblems).map(e=>{const [id,name,price,c,d,f]=e,owned=(isMap?saved.unlockedMaps:saved.unlockedEmblems).includes(id),active=isMap?saved.mapStyle===id:emblemEquipped(id);const preview=isMap?'<div class="exclusive-map-preview" data-real-map="'+id+'" style="background:'+c+'"><span>Vista cartográfica</span></div>':'<div class="exclusive-emblem" style="color:'+c+'">'+achievementIcon(d)+'</div>';return '<article class="shop-item">'+preview+'<h3 class="font-display font-extrabold text-lg">'+name+'</h3><p class="text-xs">'+price.toLocaleString("es-ES")+' monedas · Permanente</p><button class="btn-plump btn-plump-amber w-full" '+((isMap&&active)||(!owned&&saved.coins<price)?"disabled ":"")+'onclick="equipCollectible(\''+tab+'\',\''+id+'\')">'+(active?(isMap?"Equipado":"Quitar"):owned?"Equipar":saved.coins<price?"Faltan "+(price-saved.coins).toLocaleString("es-ES"):"Desbloquear")+'</button></article>';}).join("");}
function mountPassport(){if(currentPage!=="pasaporte")return;document.getElementById("screen-home").classList.add("hidden");const el=document.createElement("section");el.className="standalone-content passport-section";const colors=["#9c493f","#386a76","#7c568f","#42734f","#aa7936","#42558a"];const countries=[...COUNTRIES].sort((a,b)=>a.name.localeCompare(b.name,"es"));const discovered=countries.filter(c=>(L.countries[c.iso2]?.correct||0)>0).length;const mastered=countries.filter(c=>(L.countries[c.iso2]?.correct||0)>=2&&!L.review.includes(c.iso2)).length;let region="all",page=0;el.innerHTML='<div class="passport-heading"><h1>Pasaporte geográfico</h1><p>'+discovered+' de '+countries.length+' sellos · '+mastered+' dominados</p></div><button class="passport-cover" aria-label="Abrir pasaporte"><span>GEOKUEST</span><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="2"><circle cx="50" cy="50" r="37"/><ellipse cx="50" cy="50" rx="17" ry="37"/><path d="M13 50h74M20 30h60M20 70h60"/></svg><strong>PASAPORTE</strong><small>COLECCIÓN GEOGRÁFICA</small><span class="cover-open">Abrir pasaporte →</span></button><div class="passport-open" hidden><div class="passport-controls"><select aria-label="Continente">'+Object.entries(REGION_LABELS).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join("")+'</select><button class="close-book">Cerrar libro</button></div><div class="passport-spread"></div><div class="passport-controls"><button class="prev-page">← Anterior</button><span class="page-count"></span><button class="next-page">Siguiente →</button></div></div>';document.querySelector("main").append(el);const book=el.querySelector(".passport-open"),cover=el.querySelector(".passport-cover"),spread=el.querySelector(".passport-spread");function draw(){const list=countries.filter(c=>region==="all"||c.region===region),pages=Math.max(1,Math.ceil(list.length/8));page=Math.max(0,Math.min(page,pages-1));const stamp=c=>{const n=L.countries[c.iso2]?.correct||0,done=n>=2&&!L.review.includes(c.iso2),color=colors[(c.iso2.charCodeAt(0)+c.iso2.charCodeAt(1)*3)%colors.length];return '<div class="passport-stamp '+(n?done?"mastered":"discovered":"locked")+'" style="--ink:'+color+'"><small>'+c.iso2.toUpperCase()+' · '+(n?done?"DOMINADO":"VISITADO":"PENDIENTE")+'</small>'+(n?'<img loading="lazy" alt="" src="'+(c.iso2==="af"?"https://commons.wikimedia.org/wiki/Special:FilePath/Flag_of_the_Taliban.svg":"https://flagcdn.com/"+c.iso2+".svg")+'">':'<span class="stamp-empty">?</span>')+'<strong>'+c.name+'</strong><span>'+ (n?n+" aciertos":"Por descubrir")+'</span></div>';};spread.innerHTML=[0,1].map(side=>'<div class="passport-leaf"><div class="leaf-title">GEOKUEST · '+REGION_LABELS[region]+'</div><div class="stamp-grid">'+list.slice(page*8+side*4,page*8+side*4+4).map(stamp).join("")+'</div><small class="leaf-number">'+(page*2+side+1)+'</small></div>').join("");el.querySelector(".page-count").textContent=(page+1)+" / "+pages;el.querySelector(".prev-page").disabled=page===0;el.querySelector(".next-page").disabled=page===pages-1;spread.classList.remove("turning");void spread.offsetWidth;spread.classList.add("turning");}cover.onclick=()=>{cover.hidden=true;book.hidden=false;draw();};el.querySelector(".close-book").onclick=()=>{book.hidden=true;cover.hidden=false;};el.querySelector("select").onchange=e=>{region=e.target.value;page=0;draw();};el.querySelector(".prev-page").onclick=()=>{page--;draw();};el.querySelector(".next-page").onclick=()=>{page++;draw();};}


saved.expeditions ||= {};
const campaigns=[["silk","Ruta de la seda",2500,[["Mediterráneo oriental","tr,gr,cy,sy,lb,il,jo"],["Tierras persas","ir,iq,af,pk"],["Asia central","kz,uz,tm,kg,tj"],["Himalaya","in,np,bt,bd"],["Extremo Oriente","cn,mn,jp,kr,kp"]]],["africa","De los Atlas al Cabo",3000,[["Magreb","ma,dz,tn,ly,eg"],["África occidental","sn,ml,mr,gh,ng,ci"],["África oriental","et,ke,tz,ug,so"],["África austral","za,na,bw,zw,mz,zm"]]],["ocean","Más allá del océano",2000,[["Norteamérica","ca,us,mx"],["Centroamérica","gt,bz,hn,sv,ni,cr,pa"],["Sudamérica","co,ve,ec,pe,br,bo,py,uy,ar,cl"],["Pacífico","au,nz,fj,pg,ws,to,vu"]]]];
campaigns.push(...atlasRoutes);
let expedition=null;
function week(){const d=new Date();d.setUTCHours(0,0,0,0);d.setUTCDate(d.getUTCDate()-(d.getUTCDay()+6)%7);const key=d.toISOString().slice(0,10);if(saved.weekly?.key!==key)saved.weekly={key,correct:0,runs:0,perfect:0,claimed:{}};return saved.weekly;}
const missions=[["correct","Explorador activo",100,500,"Aciertos"],["runs","Constancia",5,350,"Partidas completas"],["perfect","Precisión absoluta",2,750,"Partidas perfectas de 10 o más preguntas"]];
function claim(id){const w=week(),m=missions.find(x=>x[0]===id);if(!m||w.claimed[id]||w[id]<m[2])return;w.claimed[id]=true;saved.coins+=m[3];persist();updateUI();mountExtras();}
function embark(id){const e=campaigns.find(x=>x[0]===id),i=saved.expeditions[id]||0;if(!e||i>=e[3].length)return;const pool=COUNTRIES.filter(c=>e[3][i][1].split(",").includes(c.iso2));if(!pool.length)return;expedition={id,i,pool};state.region="all";startQuiz(pool.length);}
function expeditionDone(){if(!expedition)return false;const {id,i}=expedition;expedition=null;const e=campaigns.find(x=>x[0]===id);if(!state.runErrors&&state.quizScore===state.quizPool.length&&(saved.expeditions[id]||0)===i){saved.expeditions[id]=i+1;if(i+1===e[3].length){saved.coins+=e[2];showToast("Expedición completada · +"+e[2]+" monedas");}else showToast("Etapa superada");persist();updateUI();}return true;}
function equipOwned(k,id){const allowed=k==="theme"?saved.unlockedThemes:k==="background"?saved.unlockedBackgrounds:k==="mapStyle"?["theme","atlas","mono","contrast",...saved.unlockedMaps]:k==="emblem"?saved.unlockedEmblems:[];if(!allowed.includes(id))return;if(k==="emblem")toggleEmblem(id);else saved[k]=id;persist();updateUI();renderEmblem();mountExtras();}
function routeArtMarkup(id){const art=routeIllustrations[id];if(!art)return "";return '<div class="route-art" style="background:'+art[0]+'" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" focusable="false">'+art[1]+'</svg></div>';}
function mountExtras(){if(!["inventario","misiones","expediciones"].includes(currentPage))return;document.getElementById("screen-home").classList.add("hidden");let el=document.getElementById("extra-page");if(!el){el=document.createElement("section");el.id="extra-page";el.className="standalone-content extra-page";document.querySelector("main").append(el);}el.classList.remove("hidden");const button=(label,fn,disabled=false)=>'<button class="btn-plump btn-plump-amber" '+(disabled?"disabled ":"")+'onclick="'+fn+'">'+label+'</button>';if(currentPage==="inventario"){const groups=[["Temas","theme",THEMES.filter(x=>saved.unlockedThemes.includes(x.id)).map(x=>[x.id,x.name])],["Fondos","background",BACKGROUNDS.filter(x=>saved.unlockedBackgrounds.includes(x.id)).map(x=>[x.id,x.name])],["Mapas","mapStyle",[["theme","Según el tema"],["atlas","Atlas"],["mono","Monocromo"],["contrast","Contraste"],...exclusiveMaps.filter(x=>saved.unlockedMaps.includes(x[0]))]],["Emblemas","emblem",emblems.filter(x=>saved.unlockedEmblems.includes(x[0]))]];el.innerHTML='<header class="extra-hero"><h1>Inventario</h1><p>Tu colección personal</p></header>'+groups.map(([n,k,items])=>'<article class="extra-card"><h2>'+n+'</h2>'+(k==='emblem'?'<p>'+saved.equippedEmblems.length+' activos · Puedes llevar todos los que quieras.</p>':'')+(items.length?'<div class="extra-grid">'+items.map(([id,name])=>{const active=k==='emblem'?emblemEquipped(id):saved[k]===id;return '<div><strong class="extra-item-name">'+(k==='emblem'?emblemIconMarkup(emblems.find(e=>e[0]===id)):'')+name+'</strong>'+button(active?(k==='emblem'?"Quitar":"Equipado"):"Equipar","equipOwned('"+k+"','"+id+"')",k!=='emblem'&&active)+'</div>';}).join("")+'</div>':'<p>Aún no tienes emblemas. Descúbrelos en la tienda.</p>')+'</article>').join("");}else if(currentPage==="misiones"){const w=week();el.innerHTML='<header class="extra-hero"><h1>Misiones semanales</h1><p>Semana del '+w.key+' · Se renuevan cada lunes UTC</p></header>'+missions.map(([id,n,t,r,d])=>'<article class="extra-card"><h2>'+n+'</h2><p>'+d+' · '+Math.min(w[id],t)+' / '+t+'</p><div class="achievement-meter"><i style="width:'+Math.min(100,w[id]/t*100)+'%"></i></div><p>'+r+' monedas</p>'+button(w.claimed[id]?"Reclamado":w[id]>=t?"Reclamar":"En progreso","claim('"+id+"')",w.claimed[id]||w[id]<t)+'</article>').join("");}else{el.classList.add("expedition-grid","atlas-expeditions");el.innerHTML='<header class="extra-hero"><h1>Expediciones</h1><p>Supera cada etapa sin errores</p></header>'+campaigns.map(([id,n,r,stages])=>{const i=saved.expeditions[id]||0;return '<article class="extra-card" data-route-id="'+id+'">'+routeArtMarkup(id)+'<h2>'+n+'</h2><p>'+i+' / '+stages.length+' etapas · '+r+' monedas</p>'+stages.map(([name],j)=>'<div class="route-stop '+(j<i?"active completed":j===i?"active current":"")+'"><span>'+(j<i?"✓":j+1)+'</span>'+name+'</div>').join("")+button(i>=stages.length?"Completada":"Comenzar etapa "+(i+1),"embark('"+id+"')",i>=stages.length)+'</article>';}).join("");}}
function resultDetails(n){resultContinuation(null);showLastLearning();const err=state.runErrors||0,sec=Math.max(0,Math.floor((Date.now()-(state.runStarted||Date.now()))/1000));document.getElementById("result-details").innerHTML=[["Precisión",n+err?Math.round(n/(n+err)*100)+"%":"—"],["Tiempo",Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0")],["Mejor racha",state.runBest||0],["Experiencia","+"+(state.quizCapital&&state.practice?0:n*10)+" XP"]].map(([k,v])=>'<div><small>'+k+'</small><strong>'+v+'</strong></div>').join("");}
let previewTimer;function previewTheme(id){clearTimeout(previewTimer);if(id==="default")document.documentElement.removeAttribute("data-theme");else document.documentElement.dataset.theme=id;showToast("Vista previa · 10 segundos");previewTimer=setTimeout(updateUI,10000);}
async function drawShopMap(el,id){const m=exclusiveMaps.find(x=>x[0]===id);if(!m||!el)return;try{const path=await miniaturePath();if(!el.isConnected)return;el.replaceChildren();const svg=d3.select(el).append("svg").attr("viewBox","0 0 960 500").attr("role","img").attr("aria-label",m[1]);atlasPaint(svg,id);svg.append("path").attr("d",path).style("fill","var(--atlas-fill)").style("stroke","var(--atlas-stroke)").attr("stroke-width",.8);}catch(e){if(el.isConnected)el.textContent="No se pudo cargar el mapa";}}function previewMap(id){const m=exclusiveMaps.find(x=>x[0]===id);if(!m)return;const el=document.createElement("div");el.className="map-preview-overlay";el.innerHTML='<div style="background:var(--bg-card);padding:20px;border-radius:20px;width:min(760px,100%)"><h2 class="font-display font-bold text-xl">'+m[1]+'</h2><div class="exclusive-map-preview" style="height:auto;aspect-ratio:960/500;background:'+m[3]+'">Cargando mapa…</div><button class="btn-plump btn-plump-amber">Cerrar vista previa</button></div>';el.setAttribute("role","dialog");el.setAttribute("aria-label",m[1]);el.setAttribute("aria-modal","true");const close=()=>{el.remove();document.removeEventListener("keydown",esc);};const esc=e=>{if(e.key==="Escape")close();};el.querySelector("button").onclick=close;el.onclick=e=>{if(e.target===el)close();};document.addEventListener("keydown",esc);document.body.append(el);el.querySelector("button").focus();drawShopMap(el.querySelector(".exclusive-map-preview"),id);}
function addPreviews(tab){if(tab==="maps")loadVisibleMaps();else catalogObserver?.disconnect();if(!["themes","maps"].includes(tab))return;const items=tab==="themes"?shopThemes():exclusiveMaps;document.querySelectorAll("#shop-catalog .shop-item").forEach((el,i)=>{const item=items[i];if(!item)return;const b=document.createElement("button");b.textContent="Vista previa";b.className="shop-preview-action";b.type="button";b.setAttribute("aria-label","Vista previa: "+(tab==="themes"?item.name:item[1]));b.onclick=()=>tab==="themes"?previewTheme(item.id):previewMap(item[0]);el.append(b);});}
let installPrompt=null;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;});if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(()=>{});
function validBackup(raw){const x=JSON.parse(raw,(k,v)=>{if(["__proto__","prototype","constructor"].includes(k))throw Error("Copia no válida");return v;});const obj=v=>v!==null&&typeof v==="object"&&!Array.isArray(v),num=v=>Number.isSafeInteger(v)&&v>=0,strings=v=>Array.isArray(v)&&v.every(s=>typeof s==="string"),l=x?.learning;if(!obj(x)||!num(x.coins)||!obj(l)||!num(l.correct)||!num(l.wrong)||!strings(l.review)||!obj(l.countries)||!obj(l.records)||!strings(x.unlockedThemes)||!strings(x.unlockedBackgrounds)||!obj(x.inventory)||Object.values(x.inventory).some(v=>!num(v))||Object.values(l.countries).some(v=>!obj(v)||!num(v.correct)||!num(v.wrong))||Object.values(l.records).some(v=>!num(v)))throw Error("Copia no válida");for(const k of ["preferences","dailyChallenge","expeditions","weekly","achievements"])if(x[k]!=null&&!obj(x[k]))throw Error("Copia no válida");for(const k of ["unlockedMaps","unlockedEmblems","equippedEmblems"])if(x[k]!=null&&!strings(x[k]))throw Error("Copia no válida");if(x.achievements&&((x.achievements.days!=null&&!strings(x.achievements.days))||(x.achievements.unlocked!=null&&!obj(x.achievements.unlocked))||(x.achievements.runs!=null&&!obj(x.achievements.runs))))throw Error("Copia no válida");if(l.capitals!=null&&(!obj(l.capitals)||Object.values(l.capitals).some(v=>!obj(v)||!num(v.correct)||!num(v.wrong))))throw Error("Copia no válida");if(l.capitalReview!=null&&!strings(l.capitalReview))throw Error("Copia no válida");return x;}
function restoreBackup(x){const current=JSON.stringify(saved);localStorage.setItem("geokuest_recovery_v1",current);localStorage.setItem(STORAGE_KEY,JSON.stringify(x));location.reload();}
function backupDate(){try{const d=localStorage.getItem("geokuest_backup_prepared_v1");return d?new Date(d).toLocaleString("es-ES"):"Todavía no se ha preparado una copia";}catch{return "No disponible";}}
function extraSettings(){if(currentPage!=="ajustes")return;const el=document.querySelector(".standalone-content");el.insertAdjacentHTML("beforeend",'<div class="settings-section"><h2>Importar y recuperar progreso</h2><label>Selecciona una copia JSON<input type="file" id="backup-file" accept=".json,application/json"></label><p id="backup-preview" role="status">La copia sustituye el progreso actual; no se combinan partidas.</p><button id="backup-restore" hidden>Confirmar importación</button><button id="backup-recover" hidden>Recuperar partida anterior</button><small>La partida anterior queda guardada aquí antes de importar. Conserva además una copia descargada.</small></div><div class="settings-section"><h2>Instalar GeoKuest</h2><button id="install-app">Instalar aplicación</button><small>También puedes usar Añadir a pantalla de inicio en el navegador.</small></div>');const file=document.getElementById("backup-file"),preview=document.getElementById("backup-preview"),restore=document.getElementById("backup-restore"),recover=document.getElementById("backup-recover");let pending=null,selection=0;
try{recover.hidden=!localStorage.getItem("geokuest_recovery_v1");}catch{}
file.onchange=async()=>{const id=++selection;pending=null;restore.hidden=true;preview.textContent="Comprobando copia…";try{const f=file.files[0];if(!f){preview.textContent="Selecciona una copia JSON.";return;}if(f.size>2000000)throw Error();const x=validBackup(await f.text());if(id!==selection)return;pending=x;preview.textContent="Copia válida: "+x.coins+" monedas · "+x.learning.correct+" aciertos · "+x.learning.wrong+" errores. Tu progreso actual: "+saved.coins+" monedas · "+saved.learning.correct+" aciertos.";restore.hidden=false;}catch{if(id===selection)preview.textContent="Copia no válida. No se ha modificado tu progreso.";}};restore.onclick=()=>{if(!pending||!confirm("¿Sustituir el progreso actual por la copia seleccionada? Se guardará una recuperación local."))return;try{restoreBackup(pending);}catch{preview.textContent="No se pudo guardar la copia o la recuperación. Tu partida no se ha sustituido.";}};recover.onclick=()=>{try{const x=validBackup(localStorage.getItem("geokuest_recovery_v1")||"");if(confirm("¿Recuperar la partida anterior? La partida actual quedará como recuperación."))restoreBackup(x);}catch{preview.textContent="No se ha podido recuperar la partida anterior.";}};document.getElementById("install-app").onclick=()=>{if(installPrompt){installPrompt.prompt();installPrompt=null;}else showToast("Usa Añadir a pantalla de inicio en el navegador");};}

    document.addEventListener("keydown",e=>{if(!gameActive||state.screen!=="quiz"||e.repeat||e.altKey||e.ctrlKey||e.metaKey||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;const b=document.getElementById("capital-continue");if(e.key==="Enter"&&!b.hidden){e.preventDefault();b.click();return;}if(/^[1-4]$/.test(e.key)&&!state.quizLocked){const opt=document.querySelectorAll(".quiz-opt-btn")[Number(e.key)-1];if(opt&&!opt.disabled){e.preventDefault();opt.click();}}});
    // Shared quiz controls on older standalone pages, including expeditions and daily challenge.
    function ensureQuizControls(){
      const flag=document.getElementById("quiz-flag-img"),feedback=document.getElementById("quiz-feedback"),results=document.getElementById("result-details");
      if(flag?.parentElement&&!document.getElementById("capital-prompt"))flag.parentElement.insertAdjacentHTML("beforebegin",'<p id="capital-prompt" class="capital-prompt font-display font-extrabold text-center" hidden></p>');
      if(feedback&&!document.getElementById("capital-continue"))feedback.insertAdjacentHTML("afterend",'<button id="capital-continue" class="btn-plump btn-plump-amber capital-continue" hidden>Continuar →</button>');
      if(results&&!document.getElementById("result-learning-note"))results.insertAdjacentHTML("afterend",'<p id="result-learning-note" class="answer-note text-left text-sm" hidden></p>');
    }
    // Init
    ensureQuizControls();mountSetupDialogs();applyPrefs();
    updateUI();
    mountPage();refreshChallenge();mountDaily();mountAchievements();mountGameSettings();equipOptions();mountPassport();mountExtras();extraSettings();
    const entry = new URLSearchParams(location.search);
    if (Object.keys(REGION_LABELS).includes(entry.get('region'))) setRegion(entry.get('region'));
    if (entry.get('game') === 'capitales') openQuizSetup('capital');
    else if (entry.get('game') === 'quiz') openQuizSetup();
    else if (entry.get('game') === 'map') startMapType();
    else if (entry.get('game') === 'drag') startDragMap();
    else if(entry.get('coins')==='1'&&!currentPage){const u=new URL(location.href);u.searchParams.delete('coins');history.replaceState(null,'',u.pathname+u.search+u.hash);openCoinsInfo();}
  
function kuestCelebrate(count=14){
  if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||!document.body.animate)return;
  const layer=document.createElement('div');layer.setAttribute('aria-hidden','true');
  Object.assign(layer.style,{position:'fixed',inset:'0',pointerEvents:'none',zIndex:'90',overflow:'hidden'});
  document.body.append(layer);
  const colors=['#4b8b65','#e6b958','#79a6a0','#f2d89b'];
  for(let i=0;i<Math.min(count,24);i++){
    const dot=document.createElement('span');
    Object.assign(dot.style,{position:'absolute',left:'50%',top:'60%',width:'7px',height:'7px',borderRadius:'2px',background:colors[i%colors.length]});
    layer.append(dot);const angle=Math.PI*2*i/count,d=80+Math.random()*70;
    dot.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+Math.cos(angle)*d+'px,'+(Math.sin(angle)*d+50)+'px) rotate(230deg)',opacity:0}],{duration:550+Math.random()*250,easing:'ease-out'});
  }
  setTimeout(()=>layer.remove(),850);
}

function resultContinuation(context){
 const retry=document.getElementById("results-retry-btn");if(!retry)return;
 let card=document.getElementById("gk-route-continuation");
 if(!card){card=document.createElement("section");card.id="gk-route-continuation";card.className="gk-route-continuation";(retry.parentElement.querySelector('button[onclick="shareCard()"]')||retry).before(card);}
 card.hidden=true;retry.hidden=false;card.replaceChildren();if(!context)return;
 const route=campaigns.find(x=>x[0]===context.id);if(!route)return;
 const i=saved.expeditions[context.id]||0, finished=i>=route[3].length, advanced=i>context.i;
 const title=document.createElement("strong");title.textContent=finished?"Expedición completada":advanced?"Siguiente etapa":"Etapa por superar";card.append(title);
 const desc=document.createElement("p");desc.textContent=finished?route[1]:route[3][i][0];card.append(desc);
 const b=document.createElement("button");b.type="button";b.className="btn-plump btn-plump-amber";b.textContent=finished?"Ver expediciones":advanced?"Continuar →":"Reintentar etapa";b.onclick=()=>{closeModal("results-modal");if(finished)location.href="/expediciones/";else embark(context.id);};card.append(b);card.hidden=false;retry.hidden=true;
}
