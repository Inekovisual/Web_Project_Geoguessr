const stations = [
  {
    id: 1,
    nom: "Arts et Métiers",
    lignes: ["3", "11"],
    latitude: 48.865552,
    longitude: 2.356108,
    photoInterieur: "../images/arts_et_metiers.jpg",
    anecdote: "La station de la ligne 11 possède un décor spectaculaire inspiré du Nautilus, le sous-marin imaginé par Jules Verne."
  },
  {
    id: 2,
    nom: "Abbesses",
    lignes: ["12"],
    latitude: 48.884400,
    longitude: 2.338399,
    photoInterieur: "../images/abbesses.jpg",
    anecdote: "Abbesses est la station la plus profonde du métro parisien : ses quais se trouvent à environ 30 mètres sous la chaussée."
  },
  {
    id: 3,
    nom: "Louvre - Rivoli",
    lignes: ["1"],
    latitude: 48.860803,
    longitude: 2.341124,
    photoInterieur: "../images/louvre_rivoli.jpg",
    anecdote: "La station est vêtue de pierre de Bourgogne, à la manière d’une antichambre du musée du Louvre."
  },
  {
    id: 4,
    nom: "Bastille",
    lignes: ["1", "5", "8"],
    latitude: 48.852976,
    longitude: 2.369219,
    photoInterieur: "../images/bastille.jpg",
    anecdote: "La station se situe près de la place de la Bastille, haut lieu de la Révolution française où la forteresse de la Bastille fut prise le 14 juillet 1789."
  },
  {
    id: 5,
    nom: "Trocadéro",
    lignes: ["6", "9"],
    latitude: 48.862667,
    longitude: 2.287263,
    photoInterieur: "../images/trocadero.jpg",
    anecdote: "Depuis les jardins du Trocadéro, tout près de la station, on profite d'une vue célèbre sur la tour Eiffel."
  },
  {
    id: 6,
    nom: "Bir-Hakeim",
    lignes: ["6"],
    latitude: 48.854327,
    longitude: 2.288810,
    photoInterieur: "../images/bir_hakeim.png",
    anecdote: "La station est célèbre pour son viaduc aérien qui offre une vue sur la tour Eiffel et passe au-dessus du quartier de Grenelle."
  },
  {
    id: 7,
    nom: "Passy",
    lignes: ["6"],
    latitude: 48.857534,
    longitude: 2.285593,
    photoInterieur: "../images/passy.jpg",
    anecdote: "La ligne 6 traverse ici le quartier sur un viaduc aérien, entre les stations Passy et Bir-Hakeim."
  },
  {
    id: 8,
    nom: "Anvers",
    lignes: ["2"],
    latitude: 48.882848,
    longitude: 2.344253,
    photoInterieur: "../images/anvers.jpg",
    anecdote: "La station se trouve au pied de la butte Montmartre et permet notamment de rejoindre le Sacré-Cœur et le funiculaire de Montmartre."
  },
  {
    id: 9,
    nom: "Pigalle",
    lignes: ["2", "12"],
    latitude: 48.882255,
    longitude: 2.337573,
    photoInterieur: "../images/pigalle.jpg",
    anecdote: "La station dessert le quartier de Pigalle, connu pour ses salles de spectacle et le Moulin Rouge, ouvert en 1889."
  },
  {
    id: 10,
    nom: "Saint-Michel",
    lignes: ["4"],
    latitude: 48.853500,
    longitude: 2.343700,
    photoInterieur: "../images/saint_michel.png",
    anecdote: "La station se trouve près de la fontaine Saint-Michel, construite au XIXe siècle sur la place Saint-Michel."
  },
  {
    id: 11,
    nom: "Cité",
    lignes: ["4"],
    latitude: 48.855300,
    longitude: 2.347000,
    photoInterieur: "../images/cite.JPG",
    anecdote: "Cité est la seule station de métro située sur l'île de la Cité, abritant notamment la cathédrale Notre-Dame."
  },
  {
    id: 12,
    nom: "Odéon",
    lignes: ["4", "10"],
    latitude: 48.852198,
    longitude: 2.338780,
    photoInterieur: "../images/odeon.jpg",
    anecdote: "La station porte le nom du théâtre de l'Odéon, dont le bâtiment, inauguré en 1782, se trouve à proximité."
  },
  {
    id: 13,
    nom: "Jussieu",
    lignes: ["7", "10"],
    latitude: 48.845968,
    longitude: 2.354807,
    photoInterieur: "../images/jussieu.png",
    anecdote: "La station dessert le campus Pierre et Marie Curie de Sorbonne Université, installé dans le quartier du Jardin des Plantes."
  },
  {
    id: 14,
    nom: "Place Monge",
    lignes: ["7"],
    latitude: 48.843165,
    longitude: 2.352110,
    photoInterieur: "../images/place_monge.jpg",
    anecdote: "La station se trouve dans le quartier du Jardin des Plantes, à quelques minutes de la Grande Galerie de l'Évolution et du Muséum national d'histoire naturelle."
  },
  {
    id: 15,
    nom: "République",
    lignes: ["3", "5", "8", "9", "11"],
    latitude: 48.867400,
    longitude: 2.363000,
    photoInterieur: "../images/republique.jpg",
    anecdote: "La place de la République est dominée par une grande statue de Marianne, inaugurée en 1883."
  },
  {
    id: 16,
    nom: "Belleville",
    lignes: ["2", "11"],
    latitude: 48.872083,
    longitude: 2.376947,
    photoInterieur: "../images/belleville.jpg",
    anecdote: "Belleville était autrefois une commune indépendante, annexée à Paris en 1860. Le quartier a conservé une forte identité populaire et multiculturelle."
  },
  {
    id: 17,
    nom: "Stalingrad",
    lignes: ["2", "5", "7"],
    latitude: 48.884189,
    longitude: 2.367030,
    photoInterieur: "../images/stalingrad.jpg",
    anecdote: "La station se trouve près de la rotonde de la Villette, un ancien bâtiment de l'octroi conçu par l'architecte Claude-Nicolas Ledoux."
  },
  {
    id: 18,
    nom: "Buttes-Chaumont",
    lignes: ["7bis"],
    latitude: 48.877804,
    longitude: 2.381211,
    photoInterieur: "../images/buttes_chaumont.jpg",
    anecdote: "La station dessert le parc des Buttes-Chaumont, inauguré en 1867. C'est le plus excarpé et le plus grand des jardins de la ville de Paris."
  },
  {
    id: 19,
    nom: "Botzaris",
    lignes: ["7bis"],
    latitude: 48.879600,
    longitude: 2.389400,
    photoInterieur: "../images/botzaris.jpg",
    anecdote: "Conçue par l’architecte Hector Guimard en 1900 pour l'Exposition universelle, cette entrée illustre le style Art nouveau par son usage de courbes inspirées du végétal, mêlant fer, fonte, verre et lave émaillée."
  },
  {
    id: 20,
    nom: "Porte Dorée",
    lignes: ["8"],
    latitude: 48.835000,
    longitude: 2.406185,
    photoInterieur: "../images/porte_doree.jpg",
    anecdote: "Elle a été construite à l'occasion de l'Exposition coloniale internationale de 1931 au Palais de la Porte Dorée."
  },
  {
    id: 21,
    nom: "Daumesnil",
    lignes: ["6", "8"],
    latitude: 48.839376,
    longitude: 2.395788,
    photoInterieur: "../images/daumesnil.webp",
    anecdote: "La station se trouve près de la promenade plantée René-Dumont, aménagée sur une ancienne voie ferrée et devenue un espace vert suspendu."
  },
  {
    id: 22,
    nom: "Nation",
    lignes: ["1", "2", "6", "9"],
    latitude: 48.848333,
    longitude: 2.395833,
    photoInterieur: "../images/nation.jpg",
    anecdote: "Au centre de la place de la Nation se trouve le groupe sculpté Le Triomphe de la République, réalisé par Jules Dalou et inauguré en 1899."
  },
  {
    id: 23,
    nom: "Père Lachaise",
    lignes: ["2", "3"],
    latitude: 48.862921,
    longitude: 2.387388,
    photoInterieur: "../images/pere_lachaise.jpg",
    anecdote: "Le premier escalier mécanique du métro parisien y a été installé en 1909. La station porte le nom d'un des cimetières les plus connus au monde, ouvert en 1804.",
  },
  {
    id: 24,
    nom: "Opéra",
    lignes: ["3", "7", "8"],
    latitude: 48.870678,
    longitude: 2.332356,
    photoInterieur: "../images/opera.jpg",
    anecdote: "La station se trouve face au Palais Garnier, l'opéra inauguré en 1875 et conçu par l'architecte Charles Garnier."
  },
  {
    id: 25,
    nom: "Concorde",
    lignes: ["1", "8", "12"],
    latitude: 48.865712,
    longitude: 2.322817,
    photoInterieur: "../images/concorde.jpg",
    anecdote: "La place de la Concorde accueille l'obélisque de Louxor, offert à la France par l'Égypte en l’honneur du déchiffrement des hiéroglyphes par Jean-François Champollion et installé à Paris en 1836."
  },
  {
    id: 26,
    nom: "Châtelet Les Halles",
    lignes: ["1", "4", "7", "11", "14"],
    latitude: 48.860657,
    longitude: 2.346355,
    photoInterieur: "../images/chatelet_les_halles.jpg",
    anecdote: "Châtelet Les Halles est la plus grande gare souterraine du monde, s'étendant sur environ 6 hectares."
  },
  {
    id: 27,
    nom: "Colonel Fabien",
    lignes: ["2"],
    latitude: 48.877556,
    longitude: 2.370556,
    photoInterieur: "../images/colonel_fabien.jpg",
    anecdote: "La station se trouve sur la place du Colonel-Fabien, nommée en hommage à Pierre Georges, résistant connu sous le nom de Colonel Fabien."
  },
  {
    id: 28,
    nom: "Porte Dauphine",
    lignes: ["2"],
    latitude: 48.871390,
    longitude: 2.276670,
    photoInterieur: "../images/porte_dauphine.jpg",
    anecdote: "La station possède l'un des accès Art nouveau les plus célèbres du métro parisien, conçu par Hector Guimard et le seul d'origine encore conservé."
  },
  {
    id: 29,
    nom: "Montparnasse - Bienvenüe",
    lignes: ["4", "6", "12", "13"],
    latitude: 48.843000,
    longitude: 2.323000,
    photoInterieur: "../images/montparnasse_bienvenue.jpg",
    anecdote: "La station rend hommage à Fulgence Bienvenüe, ingénieur considéré comme l'un des principaux fondateurs du métro parisien."
  },
  {
    id: 30,
    nom: "Cluny - La Sorbonne",
    lignes: ["10"],
    latitude: 48.850796,
    longitude: 2.345031,
    photoInterieur: "../images/cluny_la_sorbonne.JPG",
    anecdote: "La station se trouve près du musée de Cluny, musée national du Moyen Âge, qui conserve notamment les célèbres tapisseries de La Dame à la licorne."
  },
  {
    id: 31,
    nom: "Gare de Lyon",
    lignes: ["1", "14"],
    latitude: 48.844683,
    longitude: 2.373774,
    photoInterieur: "../images/gare_de_lyon.jpeg",
    anecdote: "La station dessert la célèbre gare de Lyon, où se trouve le restaurant historique Le Train Bleu, inauguré en 1901."
  },
  {
    id: 32,
    nom: "Reuilly-Diderot",
    lignes: ["1", "8"],
    latitude: 48.8473591,
    longitude: 2.3868055,
    photoInterieur: "../images/reuilly_diderot.jpg",
    anecdote: "Son nom associe celui du quartier de Reuilly à celui du philosophe et écrivain des Lumières Denis Diderot."
  },
  {
    id: 33,
    nom: "Porte de Vincennes",
    lignes: ["1"],
    latitude: 48.8473335,
    longitude: 2.4080861,
    photoInterieur: "../images/porte_de_vincennes.jpg",
    anecdote: "La station fait partie des rares stations de 1900 à conserver ses carreaux plats en céramique crème d'origine, témoins des essais esthétiques et techniques des débuts du réseau."
  },
  {
    id: 34,
    nom: "Raspail",
    lignes: ["4", "6"],
    latitude: 48.8389619,
    longitude: 2.3307591,
    photoInterieur: "../images/raspail.jpg",
    anecdote: "La station porte le nom du boulevard Raspail, lui-même nommé en hommage à François-Vincent Raspail, chimiste, botaniste et homme politique français."
  },
  {
    id: 35,
    nom: "Saint-Jacques",
    lignes: ["6"],
    latitude: 48.8330168,
    longitude: 2.3366295,
    photoInterieur: "../images/saint_jacques.jpg",
    anecdote: "La station se trouve dans le quartier du Petit-Montrouge, non loin de la place Denfert-Rochereau et des Catacombes de Paris."
  },
  {
    id: 36,
    nom: "Glacière",
    lignes: ["6"],
    latitude: 48.8311288,
    longitude: 2.3434842,
    photoInterieur: "../images/glaciere.jpg",
    anecdote: "Son nom rappelle le quartier de la Glacière, dont l'histoire est liée aux anciennes activités de production et de conservation de glace."
  },
  {
    "id": 37,
    "nom": "Corvisart",
    "lignes": ["6"],
    "latitude": 48.8297785,
    "longitude": 2.3504704,
    "photoInterieur": "../images/corvisart.jpg",
    "anecdote": "La station rend hommage à Jean-Nicolas Corvisart, médecin clinicien français qui fut notamment le médecin personnel de l'empereur Napoléon Ier."
  },
  {
    "id": 38,
    "nom": "Nationale",
    "lignes": ["6"],
    "latitude": 48.8331986,
    "longitude": 2.3628553,
    "photoInterieur": "../images/nationale.jpg",
    "anecdote": "La station doit son nom à la rue Nationale, baptisée après la Révolution de 1848 en hommage à la Garde nationale."
  },
  {
    "id": 39,
    "nom": "Chevaleret",
    "lignes": ["6"],
    "latitude": 48.8349549,
    "longitude": 2.3680817,
    "photoInterieur": "../images/chevaleret.jpg",
    "anecdote": "La station porte le nom de la rue du Chevaleret, laquelle tient son nom d'un lieu-dit de la commune d'Ivry-sur-Seine où elle était située autrefois."
  },
  {
    "id": 40,
    "nom": "Quai de la Gare",
    "lignes": ["6"],
    "latitude": 48.8370762,
    "longitude": 2.3729066,
    "photoInterieur": "../images/quai_de_la_gare.jpg",
    "anecdote": "La station se trouve près de la Seine et de la Bibliothèque nationale de France, sur le site François-Mitterrand."
  },
  {
    "id": 41,
    "nom": "Wagram",
    "lignes": ["3"],
    "latitude": 48.883935,
    "longitude": 2.304236,
    "photoInterieur": "../images/wagram.webp",
    "anecdote": "La station porte le nom de la bataille de Wagram, en Autriche, remportée par Napoléon Ier en 1809."
  },
  {
    "id": 42,
    "nom": "Pereire",
    "lignes": ["3"],
    "latitude": 48.8847004,
    "longitude": 2.2989827,
    "photoInterieur": "../images/pereire.jpg",
    "anecdote": "La station rend hommage aux frères Émile et Isaac Pereire, entrepreneurs et figures importantes du développement économique du XIXe siècle."
  },
  {
    "id": 43,
    "nom": "Porte de Champerret",
    "lignes": ["3"],
    "latitude": 48.8859272,
    "longitude": 2.2934906,
    "photoInterieur": "../images/porte_de_champerret.jpg",
    "anecdote": "Son nom rappelle l'ancienne porte de Champerret, aménagée dans les fortifications qui entouraient Paris au XIXe siècle."
  },
  {
    "id": 44,
    "nom": "Vaugirard",
    "lignes": ["12"],
    "latitude": 48.8395785,
    "longitude": 2.3012923,
    "photoInterieur": "../images/vaugirard.jpg",
    "anecdote": "Le quartier tire son nom de l'ancien village de Vaugirard, annexé à Paris en 1860."
  },
  {
    "id": 45,
    "nom": "Volontaires",
    "lignes": ["12"],
    "latitude": 48.8415194,
    "longitude": 2.3080031,
    "photoInterieur": "../images/volontaires.jpg",
    "anecdote": "La station doit son nom à une ancienne impasse transformée en ruelle par des habitants volontaires en 1822, avant qu’un « s » ne soit ajouté en hommage aux soldats volontaires de l’an II de la Révolution."
  },
  {
    "id": 46,
    "nom": "Falguière",
    "lignes": ["12"],
    "latitude": 48.8443954,
    "longitude": 2.3175634,
    "photoInterieur": "../images/falguiere.jpg",
    "anecdote": "La station rend hommage au sculpteur français Alexandre Falguière, connu notamment pour ses œuvres réalisées au XIXe siècle."
  },
  {
    "id": 47,
    "nom": "La Motte-Picquet - Grenelle",
    "lignes": ["6", "8", "10"],
    "latitude": 48.8489809,
    "longitude": 2.2981916,
    "photoInterieur": "../images/la_motte_picquet_grenelle.jpg",
    "anecdote": "La station porte le nom de l'amiral Toussaint-Guillaume Picquet de La Motte, officier de marine français du XVIIIe siècle."
  },
  {
    "id": 48,
    "nom": "Cambronne",
    "lignes": ["6"],
    "latitude": 48.8475338,
    "longitude": 2.3029524,
    "photoInterieur": "../images/cambronne.jpg",
    "anecdote": "La station porte le nom du général Pierre Cambronne, connu pour sa participation aux guerres napoléonienne à Waterloo en 1815."
  },
  {
    "id": 49,
    "nom": "Dupleix",
    "lignes": ["6"],
    "latitude": 48.8504212,
    "longitude": 2.2936685,
    "photoInterieur": "../images/dupleix.jpg",
    "anecdote": "La station rend hommage à Joseph François Dupleix, administrateur français qui fut gouverneur général des établissements français en Inde au XVIIIe siècle."
  },
  {
    "id": 50,
    "nom": "Varenne",
    "lignes": ["13"],
    "latitude": 48.856845,
    "longitude": 2.315197,
    "photoInterieur": "../images/varenne.jpg",
    "anecdote": "Depuis 1978, des reproductions du Penseur et d'une sculpture d'Honoré de Balzac d'Auguste Rodin trônent sur le quai central, transformant la station en avant-goût du musée Rodin tout proche."
  }
];
