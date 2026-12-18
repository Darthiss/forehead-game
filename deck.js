// deck.js: all game content (clues, character pairs, display and lookup metadata).
// Loaded by index.html via <script src> and by Node tools via require().
// Changing anything here changes what a seed deals, so both phones must run the same version.

// ============================================================================
// LEGACY DECK (pre engine v2): GROUPS, CONTEXT_LABELS, SEARCH_OVERRIDES.
// Phase 2 audits these and moves what survives into CHARACTERS / CATEGORIES
// below, so this section shrinks to nothing. See docs/BACKLOG.md.
// ============================================================================

// Each entry is a shared CLUE plus a pool of at least 2 character pairs that fit it.
// A pair is a [nameA, nameB] tuple.
const GROUPS = [








  // ---- ARGENTINA ----
  {clue:"Both of your characters have a name that alone can make an entire stadium erupt.", pairs:[
    ["Lionel Messi","Diego Maradona"], ["Ángel Di María","Gabriel Batistuta"]
  ]},
  {clue:"Both of your characters have lyrics that get quoted by people who don't even know who wrote them.", pairs:[
    ["Gustavo Cerati","Charly García"], ["Fito Páez","Andrés Calamaro"]
  ]},
  {clue:"Both of your characters have a face you've definitely seen in half the movies your parents own.", pairs:[
    ["Ricardo Darín","Guillermo Francella"], ["Diego Peretti","Leonardo Sbaraglia"]
  ]},
  {clue:"Both of your characters have been on Argentine television longer than some marriages last.", pairs:[
    ["Susana Giménez","Mirtha Legrand"], ["Jorge Rial","Andy Kusnetzoff"]
  ]},
  {clue:"Both of your characters went from a niche teen fanbase to genuinely mainstream pop stardom.", pairs:[
    ["Lali Espósito","Tini Stoessel"], ["Emilia Mernes","María Becerra"]
  ]},
  {clue:"Both of your characters have a track that's definitely played at a party you've been to.", pairs:[
    ["Duki","Bizarrap"], ["Trueno","Nicki Nicole"]
  ]},
  {clue:"Both of your characters made being over-the-top on Argentine TV basically their whole career.", pairs:[
    ["Marcelo Tinelli","Ricardo Fort"], ["Moria Casán","Jorge Rial"]
  ]},

  // ---- WEIRD INTERNET COMBOS ----
  {clue:"Both of your characters are blue from head to toe, no exceptions.", pairs:[
    ["Cookie Monster","Ice King"], ["A Smurf","Sulley"]
  ]},
  {clue:"Both of your characters are people you've probably seen on TV before you could even read.", pairs:[
    ["Peppa Pig","Count von Count"], ["Bluey Heeler","Elmo"]
  ]},
  {clue:"Both of your characters have ended up as playable skins in the same battle royale game.", pairs:[
    ["Edward Scissorhands","Paul Atreides"], ["John Wick","Naruto"]
  ]},
  {clue:"Both of your characters were built to scare you, but the internet decided they were funny.", pairs:[
    ["The Babadook","Slenderman"], ["Freddy Fazbear","Momo"]
  ]},
  {clue:"Both of your characters are hidden somewhere, and finding them is basically the entire point of the game.", pairs:[
    ["Waldo","Carmen Sandiego"], ["The Loch Ness Monster","Bigfoot"]
  ]},
  {clue:"Both of your characters have a cheerful face that some people find deeply unsettling.", pairs:[
    ["Pennywise","Ronald McDonald"], ["Barney the Dinosaur","The Teletubbies' Sun Baby"]
  ]},
  {clue:"Both of your characters treat deduction as basically their superpower, no cape required for one of them.", pairs:[
    ["Batman","Sherlock Holmes"], ["Inspector Gadget","Scooby-Doo"]
  ]},
  {clue:"Both of your characters break the rules of their own reality just to make a joke.", pairs:[
    ["Deadpool","The Mask"], ["Bugs Bunny","The Genie"]
  ]},
  {clue:"Both of your characters have a holiday that practically exists because of who they are.", pairs:[
    ["Jack Skellington","The Grinch"], ["Santa Claus","Cupid"]
  ]},
  {clue:"Both of your characters are part machine, part something that used to be human, or still is.", pairs:[
    ["The Terminator","RoboCop"], ["Darth Vader","Cyborg"]
  ]},
  {clue:"Both of your characters are an innocent-looking toy that you really shouldn't trust.", pairs:[
    ["Chucky","Annabelle"], ["M3GAN","Slappy the Dummy"]
  ]},
  {clue:"Both of your characters have a smile that's the unsettling part.", pairs:[
    ["The Cheshire Cat","The Joker"], ["The Mask","The Joker"]
  ]},
  {clue:"Both of your characters have never had anyone actually see what's underneath.", pairs:[
    ["Among Us Crewmate","Shy Guy"], ["Michael Myers","V (V for Vendetta)"]
  ]},

  // ---- NEW BATCH ----
  {clue:"Both of your characters are perfectly round.", pairs:[
    ["The Death Star","The Red Bird"], ["BB-8","Kirby"]
  ]},
  {clue:"Both of your characters wear glasses.", pairs:[
    ["Mandark","The Brown M&M"], ["Velma Dinkley","Clark Kent"]
  ]},
  {clue:"Both of your characters are talking inanimate objects.", pairs:[
    ["The Sorting Hat","Backpack"], ["Mr. Potato Head","Chip the Teacup"]
  ]},
  {clue:"Both of your characters star in a video game named entirely after them.", pairs:[
    ["Spyro the Dragon","Pac-Man"], ["Kirby","Sonic the Hedgehog"]
  ]},

  // ---- BOB'S BURGERS ----
  {clue:"Both of your characters are painfully awkward and weirdly proud of it.", pairs:[
    ["Tina Belcher","Napoleon Dynamite"], ["Luna Lovegood","Squidward Tentacles"]
  ]},
  {clue:"Both of your characters are loud, a little ridiculous, and somehow the best part of every scene.", pairs:[
    ["Gene Belcher","Kronk"], ["Donkey","Olaf"]
  ]},
  {clue:"Both of your characters are far too clever and scheming for their actual age.", pairs:[
    ["Louise Belcher","Stewie Griffin"], ["Vanellope von Schweetz","Angelica Pickles"]
  ]},
  {clue:"Both of your characters break into song like it's the most natural thing in the world.", pairs:[
    ["Linda Belcher","Ursula"], ["The Genie","Elsa"]
  ]},

  // ---- MORE FROM THE FILM LIST ----
  {clue:"Both of your characters prove that anyone can do the big city job everyone said they couldn't.", pairs:[
    ["Judy Hopps","Remy"], ["Vanellope von Schweetz","Nemo"]
  ]},
  {clue:"Both of your characters refuse to let anything ruin their good mood.", pairs:[
    ["Joy (Inside Out)","SpongeBob SquarePants"], ["Olaf","Po"]
  ]},
  {clue:"Both of your characters' whole arc is about needing a bigger heart.", pairs:[
    ["The Tin Man","The Grinch"], ["The Beast","The Iron Giant"]
  ]},
  {clue:"Both of your characters are ancient, terrifying, and honestly shouldn't still be alive.", pairs:[
    ["The T-Rex","Godzilla"], ["Velociraptor","The Kraken"]
  ]},
  {clue:"Both of your characters are dead and handling it remarkably well.", pairs:[
    ["Hector Rivera","The Corpse Bride"], ["Beetlejuice","Casper"]
  ]},
  {clue:"Both of your characters are the family member nobody wants to bring up.", pairs:[
    ["Bruno Madrigal","Voldemort"], ["Beetlejuice","Bloody Mary"]
  ]},

  // ---- MORE SHOWS AND WORLDS ----
  {clue:"Both of your characters investigate every mystery with an almost unsettling amount of enthusiasm.", pairs:[
    ["Agent Dale Cooper","Dora the Explorer"], ["Sherlock Holmes","SpongeBob SquarePants"]
  ]},
  {clue:"Both of your characters seem perfect on the outside, but everyone in town has a secret about them.", pairs:[
    ["Laura Palmer","Regina George"], ["Dorian Gray","Two-Face"]
  ]},
  {clue:"Both of your characters got a little too trapped in a story that wasn't supposed to be real.", pairs:[
    ["Alan Wake","Jack Torrance"], ["Truman Burbank","Neo"]
  ]},
  {clue:"Both of your characters run their entire operation from a throne they never bother getting up from.", pairs:[
    ["Jabba the Hutt","King Candy"], ["Jafar","Scar"]
  ]},
  {clue:"Both of your characters are lovable scoundrels who somehow always come through in the end.", pairs:[
    ["Han Solo","Jack Sparrow"], ["Lando Calrissian","Danny Ocean"]
  ]},
  {clue:"Both of your characters only need one eye to see the whole picture.", pairs:[
    ["Mike Wazowski","The Eye of Sauron"], ["Stuart the Minion","Cyclops"]
  ]},
  {clue:"Both of your characters can turn into (or already are) a massive, fire-breathing problem.", pairs:[
    ["Maleficent","Smaug"], ["Mushu","Toothless"]
  ]},
  {clue:"Both of your characters will do anything to get out of doing their actual job.", pairs:[
    ["Rigby","Garfield"], ["Mordecai","Shaggy"]
  ]},
  {clue:"Both of your characters are technically just the family pet, but nobody treats them that way.", pairs:[
    ["Darwin Watterson","Perry the Platypus"], ["Scooby-Doo","Pascal"]
  ]},
  {clue:"Both of your characters are talented, self-destructive, and their own worst enemy.", pairs:[
    ["BoJack Horseman","Tony Stark"], ["Walter White","Anakin Skywalker"]
  ]},
  {clue:"Both of your characters love a good riddle way more than is socially acceptable.", pairs:[
    ["The Riddler","The Mad Hatter"], ["Willy Wonka","The Cheshire Cat"]
  ]},
  {clue:"Both of your characters are magical beings whose entire existence revolves around serving someone else.", pairs:[
    ["Dobby","The Genie"], ["R2-D2","Alfred Pennyworth"]
  ]},
  {clue:"Both of your characters would do anything to protect their one precious treasure.", pairs:[
    ["Gollum","Scrooge McDuck"], ["Smaug","King Midas"]
  ]},
  {clue:"Both of your characters are a fiercely loyal animal companion who'd do anything for their human.", pairs:[
    ["Toothless","Maximus"], ["Falkor","Pascal"]
  ]}
];

// Short "from ___" labels shown under a character's name when the name
// alone is too generic or ambiguous to place (e.g. "Tom", "Rey", "Data").
// Characters that are already unambiguous (Harry Potter, Gandalf, etc.)
// simply aren't in this map, so no subtitle appears for them.
const CONTEXT_LABELS = {
  "Tom":"Tom and Jerry", "Jerry":"Tom and Jerry",
  "Alice":"Alice in Wonderland", "Maria":"West Side Story",
  "Tony":"West Side Story", "Kim":"Miss Saigon",
  "The Genie":"Aladdin", "Data":"Star Trek",
  "Backpack":"Dora the Explorer", "Chip the Teacup":"Beauty and the Beast",
  "The Beast":"Beauty and the Beast", "The Red Bird":"Angry Birds",
  "The Brown M&M":"M&M's mascots", "Green M&M":"M&M's mascots",
  "A Smurf":"The Smurfs", "The Eye of Sauron":"The Lord of the Rings",
  "Stuart the Minion":"Despicable Me", "King Candy":"Wreck-It Ralph",
  "Foot Soldier":"Teenage Mutant Ninja Turtles", "Storm":"X-Men",
  "Scar":"The Lion King", "Donkey":"Shrek", "Olaf":"Frozen",
  "Paul":"a 2011 sci-fi comedy", "Rey":"Star Wars",
  "Momo":"an internet horror legend", "Cyborg":"Teen Titans / DC Comics",
  "Cyclops":"X-Men", "Odie":"Garfield", "Neo":"The Matrix"
};

// For a handful of names, appending "(Context)" to the plain name still
// wouldn't match how Wikipedia actually titles the article, so we give
// those a fully custom search string instead.
const SEARCH_OVERRIDES = {
  "The Eye of Sauron":"Sauron", "Stuart the Minion":"Minions (film)",
  "Jerry":"Jerry Mouse", "Tom":"Tom Cat (Tom and Jerry)",
  "Rey":"Rey (Star Wars)", "Storm":"Storm (Marvel Comics)",
  "Scar":"Scar (The Lion King)", "Donkey":"Donkey (Shrek)",
  "Olaf":"Olaf (Frozen)", "Cyborg":"Cyborg (DC Comics)",
  "Cyclops":"Cyclops (Marvel Comics)", "Foot Soldier":"Foot Clan",
  "Momo":"Momo Challenge", "Backpack":"Backpack (Dora the Explorer)",
  "The Beast":"Beast (Beauty and the Beast)",
  "Chip the Teacup":"Chip (Beauty and the Beast)",
  "The Genie":"Genie (Aladdin)", "Data":"Data (Star Trek)",
  "Alice":"Alice (Alice's Adventures in Wonderland)",
  "Maria":"Maria (West Side Story)", "Tony":"Tony (West Side Story)",
  "Kim":"Kim (Miss Saigon)", "The Red Bird":"Red (Angry Birds)",
  "Paul":"Paul (2011 film)"
};

// ============================================================================
// ENGINE V2 DECK. Rules for clues and members: docs/CLUE_GUIDE.md.
// Check after every edit: node tools/validate.js
// ============================================================================

// Every character that can be dealt: display name -> details.
//   from: where they're from, shown as "from X" (reads after the word "from":
//         "Shrek", "the Bible", "the animal kingdom", "Super Mario").
//   u:    the shared world used to keep pairs apart; defaults to `from`.
//         Characters of one world never pair (all Marvel = "Marvel").
//         u: false means no world at all (real animals): pairs with anyone.
//   wiki: the Wikipedia article title for the picture, when it isn't the name.
const CHARACTERS = {
  // Real animals
  "Seahorse":       { from: "the animal kingdom", u: false },
  "Sea urchin":     { from: "the animal kingdom", u: false },
  "Octopus":        { from: "the animal kingdom", u: false },
  "Jellyfish":      { from: "the animal kingdom", u: false },
  "Shark":          { from: "the animal kingdom", u: false },
  "Dolphin":        { from: "the animal kingdom", u: false },

  // Myth, religion, real people
  "Jesus":          { from: "the Bible" },
  "Goliath":        { from: "the Bible" },
  "Polyphemus":     { from: "The Odyssey", u: "Greek mythology" },
  "Frank Abagnale": { from: "Catch Me If You Can" },

  // Animation: films
  "Nemo":           { from: "Finding Nemo", wiki: "Finding Nemo" },
  "Dory":           { from: "Finding Nemo", wiki: "Dory (Finding Nemo)" },
  "Hank":           { from: "Finding Dory", u: "Finding Nemo", wiki: "Finding Dory" },
  "Sebastian":      { from: "The Little Mermaid", wiki: "List of The Little Mermaid characters" },
  "Baymax":         { from: "Big Hero 6" },
  "Rapunzel":       { from: "Tangled", wiki: "Rapunzel (Tangled)" },
  "Ginormica":      { from: "Monsters vs Aliens", wiki: "Monsters vs. Aliens" },
  "B.O.B.":         { from: "Monsters vs Aliens", wiki: "Monsters vs. Aliens" },
  "Vanellope von Schweetz": { from: "Wreck-It Ralph", wiki: "Ralph Breaks the Internet" },
  "Fiona":          { from: "Shrek", wiki: "Princess Fiona" },
  "Shrek":          { from: "Shrek", wiki: "Shrek (character)" },
  "Puss in Boots":  { from: "Puss in Boots", u: "Shrek", wiki: "Puss in Boots (Shrek)" },
  "Merida":         { from: "Brave", wiki: "Merida (Brave)" },
  "Tiana":          { from: "The Princess and the Frog", wiki: "Tiana (The Princess and the Frog)" },
  "Jasmine":        { from: "Aladdin", wiki: "Jasmine (Aladdin)" },
  "Mulan":          { from: "Mulan", wiki: "Mulan (1998 film)" },
  "San":            { from: "Princess Mononoke", wiki: "Princess Mononoke" },
  "Hiccup":         { from: "How to Train Your Dragon", wiki: "How to Train Your Dragon (2010 film)" },
  "Po":             { from: "Kung Fu Panda", wiki: "Po (Kung Fu Panda)" },
  "Megamind":       { from: "Megamind" },
  "Alex the Lion":  { from: "Madagascar", wiki: "Madagascar (2005 film)" },
  "Mr. Wolf":       { from: "The Bad Guys", wiki: "The Bad Guys (film)" },
  "Barry B. Benson": { from: "Bee Movie", wiki: "Bee Movie" },
  "Roz":            { from: "The Wild Robot", wiki: "The Wild Robot" },
  "The Grinch":     { from: "How the Grinch Stole Christmas", wiki: "Grinch" },
  "Godzilla":       { from: "Godzilla" },
  "King Kong":      { from: "King Kong" },
  "The Iron Giant": { from: "The Iron Giant" },
  "E.T.":           { from: "E.T. the Extra-Terrestrial", wiki: "E.T. (character)" },

  // Animation: TV and classic cartoons
  "Squidward Tentacles": { from: "SpongeBob SquarePants", wiki: "List of SpongeBob SquarePants characters" },
  "Patrick Star":   { from: "SpongeBob SquarePants" },
  "Dr. Hibbert":    { from: "The Simpsons" },
  "Homer Simpson":  { from: "The Simpsons" },
  "Katara":         { from: "Avatar: The Last Airbender", wiki: "Katara (Avatar: The Last Airbender)" },
  "Azula":          { from: "Avatar: The Last Airbender" },
  "Bean":           { from: "Disenchantment", wiki: "Disenchantment (TV series)" },
  "Rick Sanchez":   { from: "Rick and Morty" },
  "Team Rocket":    { from: "Pokémon" },
  "Snorlax":        { from: "Pokémon" },
  "Robbie Rotten":  { from: "LazyTown" },
  "Bob the Builder": { from: "Bob the Builder" },
  "Mickey Mouse":   { from: "Disney cartoons" },
  "Bugs Bunny":     { from: "Looney Tunes" },
  "Garfield":       { from: "the Garfield comics" },
  "Shaggy":         { from: "Scooby-Doo", wiki: "Shaggy Rogers" },
  "Kermit the Frog": { from: "The Muppets" },
  "Winnie the Pooh": { from: "The Many Adventures of Winnie the Pooh", wiki: "Winnie-the-Pooh" },

  // Live action
  "Dr. House":      { from: "House", wiki: "Gregory House" },
  "Joey Tribbiani": { from: "Friends" },
  "Princess Leia":  { from: "Star Wars" },
  "Mia Thermopolis": { from: "The Princess Diaries", wiki: "The Princess Diaries (film)" },
  "Buttercup":      { from: "The Princess Bride", wiki: "The Princess Bride" },
  "Fezzik":         { from: "The Princess Bride", wiki: "The Princess Bride" },
  "Hagrid":         { from: "Harry Potter", u: "Wizarding World" },
  "Doctor Strange": { from: "Doctor Strange", u: "Marvel" },
  "Loki":           { from: "Thor", u: "Marvel", wiki: "Loki (Marvel Cinematic Universe)" },
  "Mrs. Doubtfire": { from: "Mrs. Doubtfire" },
  "The Copeland brothers": { from: "White Chicks", wiki: "White Chicks" },
  "Augustus Gloop": { from: "Charlie and the Chocolate Factory", wiki: "Charlie and the Chocolate Factory (film)" },

  // ---- Added in Phase 2.1a (legacy groups 1-20) ----
  // Myth, legend, history, books
  "Merlin":         { from: "Arthurian legend" },
  "Hercules":       { from: "Hercules", u: "Greek mythology", wiki: "Hercules (1997 film)" },
  "Samson":         { from: "the Bible" },
  "Blackbeard":     { from: "history" },
  "Dracula":        { from: "Dracula", wiki: "Count Dracula" },
  "Nosferatu":      { from: "Nosferatu", wiki: "Count Orlok" },
  "Frankenstein's Monster": { from: "Frankenstein", wiki: "Frankenstein's monster" },
  "The Kraken":     { from: "sea legends", wiki: "Kraken" },
  "Robin Hood":     { from: "English folklore" },
  "Scooby-Doo":     { from: "Scooby-Doo", wiki: "Scooby-Doo (character)" },
  "Detective Pikachu": { from: "Detective Pikachu", u: "Pokémon", wiki: "Detective Pikachu (film)" },
  "Obelix":         { from: "Asterix" },
  "Popeye":         { from: "Popeye" },
  "Topo Gigio":     { from: "Topo Gigio" },
  "Leo the MGM Lion": { from: "the MGM logo", wiki: "Leo the Lion (MGM)" },
  "Green M&M":      { from: "M&M's ads", wiki: "M&M's" },
  "Miss Piggy":     { from: "The Muppets" },
  "Slappy the Dummy": { from: "Goosebumps" },
  "Casper":         { from: "Casper", wiki: "Casper the Friendly Ghost" },
  "Danny Phantom":  { from: "Danny Phantom" },
  "Inspector Gadget": { from: "Inspector Gadget" },
  "Carmen Sandiego": { from: "Carmen Sandiego" },
  "Swiper":         { from: "Dora the Explorer", wiki: "Dora the Explorer" },
  "Scrooge McDuck": { from: "DuckTales" },
  "Mr. Burns":      { from: "The Simpsons" },
  "Edna Krabappel": { from: "The Simpsons" },
  "Ebenezer Scrooge": { from: "A Christmas Carol" },
  "Jacob Marley":   { from: "A Christmas Carol" },
  "Plankton":       { from: "SpongeBob SquarePants", wiki: "Plankton and Karen" },
  "SpongeBob SquarePants": { from: "SpongeBob SquarePants", wiki: "SpongeBob SquarePants (character)" },
  "Sherlock Holmes": { from: "Sherlock" },
  "Agent Dale Cooper": { from: "Twin Peaks", wiki: "Dale Cooper" },
  "The Demogorgon": { from: "Stranger Things", wiki: "Stranger Things season 1" },
  "The Professor":  { from: "Money Heist", wiki: "Álvaro Morte" },
  "Jinx":           { from: "Arcane", wiki: "Jinx (League of Legends)" },

  // Animation: Disney, Pixar, DreamWorks, others
  "Ariel":          { from: "The Little Mermaid", wiki: "Ariel (The Little Mermaid)" },
  "Flounder":       { from: "The Little Mermaid", wiki: "List of The Little Mermaid characters" },
  "Ursula":         { from: "The Little Mermaid", wiki: "Ursula (The Little Mermaid)" },
  "Elsa":           { from: "Frozen", wiki: "Elsa (Frozen)" },
  "The Genie":      { from: "Aladdin", wiki: "Genie (Disney)" },
  "Aladdin":        { from: "Aladdin", wiki: "Aladdin (Disney character)" },
  "Rajah":          { from: "Aladdin", wiki: "List of Disney's Aladdin characters" },
  "The Fairy Godmother": { from: "Cinderella", wiki: "Fairy Godmother" },
  "Cinderella":     { from: "Cinderella", wiki: "Cinderella (Disney character)" },
  "Snow White":     { from: "Snow White and the Seven Dwarfs", wiki: "Snow White (Disney character)" },
  "Aurora":         { from: "Sleeping Beauty", wiki: "Aurora (Sleeping Beauty)" },
  "Maleficent":     { from: "Sleeping Beauty" },
  "Pinocchio":      { from: "Pinocchio", wiki: "Pinocchio (1940 film)" },
  "The Blue Fairy": { from: "Pinocchio", wiki: "Fairy with Turquoise Hair" },
  "Simba":          { from: "The Lion King" },
  "Shere Khan":     { from: "The Jungle Book" },
  "Bagheera":       { from: "The Jungle Book" },
  "Tigger":         { from: "The Many Adventures of Winnie the Pooh" },
  "Captain Hook":   { from: "Peter Pan" },
  "Flynn Rider":    { from: "Tangled" },
  "Maximus":        { from: "Tangled", wiki: "Tangled" },
  "Pascal":         { from: "Tangled", wiki: "Tangled" },
  "Long John Silver": { from: "Treasure Planet", wiki: "Treasure Planet" },
  "Woody":          { from: "Toy Story", wiki: "Woody (Toy Story)" },
  "Buzz Lightyear": { from: "Toy Story" },
  "Rex":            { from: "Toy Story", wiki: "Toy Story 2" },
  "Mike Wazowski":  { from: "Monsters, Inc." },
  "Sulley":         { from: "Monsters, Inc.", wiki: "Monsters, Inc." },
  "Disgust":        { from: "Inside Out", wiki: "Inside Out" },
  "Mr. Incredible": { from: "The Incredibles" },
  "WALL-E":         { from: "WALL-E", wiki: "WALL-E (character)" },
  "Luca":           { from: "Luca", wiki: "Luca (2021 film)" },
  "Oscar":          { from: "Shark Tale", wiki: "Shark Tale" },
  "Tigress":        { from: "Kung Fu Panda", wiki: "Kung Fu Panda (film)" },
  "Master Shifu":   { from: "Kung Fu Panda", wiki: "Kung Fu Panda (film)" },
  "Toothless":      { from: "How to Train Your Dragon", wiki: "How to Train Your Dragon (2010 film)" },
  "Gru":            { from: "Despicable Me" },
  "Rodney Copperbottom": { from: "Robots", wiki: "Robots (2005 film)" },
  "Emmet":          { from: "The Lego Movie", wiki: "The Lego Movie" },
  "Wreck-It Ralph": { from: "Wreck-It Ralph" },
  "Totoro":         { from: "My Neighbor Totoro", wiki: "My Neighbor Totoro" },
  "Howl":           { from: "Howl's Moving Castle", wiki: "Howl's Moving Castle (film)" },
  "Ponyo":          { from: "Ponyo" },
  "Gromit":         { from: "Wallace & Gromit", wiki: "Wallace & Gromit: The Curse of the Were-Rabbit" },
  "The Cat":        { from: "Flow", wiki: "Flow (2024 film)" },
  "Robot":          { from: "Robot Dreams", wiki: "Robot Dreams (film)" },
  "Dog":            { from: "Robot Dreams", wiki: "Robot Dreams (film)" },

  // Live action and franchises
  "Harry Potter":   { from: "Harry Potter", u: "Wizarding World", wiki: "Harry Potter (character)" },
  "Dumbledore":     { from: "Harry Potter", u: "Wizarding World", wiki: "Albus Dumbledore" },
  "Voldemort":      { from: "Harry Potter", u: "Wizarding World" },
  "Moaning Myrtle": { from: "Harry Potter", u: "Wizarding World", wiki: "Harry Potter and the Chamber of Secrets (film)" },
  "Hedwig":         { from: "Harry Potter", u: "Wizarding World", wiki: "Harry Potter and the Philosopher's Stone (film)" },
  "Gandalf":        { from: "The Lord of the Rings" },
  "Gollum":         { from: "The Lord of the Rings" },
  "Yoda":           { from: "Star Wars" },
  "Darth Vader":    { from: "Star Wars" },
  "R2-D2":          { from: "Star Wars" },
  "BB-8":           { from: "Star Wars" },
  "Grogu":          { from: "The Mandalorian", u: "Star Wars" },
  "Hondo Ohnaka":   { from: "Star Wars: The Clone Wars", u: "Star Wars", wiki: "Star Wars: The Clone Wars" },
  "Iron Man":       { from: "Iron Man", u: "Marvel" },
  "Hulk":           { from: "The Avengers", u: "Marvel" },
  "Thor":           { from: "Thor", u: "Marvel", wiki: "Thor (Marvel Cinematic Universe)" },
  "Luke Cage":      { from: "Luke Cage", u: "Marvel" },
  "Wanda Maximoff": { from: "WandaVision", u: "Marvel", wiki: "Wanda Maximoff (Marvel Cinematic Universe)" },
  "Ultron":         { from: "Avengers: Age of Ultron", u: "Marvel" },
  "Blade":          { from: "Blade", u: "Marvel", wiki: "Blade (character)" },
  "Dark Phoenix":   { from: "X-Men", u: "Marvel", wiki: "Jean Grey" },
  "Batman":         { from: "Batman", u: "DC" },
  "Two-Face":       { from: "The Dark Knight", u: "DC" },
  "Catwoman":       { from: "The Batman", u: "DC" },
  "Superman":       { from: "Superman", u: "DC" },
  "Wonder Woman":   { from: "Wonder Woman", u: "DC" },
  "Aquaman":        { from: "Aquaman", u: "DC" },
  "John Constantine": { from: "Constantine", wiki: "Constantine (film)" },
  "Jack Sparrow":   { from: "Pirates of the Caribbean" },
  "Captain Barbossa": { from: "Pirates of the Caribbean", wiki: "Hector Barbossa" },
  "The Dread Pirate Roberts": { from: "The Princess Bride", wiki: "The Princess Bride" },
  "Aslan":          { from: "The Chronicles of Narnia" },
  "The Cowardly Lion": { from: "The Wizard of Oz", wiki: "Cowardly Lion" },
  "Edward Cullen":  { from: "Twilight" },
  "Remmick":        { from: "Sinners", wiki: "Sinners (2025 film)" },
  "Winifred Sanderson": { from: "Hocus Pocus", wiki: "Hocus Pocus (1993 film)" },
  "Beetlejuice":    { from: "Beetlejuice" },
  "Slimer":         { from: "Ghostbusters" },
  "Willy Wonka":    { from: "Charlie and the Chocolate Factory" },
  "Jay Gatsby":     { from: "The Great Gatsby" },
  "Mark Zuckerberg": { from: "The Social Network" },
  "Benoit Blanc":   { from: "Knives Out" },
  "Danny Ocean":    { from: "Ocean's Eleven", wiki: "Ocean's Eleven" },
  "Mr. Miyagi":     { from: "The Karate Kid" },
  "Dewey Finn":     { from: "School of Rock", wiki: "School of Rock" },
  "John Keating":   { from: "Dead Poets Society", wiki: "Dead Poets Society" },
  "Barbie":         { from: "Barbie" },
  "Chucky":         { from: "Child's Play", wiki: "Chucky (Child's Play)" },
  "Annabelle":      { from: "The Conjuring", wiki: "Annabelle (doll)" },
  "The Terminator": { from: "The Terminator" },
  "Data":           { from: "Star Trek", wiki: "Data (Star Trek)" },

  // Video games
  "Mario":          { from: "Super Mario", u: "Nintendo" },
  "Link":           { from: "The Legend of Zelda", u: "Nintendo", wiki: "Link (The Legend of Zelda)" },
  "Sonic":          { from: "the Sonic games", wiki: "Sonic the Hedgehog (character)" },
  "Crash Bandicoot": { from: "the Crash Bandicoot games", wiki: "Crash Bandicoot (character)" },
  "Spyro":          { from: "the Spyro games", wiki: "Spyro (character)" },
  "Lara Croft":     { from: "Tomb Raider" },
  "Master Chief":   { from: "Halo", wiki: "Master Chief (Halo)" },
  "Cuphead":        { from: "Cuphead" },
  "Ellie":          { from: "The Last of Us", wiki: "Ellie (The Last of Us)" },
  // Son of Zeus in his games, so he never pairs with the Greek gods.
  "Kratos":         { from: "God of War", u: "Greek mythology", wiki: "Kratos (God of War)" },
  "Alan Wake":      { from: "the Alan Wake games" },
  "Jesse Faden":    { from: "Control", wiki: "Control (video game)" },
  "GLaDOS":         { from: "Portal" },
  "Chell":          { from: "Portal", wiki: "Chell (Portal)" },
  // Her dad is Dracula, so they share a world and are never paired.
  "Mavis":          { from: "Hotel Transylvania", u: "Dracula", wiki: "Hotel Transylvania (film)" },
  "Billy the Puppet": { from: "Saw" },

  // ---- Added in Phase 2.1b (legacy groups 21-40) ----
  "Zeus":           { from: "Greek mythology" },
  "Poseidon":       { from: "Greek mythology" },
  "Hades":          { from: "Hercules", u: "Greek mythology", wiki: "List of Disney's Hercules characters" },
  "Pain and Panic": { from: "Hercules", u: "Greek mythology", wiki: "Hercules (1997 film)" },
  "Anubis":         { from: "Egyptian mythology" },
  "God":            { from: "Evan Almighty", wiki: "Evan Almighty" },
  "Moses":          { from: "the Bible" },
  "Michael Jackson": { from: "pop music" },
  "Wally":          { from: "Where's Wally?", wiki: "Where's Wally?" },
  "Charlie Brown":  { from: "Peanuts" },
  "Jack Skellington": { from: "The Nightmare Before Christmas", wiki: "The Nightmare Before Christmas" },
  "Tom":            { from: "Tom and Jerry", wiki: "Tom Cat" },
  "Jerry":          { from: "Tom and Jerry", wiki: "Jerry Mouse" },
  "Sylvester":      { from: "Looney Tunes", wiki: "Sylvester the Cat" },
  "Speedy Gonzales": { from: "Looney Tunes" },
  "Marvin the Martian": { from: "Looney Tunes" },
  "Hello Kitty":    { from: "Sanrio" },
  "Azrael":         { from: "The Smurfs", wiki: "Gargamel" },
  "Goofy":          { from: "Disney cartoons" },
  "Snoopy":         { from: "Peanuts" },
  "Odie":           { from: "the Garfield comics", wiki: "The Garfield Movie" },
  "Courage":        { from: "Courage the Cowardly Dog", wiki: "Courage the Cowardly Dog" },
  "Perry the Platypus": { from: "Phineas and Ferb" },
  "Doofenshmirtz":  { from: "Phineas and Ferb", wiki: "Dr. Doofenshmirtz" },
  "Dexter":         { from: "Dexter's Laboratory", wiki: "Dexter's Laboratory" },
  "Jimmy Neutron":  { from: "Jimmy Neutron" },
  "Tommy Pickles":  { from: "Rugrats" },
  "Stewie Griffin": { from: "Family Guy" },
  "Maggie Simpson": { from: "The Simpsons" },
  "Gumball":        { from: "The Amazing World of Gumball", wiki: "Gumball Watterson" },
  "Rigby":          { from: "Regular Show", wiki: "Regular Show: The Movie" },
  "Bluey":          { from: "Bluey", wiki: "Bluey (TV series)" },
  "Aang":           { from: "Avatar: The Last Airbender" },
  "The Cheshire Cat": { from: "Alice in Wonderland", wiki: "Cheshire Cat" },
  "Peter Pan":      { from: "Peter Pan", wiki: "Peter Pan (1953 film)" },
  "Mr. Smee":       { from: "Peter Pan" },
  "Tarzan":         { from: "Tarzan", wiki: "Tarzan (1999 film)" },
  "Mowgli":         { from: "The Jungle Book" },
  "Gus":            { from: "Cinderella", wiki: "Cinderella (1950 film)" },
  "Bianca":         { from: "The Rescuers", wiki: "The Rescuers" },
  "Lady":           { from: "Lady and the Tramp", wiki: "Lady and the Tramp" },
  "Quasimodo":      { from: "The Hunchback of Notre Dame" },
  "The Hyenas":     { from: "The Lion King", wiki: "List of The Lion King (franchise) characters" },
  "Stitch":         { from: "Lilo & Stitch", wiki: "Stitch (Lilo & Stitch)" },
  "Kronk":          { from: "The Emperor's New Groove", wiki: "The Emperor's New Groove" },
  "Lewis":          { from: "Meet the Robinsons", wiki: "Meet the Robinsons" },
  "Remy":           { from: "Ratatouille", wiki: "Ratatouille (film)" },
  "Dug":            { from: "Up", wiki: "Up (2009 film)" },
  "Bolt":           { from: "Bolt", wiki: "Bolt (2008 film)" },
  "Slinky":         { from: "Toy Story", wiki: "Toy Story 2" },
  "Mr. Potato Head": { from: "Toy Story" },
  "The Little Green Men": { from: "Toy Story", wiki: "List of Toy Story characters" },
  "Jack-Jack":      { from: "The Incredibles", wiki: "Jack-Jack Attack" },
  "Boo":            { from: "Monsters, Inc.", wiki: "Monsters, Inc." },
  "The Minions":    { from: "Despicable Me", wiki: "Minions (Despicable Me)" },
  "Flint Lockwood": { from: "Cloudy with a Chance of Meatballs", wiki: "Cloudy with a Chance of Meatballs (film)" },
  "Hiro Hamada":    { from: "Big Hero 6", wiki: "Big Hero 6 (film)" },
  "The Boss Baby":  { from: "The Boss Baby" },
  "Baby Herman":    { from: "Who Framed Roger Rabbit", wiki: "Who Framed Roger Rabbit" },
  "Stuart Little":  { from: "Stuart Little" },
  "Splinter":       { from: "Teenage Mutant Ninja Turtles", wiki: "Splinter (Teenage Mutant Ninja Turtles)" },
  "Foot Soldiers":  { from: "Teenage Mutant Ninja Turtles", wiki: "Foot Clan" },
  "The Flying Monkeys": { from: "The Wizard of Oz", wiki: "Winged monkeys" },
  "Luke Skywalker": { from: "Star Wars" },
  "Stormtroopers":  { from: "Star Wars", wiki: "Stormtrooper (Star Wars)" },
  "Legolas":        { from: "The Lord of the Rings", wiki: "The Lord of the Rings: The Fellowship of the Ring" },
  "Davy Jones":     { from: "Pirates of the Caribbean", wiki: "Davy Jones (Pirates of the Caribbean)" },
  "Black Widow":    { from: "The Avengers", u: "Marvel", wiki: "Natasha Romanoff (Marvel Cinematic Universe)" },
  "Groot":          { from: "Guardians of the Galaxy", u: "Marvel" },
  "Khonshu":        { from: "Moon Knight", u: "Marvel", wiki: "Khonsu" },
  "Thanos":         { from: "Avengers: Infinity War", u: "Marvel" },
  "The Ancient One": { from: "Doctor Strange", u: "Marvel", wiki: "Ancient One" },
  "Professor X":    { from: "X-Men", u: "Marvel" },
  "Lex Luthor":     { from: "Superman", u: "DC" },
  "Austin Powers":  { from: "Austin Powers", wiki: "Austin Powers (character)" },
  "Dr. Evil":       { from: "Austin Powers" },
  "James Bond":     { from: "the James Bond films" },
  "Ethan Hunt":     { from: "Mission: Impossible" },
  "Agent J":        { from: "Men in Black", wiki: "Men in Black (1997 film)" },
  "The Dude":       { from: "The Big Lebowski", wiki: "The Big Lebowski" },
  "Freddy Krueger": { from: "A Nightmare on Elm Street" },
  "Pugsley Addams": { from: "The Addams Family" },
  "Doc Brown":      { from: "Back to the Future", wiki: "Emmett Brown" },
  "Sheldon Cooper": { from: "The Big Bang Theory" },
  "Ross Geller":    { from: "Friends" },
  "Oppenheimer":    { from: "Oppenheimer", wiki: "J. Robert Oppenheimer" },
  "Victor Frankenstein": { from: "Frankenstein" },
  "Rocky":          { from: "Project Hail Mary", wiki: "Project Hail Mary (film)" },
  "Ryland Grace":   { from: "Project Hail Mary", wiki: "Project Hail Mary (film)" },

  // ---- Added in Phase 2.2 (sitcoms, video games, movies) ----
  "Hermione Granger": { from: "Harry Potter", u: "Wizarding World" },
  "Molly Weasley":  { from: "Harry Potter", u: "Wizarding World", wiki: "Julie Walters" },
  "Chewbacca":      { from: "Star Wars" },
  "Kylo Ren":       { from: "Star Wars" },
  "Reed Richards":  { from: "Fantastic Four", u: "Marvel", wiki: "Mister Fantastic" },
  "Sue Storm":      { from: "Fantastic Four", u: "Marvel", wiki: "Invisible Woman" },
  "Spider-Man":     { from: "Spider-Man", u: "Marvel" },
  "Daredevil":      { from: "Daredevil", u: "Marvel", wiki: "Daredevil (Marvel Comics character)" },
  "Bane":           { from: "The Dark Knight Rises", u: "DC", wiki: "Bane (DC Comics)" },
  "Rachel Green":   { from: "Friends" },
  "Monica Geller":  { from: "Friends" },
  "Phoebe Buffay":  { from: "Friends" },
  "Penny":          { from: "The Big Bang Theory", wiki: "Penny (The Big Bang Theory)" },
  "Phil Dunphy":    { from: "Modern Family", wiki: "Ty Burrell" },
  "Gloria Pritchett": { from: "Modern Family", wiki: "Sofía Vergara" },
  "Marge Simpson":  { from: "The Simpsons", wiki: "Simpson family" },
  "Bob Belcher":    { from: "Bob's Burgers" },
  "Linda Belcher":  { from: "Bob's Burgers", wiki: "List of Bob's Burgers characters" },
  "Bandit":         { from: "Bluey", wiki: "Bluey (TV series)" },
  "Mr. Krabs":      { from: "SpongeBob SquarePants" },
  "Joyce Byers":    { from: "Stranger Things" },
  "Cersei Lannister": { from: "Game of Thrones" },
  "Rick Grimes":    { from: "The Walking Dead" },
  "Joel":           { from: "The Last of Us", wiki: "Joel (The Last of Us)" },
  "Marlin":         { from: "Finding Nemo", wiki: "Finding Nemo" },
  "Mufasa":         { from: "The Lion King" },
  "King Triton":    { from: "The Little Mermaid", wiki: "List of The Little Mermaid characters" },
  "Elastigirl":     { from: "The Incredibles" },
  "Violet Parr":    { from: "The Incredibles" },
  "Dash":           { from: "The Incredibles", wiki: "The Incredibles" },
  "Randall":        { from: "Monsters, Inc.", wiki: "Monsters, Inc." },
  "Carl Fredricksen": { from: "Up" },
  "Russell":        { from: "Up", wiki: "Up (2009 film)" },
  "Charles Muntz":  { from: "Up", wiki: "Up (2009 film)" },
  "Anger":          { from: "Inside Out", wiki: "Inside Out" },
  "Lightning McQueen": { from: "Cars" },
  "Miguel":         { from: "Coco", wiki: "Coco (2017 film)" },
  "Queen Elinor":   { from: "Brave", wiki: "Brave (2012 film)" },
  "Mrs. Potts":     { from: "Beauty and the Beast", wiki: "Beauty and the Beast (1991 film)" },
  "Grumpy":         { from: "Snow White and the Seven Dwarfs", wiki: "Seven Dwarfs" },
  "Dumbo":          { from: "Dumbo" },
  "Mary Poppins":   { from: "Mary Poppins", wiki: "Mary Poppins (film)" },
  "Tinker Bell":    { from: "Peter Pan" },
  "Donald Duck":    { from: "Disney cartoons" },
  "Moana":          { from: "Moana", wiki: "Moana (character)" },
  "Milo Thatch":    { from: "Atlantis: The Lost Empire", wiki: "Atlantis: The Lost Empire" },
  "Morticia Addams": { from: "The Addams Family" },
  "Sarah Connor":   { from: "The Terminator", wiki: "Sarah Connor (Terminator)" },
  "Ghostface":      { from: "Scream", wiki: "Scream (1996 film)" },
  "The Phantom":    { from: "The Phantom of the Opera", wiki: "Erik (The Phantom of the Opera)" },
  "Neo":            { from: "The Matrix", wiki: "Neo (The Matrix)" },
  "Paul Atreides":  { from: "Dune" },
  "Frodo":          { from: "The Lord of the Rings", wiki: "The Lord of the Rings: The Fellowship of the Ring" },
  "Indiana Jones":  { from: "Raiders of the Lost Ark", wiki: "Raiders of the Lost Ark" },
  "Marty McFly":    { from: "Back to the Future" },
  "Forrest Gump":   { from: "Forrest Gump" },
  "Dora":           { from: "Dora the Explorer", wiki: "Dora the Explorer" },
  "Road Runner":    { from: "Looney Tunes", wiki: "Wile E. Coyote and the Road Runner" },
  "Pegasus":        { from: "Greek mythology" },
  "Noah":           { from: "the Bible" },
  "Christopher Columbus": { from: "history" },
  "Elvis Presley":  { from: "rock and roll" },
  "Jimi Hendrix":   { from: "rock music" },
  "Gustavo Cerati": { from: "Soda Stereo" },
  "Usain Bolt":     { from: "athletics" },
  "Cheetah":        { from: "the animal kingdom", u: false },

  // ---- Added in Phase 2.3 (mascots, animals, actors, musicals) ----
  "Ronald McDonald": { from: "McDonald's" },
  "The Michelin Man": { from: "Michelin ads", wiki: "Michelin Man" },
  "Mr. Peanut":     { from: "Planters ads" },
  "Duff Man":       { from: "The Simpsons", wiki: "Duffman" },
  "Stay Puft Marshmallow Man": { from: "Ghostbusters", wiki: "Ghostbusters" },
  "Snail":          { from: "the animal kingdom", u: false },
  "Earthworm":      { from: "the animal kingdom", u: false },
  "Porcupine":      { from: "the animal kingdom", u: false },
  "Pufferfish":     { from: "the animal kingdom", u: false, wiki: "Tetraodontidae" },
  "Ostrich":        { from: "the animal kingdom", u: false },
  "Kiwi":           { from: "the animal kingdom", u: false, wiki: "Kiwi (bird)" },
  "Emu":            { from: "the animal kingdom", u: false },
  "Dodo":           { from: "the animal kingdom", u: false },
  "Mole":           { from: "the animal kingdom", u: false, wiki: "Mole (animal)" },
  "Stegosaurus":    { from: "prehistory", u: false },
  "Mumble":         { from: "Happy Feet", wiki: "Happy Feet" },
  "Skipper":        { from: "Madagascar", wiki: "Penguins of Madagascar" },
  "Kevin":          { from: "Up", wiki: "Up (2009 film)" },
  "Flubber":        { from: "Flubber", wiki: "Flubber (film)" },
  "Bowser":         { from: "Super Mario", u: "Nintendo" },
  "Gary Oldman":    { from: "Hollywood", u: false },
  "Nicole Kidman":  { from: "Hollywood", u: false },
  "The Tin Man":    { from: "The Wizard of Oz", wiki: "Tin Woodman" },
  "The Elephant Man": { from: "The Elephant Man", wiki: "The Elephant Man (1980 film)" },
  "Jean Valjean":   { from: "Les Misérables" },
  "Fantine":        { from: "Les Misérables" },
  "Sweeney Todd":   { from: "Sweeney Todd" },
  "Andy Dufresne":  { from: "The Shawshank Redemption", wiki: "The Shawshank Redemption" },
  "Sirius Black":   { from: "Harry Potter", u: "Wizarding World" },
  "Hannibal Lecter": { from: "The Silence of the Lambs" },
  "Pennywise":      { from: "It" },
  "Mr. Fox":        { from: "Fantastic Mr. Fox", wiki: "Fantastic Mr. Fox (film)" },
  "Jack Dawson":    { from: "Titanic", wiki: "Titanic (1997 film)" },
  "Bob Ross":       { from: "The Joy of Painting" },
  "Vincent van Gogh": { from: "the art world", u: false },
  "Frida Kahlo":    { from: "the art world", u: false },
  "Pablo Picasso":  { from: "the art world", u: false },
  "Leonardo da Vinci": { from: "the art world", u: false },
  "Edward Scissorhands": { from: "Edward Scissorhands" },
  "Victor Van Dort": { from: "Corpse Bride", wiki: "Corpse Bride" },
  "Rango":          { from: "Rango", wiki: "Rango (2011 film)" },
  "Teddy Roosevelt": { from: "Night at the Museum", wiki: "Night at the Museum" },
  "Alan Parrish":   { from: "Jumanji", wiki: "Jumanji" },
  "Fender":         { from: "Robots", wiki: "Robots (2005 film)" },

  // Video games (gold)
  "Princess Peach": { from: "Super Mario", u: "Nintendo" },
  "Kirby":          { from: "the Kirby games", u: "Nintendo", wiki: "Kirby (character)" },
  "Pac-Man":        { from: "classic arcade games", wiki: "Pac-Man (character)" },
};

// One shared clue + every character it fits. Each category needs at least
// 6 members from at least 4 different worlds (checked by tools/validate.js).
//   kind: "specific" (clear membership: princesses, from DreamWorks)
//      or "generic" (a trait lots of characters share: eat a lot).
const CATEGORIES = [
  // The user's gold examples (docs/CLUE_GUIDE.md section 2).
  { id: "underwater-animals", kind: "specific", clue: "Both of you are animals that live underwater.",
    members: ["Seahorse", "Sea urchin", "Octopus", "Jellyfish", "Shark", "Dolphin",
              "Nemo", "Dory", "Hank", "Squidward Tentacles", "Patrick Star", "Sebastian"] },
  { id: "healers", kind: "specific", clue: "Both of you are healers.",
    members: ["Jesus", "Dr. Hibbert", "Dr. House", "Baymax", "Katara", "Doctor Strange", "Rapunzel"] },
  { id: "giants", kind: "specific", clue: "Both of you are giants.",
    members: ["Polyphemus", "King Kong", "Hagrid", "The Iron Giant", "Godzilla", "Ginormica",
              "Fezzik", "Goliath"] },
  { id: "eat-a-lot", kind: "generic", clue: "Both of you eat a lot.",
    members: ["Homer Simpson", "Kirby", "Garfield", "Winnie the Pooh", "Snorlax",
              "Shaggy", "Joey Tribbiani", "Po", "Augustus Gloop", "Pac-Man"] },
  { id: "princesses", kind: "specific", clue: "Both of you are princesses.",
    members: ["Azula", "Vanellope von Schweetz", "Princess Leia", "Fiona", "Mia Thermopolis",
              "Merida", "Tiana", "Jasmine", "Bean", "Princess Peach", "San", "Buttercup",
              "Cinderella", "Snow White", "Aurora", "Rapunzel"] },
  { id: "disguises", kind: "specific", clue: "Both of you wear disguises.",
    members: ["Team Rocket", "Robbie Rotten", "Mrs. Doubtfire", "Mulan", "Frank Abagnale",
              "The Copeland brothers", "Loki", "The Grinch"] },
  { id: "dreamworks", kind: "specific", clue: "Both of you are from DreamWorks movies.",
    members: ["B.O.B.", "Hiccup", "Shrek", "Po", "Megamind", "Alex the Lion", "Mr. Wolf",
              "Barry B. Benson", "Roz", "Puss in Boots"] },
  { id: "four-fingers", kind: "generic", clue: "Both of you have four fingers.",
    members: ["Bob the Builder", "E.T.", "Homer Simpson", "Mickey Mouse", "Bugs Bunny",
              "Rick Sanchez", "Kermit the Frog"] },

  // Phase 2.1a: rewritten or merged from legacy groups 1-20 (see docs/AUDIT.md).
  { id: "magic", kind: "specific", clue: "Both of you can do magic.",
    members: ["Harry Potter", "Gandalf", "Doctor Strange", "Merlin", "Wanda Maximoff", "Winifred Sanderson",
              "Howl", "Ursula", "Maleficent", "Elsa", "John Constantine", "The Genie", "The Fairy Godmother",
              "The Blue Fairy", "Hermione Granger"] },
  { id: "live-underwater", kind: "specific", clue: "Both of you live underwater.",
    members: ["Ariel", "Flounder", "Sebastian", "Nemo", "Dory", "SpongeBob SquarePants", "Patrick Star",
              "Squidward Tentacles", "Aquaman", "Ponyo", "Luca", "Oscar"] },
  { id: "rich", kind: "generic", clue: "Both of you are rich.",
    members: ["Batman", "Iron Man", "Scrooge McDuck", "Mr. Burns", "Jay Gatsby", "Willy Wonka",
              "Mark Zuckerberg", "Ebenezer Scrooge"] },
  { id: "green", kind: "generic", clue: "Both of you are green.",
    members: ["Shrek", "Hulk", "Green M&M", "Yoda", "The Grinch", "Kermit the Frog", "Mike Wazowski",
              "Disgust", "Rex", "Plankton", "Slimer"] },
  { id: "vampires", kind: "specific", clue: "Both of you are vampires.",
    members: ["Dracula", "Edward Cullen", "Blade", "Nosferatu", "Remmick", "Mavis"] },
  { id: "big-cats", kind: "specific", clue: "Both of you are big cats.",
    members: ["Simba", "Aslan", "Alex the Lion", "Leo the MGM Lion", "The Cowardly Lion",
              "Tigger", "Shere Khan", "Bagheera", "Tigress", "Rajah"] },
  { id: "super-strong", kind: "specific", clue: "Both of you are super strong.",
    members: ["Thor", "Hercules", "Wonder Woman", "Superman", "Popeye", "Mr. Incredible", "Luke Cage",
              "Obelix", "Samson", "Hulk", "Ginormica"] },
  { id: "pirates", kind: "specific", clue: "Both of you are pirates.",
    members: ["Jack Sparrow", "Captain Barbossa", "Long John Silver", "Captain Hook", "Blackbeard",
              "The Dread Pirate Roberts", "Hondo Ohnaka"] },
  { id: "detectives", kind: "specific", clue: "Both of you are detectives.",
    members: ["Sherlock Holmes", "Scooby-Doo", "Detective Pikachu", "Benoit Blanc",
              "Agent Dale Cooper", "Batman", "Inspector Gadget"] },
  { id: "teachers", kind: "specific", clue: "Both of you are teachers.",
    members: ["Yoda", "Dumbledore", "Master Shifu", "Mr. Miyagi", "Dewey Finn", "John Keating",
              "Edna Krabappel"] },
  { id: "changed-name", kind: "specific", clue: "Both of you changed your name.",
    members: ["Darth Vader", "Voldemort", "Two-Face", "Dark Phoenix", "Gollum", "Frank Abagnale"] },
  { id: "thieves", kind: "specific", clue: "Both of you are thieves.",
    members: ["Aladdin", "Robin Hood", "Danny Ocean", "Flynn Rider", "The Professor", "Mr. Wolf",
              "Catwoman", "Swiper", "Carmen Sandiego", "Gru", "Frank Abagnale"] },
  { id: "ghosts", kind: "specific", clue: "Both of you are ghosts.",
    members: ["Casper", "Beetlejuice", "Slimer", "Danny Phantom", "Moaning Myrtle", "Jacob Marley"] },
  { id: "monsters", kind: "specific", clue: "Both of you are monsters.",
    members: ["Frankenstein's Monster", "Godzilla", "King Kong", "Sulley", "Mike Wazowski",
              "The Demogorgon", "B.O.B.", "The Kraken", "Luca"] },
  { id: "toys", kind: "specific", clue: "Both of you are toys.",
    members: ["Woody", "Buzz Lightyear", "Barbie", "Chucky", "Annabelle", "Emmet"] },
  { id: "puppets", kind: "specific", clue: "Both of you are puppets.",
    members: ["Kermit the Frog", "Miss Piggy", "Pinocchio", "Topo Gigio", "Slappy the Dummy",
              "Billy the Puppet"] },
  { id: "robots", kind: "specific", clue: "Both of you are robots.",
    members: ["WALL-E", "BB-8", "R2-D2", "Baymax", "Roz", "The Iron Giant", "The Terminator",
              "Rodney Copperbottom", "Data", "Ultron", "Robot", "GLaDOS"] },
  { id: "never-talk", kind: "generic", clue: "Both of you never talk.",
    members: ["Totoro", "Toothless", "Maximus", "Pascal", "Gromit", "The Cat", "Dog", "Grogu", "Hedwig", "Chell", "Link", "Chewbacca"] },
  { id: "video-games", kind: "specific", clue: "Both of you are from video games.",
    members: ["Mario", "Princess Peach", "Kirby", "Link", "Sonic", "Pac-Man", "Crash Bandicoot", "Spyro",
              "Lara Croft", "Cuphead", "Jinx", "Wreck-It Ralph", "Master Chief",
              "Ellie", "Kratos", "Alan Wake", "Jesse Faden", "GLaDOS"] },
  // Phase 2.1b: rewritten or merged from legacy groups 21-40 (see docs/AUDIT.md).
  { id: "gods", kind: "specific", clue: "Both of you are gods.",
    members: ["Zeus", "Poseidon", "Hades", "Thor", "Loki", "Khonshu", "Anubis", "Kratos", "God"] },
  { id: "cats", kind: "specific", clue: "Both of you are cats.",
    members: ["Puss in Boots", "Garfield", "Tom", "Azrael", "Hello Kitty", "Sylvester",
              "Gumball", "The Cheshire Cat", "The Cat"] },
  { id: "never-grow-old", kind: "specific", clue: "Both of you never grow old.",
    members: ["Peter Pan", "Edward Cullen", "Legolas", "Dracula", "Davy Jones", "Wonder Woman"] },
  { id: "mice-and-rats", kind: "specific", clue: "Both of you are mice or rats.",
    members: ["Mickey Mouse", "Jerry", "Speedy Gonzales", "Stuart Little", "Remy", "Splinter", "Gus", "Bianca"] },
  { id: "adopted", kind: "specific", clue: "Both of you were adopted.",
    members: ["Tarzan", "Mowgli", "Po", "Stuart Little", "Superman", "Moses", "Hercules", "Luke Skywalker",
              "Loki", "Stitch", "Quasimodo", "Lewis"] },
  { id: "lazy", kind: "generic", clue: "Both of you are lazy.",
    members: ["Garfield", "Homer Simpson", "Shaggy", "The Dude", "Rigby", "Patrick Star", "Snorlax",
              "Robbie Rotten"] },
  { id: "gloves", kind: "generic", clue: "Both of you wear gloves.",
    members: ["Mickey Mouse", "The Minions", "Bugs Bunny", "Sonic", "Mario", "Michael Jackson", "Batman",
              "Freddy Krueger", "Swiper"] },
  { id: "spies", kind: "specific", clue: "Both of you are spies.",
    members: ["Perry the Platypus", "Austin Powers", "James Bond", "Black Widow", "Agent J", "Ethan Hunt"] },
  { id: "aliens", kind: "specific", clue: "Both of you are aliens.",
    members: ["Grogu", "Stitch", "Marvin the Martian", "E.T.", "Superman", "Megamind", "Rocky", "Groot",
              "The Little Green Men"] },
  { id: "stripes", kind: "generic", clue: "Both of you wear stripes.",
    members: ["Wally", "Freddy Krueger", "Beetlejuice", "Pugsley Addams", "Obelix", "Charlie Brown",
              "Jack Skellington"] },
  { id: "dogs", kind: "specific", clue: "Both of you are dogs.",
    members: ["Scooby-Doo", "Snoopy", "Courage", "Odie", "Bluey", "Dug", "Bolt", "Goofy",
              "Slinky", "Lady", "Gromit", "Dog"] },
  { id: "henchmen", kind: "specific", clue: "Both of you are henchmen.",
    members: ["The Minions", "Stormtroopers", "Kronk", "Mr. Smee", "Pain and Panic", "The Hyenas",
              "The Flying Monkeys", "Team Rocket", "Foot Soldiers"] },
  { id: "scientists", kind: "specific", clue: "Both of you are scientists.",
    members: ["Dexter", "Jimmy Neutron", "Doofenshmirtz", "Rick Sanchez", "Doc Brown", "Flint Lockwood",
              "Sheldon Cooper", "Ross Geller", "Oppenheimer", "Ryland Grace", "Hiro Hamada",
              "Victor Frankenstein", "Reed Richards"] },
  { id: "babies", kind: "specific", clue: "Both of you are babies.",
    members: ["Tommy Pickles", "Stewie Griffin", "Maggie Simpson", "Jack-Jack", "The Boss Baby", "Grogu",
              "Boo", "Baby Herman"] },
  { id: "bald", kind: "generic", clue: "Both of you are bald.",
    members: ["Aang", "Professor X", "Voldemort", "Gru", "Megamind", "Kratos", "Thanos", "Dr. Evil",
              "Lex Luthor", "The Ancient One", "Mr. Potato Head"] },
  // Phase 2.2: rewritten or merged from the sitcom, video game and movie groups (see docs/AUDIT.md).
  { id: "dads", kind: "generic", clue: "Both of you are dads.",
    members: ["Homer Simpson", "Darth Vader", "Marlin", "Mufasa", "Mr. Incredible", "Joel", "Kratos", "Gru",
              "Bob Belcher", "Zeus", "King Triton", "Bandit", "Phil Dunphy"] },
  { id: "moms", kind: "generic", clue: "Both of you are moms.",
    members: ["Elastigirl", "Marge Simpson", "Molly Weasley", "Linda Belcher", "Morticia Addams", "Sarah Connor",
              "Joyce Byers", "Cersei Lannister", "Gloria Pritchett", "Mrs. Potts", "Queen Elinor", "Fantine"] },
  { id: "wear-mask", kind: "generic", clue: "Both of you wear a mask.",
    members: ["Batman", "Bane", "Spider-Man", "Daredevil", "Darth Vader", "Kylo Ren", "Ghostface", "The Phantom",
              "Mr. Incredible"] },
  { id: "fly", kind: "generic", clue: "Both of you can fly.",
    members: ["Superman", "Iron Man", "Peter Pan", "Dumbo", "Toothless", "Mary Poppins", "Tinker Bell", "Hedwig",
              "The Iron Giant", "Pegasus", "Baymax", "Aang"] },
  { id: "grumpy", kind: "generic", clue: "Both of you are grumpy.",
    members: ["The Grinch", "Ebenezer Scrooge", "Squidward Tentacles", "Grumpy", "Carl Fredricksen", "Dr. House",
              "Shrek", "Donald Duck", "Anger"] },
  { id: "really-fast", kind: "generic", clue: "Both of you are really fast.",
    members: ["Sonic", "Lightning McQueen", "Road Runner", "Speedy Gonzales", "Dash", "Usain Bolt", "Forrest Gump",
              "Cheetah"] },
  { id: "chosen-one", kind: "specific", clue: "Both of you are the chosen one.",
    members: ["Neo", "Harry Potter", "Po", "Aang", "Moana", "Emmet", "Paul Atreides"] },
  { id: "rescue-princess", kind: "specific", clue: "Both of you rescue a princess.",
    members: ["Mario", "Link", "Shrek", "The Dread Pirate Roberts", "Luke Skywalker", "Aladdin", "Wreck-It Ralph"] },
  { id: "explorers", kind: "specific", clue: "Both of you are explorers.",
    members: ["Lara Croft", "Indiana Jones", "Dora", "Russell", "Charles Muntz", "Milo Thatch", "Christopher Columbus",
              "Moana"] },
  { id: "invisible", kind: "specific", clue: "Both of you can turn invisible.",
    members: ["Sue Storm", "Violet Parr", "Frodo", "Harry Potter", "The Cheshire Cat", "Danny Phantom", "Randall"] },
  { id: "survive-apocalypse", kind: "specific", clue: "Both of you survive the apocalypse.",
    members: ["Joel", "Ellie", "Rick Grimes", "WALL-E", "Neo", "Noah"] },
  { id: "work-in-restaurant", kind: "specific", clue: "Both of you work in a restaurant.",
    members: ["Rachel Green", "Monica Geller", "Penny", "Tiana", "SpongeBob SquarePants", "Mr. Krabs", "Remy",
              "Bob Belcher"] },
  { id: "play-guitar", kind: "specific", clue: "Both of you play the guitar.",
    members: ["Phoebe Buffay", "Dewey Finn", "Miguel", "Marty McFly", "Elvis Presley", "Gustavo Cerati",
              "Jimi Hendrix"] },
  // Phase 2.3: rewritten or merged from the mascot, animal, actor and musical groups (see docs/AUDIT.md).
  { id: "mascots", kind: "specific", clue: "Both of you are mascots.",
    members: ["Ronald McDonald", "The Michelin Man", "Mr. Peanut", "Green M&M", "Leo the MGM Lion", "Duff Man",
              "Stay Puft Marshmallow Man"] },
  { id: "no-bones", kind: "generic", clue: "Both of you have no bones.",
    members: ["Octopus", "Jellyfish", "Sea urchin", "Snail", "Earthworm", "SpongeBob SquarePants", "Patrick Star",
              "B.O.B.", "Flubber"] },
  { id: "birds-cant-fly", kind: "specific", clue: "Both of you are birds that can't fly.",
    members: ["Ostrich", "Kiwi", "Emu", "Dodo", "Mumble", "Skipper", "Kevin"] },
  { id: "spikes", kind: "generic", clue: "Both of you have spikes.",
    members: ["Sea urchin", "Porcupine", "Pufferfish", "Stegosaurus", "Sonic", "Bowser", "Godzilla"] },
  { id: "man-in-name", kind: "generic", clue: "Both of you have \"man\" in your name.",
    members: ["Pac-Man", "Spider-Man", "Iron Man", "Batman", "Aquaman", "Gary Oldman", "Nicole Kidman",
              "The Michelin Man", "The Tin Man", "The Elephant Man"] },
  { id: "been-to-prison", kind: "specific", clue: "Both of you have been to prison.",
    members: ["Jean Valjean", "Sweeney Todd", "Andy Dufresne", "Sirius Black", "Hannibal Lecter", "Frank Abagnale",
              "Loki", "Luke Cage"] },
  { id: "live-underground", kind: "specific", clue: "Both of you live underground.",
    members: ["The Phantom", "Hades", "Splinter", "Gollum", "Pennywise", "Mr. Fox", "Mole", "Earthworm"] },
  { id: "painters", kind: "specific", clue: "Both of you are painters.",
    members: ["Jack Dawson", "Rapunzel", "Bob Ross", "Vincent van Gogh", "Frida Kahlo", "Pablo Picasso",
              "Leonardo da Vinci"] },
  { id: "played-by-depp", kind: "specific", clue: "Both of you were played by Johnny Depp.",
    members: ["Jack Sparrow", "Willy Wonka", "Edward Scissorhands", "Sweeney Todd", "Victor Van Dort", "Rango"] },
  { id: "played-by-williams", kind: "specific", clue: "Both of you were played by Robin Williams.",
    members: ["The Genie", "Mrs. Doubtfire", "John Keating", "Teddy Roosevelt", "Alan Parrish", "Fender"] },
];

const DECK = { GROUPS, CONTEXT_LABELS, SEARCH_OVERRIDES, CHARACTERS, CATEGORIES };
if (typeof module !== 'undefined') module.exports = DECK;
