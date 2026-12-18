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
  {clue:"Both of your characters bend reality a little whenever they show up.", pairs:[
    ["Harry Potter","Gandalf"], ["Doctor Strange","Merlin"]
  ]},
  {clue:"Both of your characters have never needed a swimsuit.", pairs:[
    ["Ariel","Nemo"], ["Flounder","Dory"]
  ]},
  {clue:"Both of your characters have money that solves problems most people can't even imagine having.", pairs:[
    ["Batman","Iron Man"], ["Scrooge McDuck","Mr. Burns"]
  ]},
  {clue:"Both of your characters are green from head to toe, whether they like it or not.", pairs:[
    ["Shrek","Hulk"], ["Green M&M","Yoda"]
  ]},
  {clue:"Both of your characters turn everything ice-cold the moment they touch it.", pairs:[
    ["Elsa","Jack Frost"], ["Mr. Freeze","Iceman"]
  ]},
  {clue:"Both of your characters avoid daylight and have a taste for blood.", pairs:[
    ["Dracula","Edward Cullen"], ["Blade","Nosferatu"]
  ]},
  {clue:"Both of your characters were born to rule, with a mane to prove it.", pairs:[
    ["Simba","Aslan"], ["Alex the Lion","Leo the MGM Lion"]
  ]},
  {clue:"Both of your characters have a parent who definitely wasn't human, and the strength shows it.", pairs:[
    ["Thor","Hercules"], ["Perseus","Achilles"], ["Wonder Woman","Hercules"]
  ]},
  {clue:"Both of your characters could have a peg leg, a parrot, or a reputation nobody wants to test.", pairs:[
    ["Jack Sparrow","Long John Silver"], ["Captain Hook","Blackbeard"]
  ]},
  {clue:"Both of your characters always unmask the culprit by the end.", pairs:[
    ["Sherlock Holmes","Scooby-Doo"], ["Nancy Drew","Detective Pikachu"]
  ]},
  {clue:"Both of your characters are centuries old and speak entirely in riddles.", pairs:[
    ["Yoda","Dumbledore"], ["Master Shifu","Mr. Miyagi"]
  ]},
  {clue:"Both of your characters used to have a very different name.", pairs:[
    ["Darth Vader","Voldemort"], ["Two-Face","Dark Phoenix"]
  ]},
  {clue:"Both of your characters have one specific object or curse that defines their whole story.", pairs:[
    ["Cinderella","Snow White"], ["Rapunzel","Sleeping Beauty"]
  ]},
  {clue:"Both of your characters steal from the rich, but always for a good reason.", pairs:[
    ["Aladdin","Robin Hood"], ["Lupin III","Danny Ocean"]
  ]},
  {clue:"Both of your characters can walk through walls, technically speaking.", pairs:[
    ["Casper","Beetlejuice"], ["Slimer","Danny Phantom"]
  ]},
  {clue:"Both of your characters are feared by everyone and understood by no one.", pairs:[
    ["Frankenstein's Monster","Godzilla"], ["King Kong","The Creature from the Black Lagoon"]
  ]},
  {clue:"Both of your characters found that wishing to be real, or human, was basically their whole storyline.", pairs:[
    ["Woody","Pinocchio"], ["Data","Astro Boy"]
  ]},
  {clue:"Both of your characters have never said a full sentence, and don't need to.", pairs:[
    ["Pikachu","Totoro"], ["Groot","Chewbacca"]
  ]},
  {clue:"Both of your characters are always collecting something, whether it's rings or coins.", pairs:[
    ["Mario","Sonic the Hedgehog"], ["Crash Bandicoot","Spyro the Dragon"]
  ]},
  {clue:"Both of your characters tend to leave buildings in rubble wherever they go.", pairs:[
    ["King Kong","Godzilla"], ["The Kraken","Godzilla"]
  ]},
  {clue:"Both of your characters have family reunions that get complicated when everyone's a god.", pairs:[
    ["Zeus","Poseidon"], ["Loki","Thor"]
  ]},
  {clue:"Both of your characters split their time evenly between naps and mischief.", pairs:[
    ["Puss in Boots","Garfield"], ["Tom","Azrael"]
  ]},
  {clue:"Both of your characters consider whiskers non-negotiable.", pairs:[
    ["Hello Kitty","Puss in Boots"], ["Felix the Cat","Sylvester"]
  ]},
  {clue:"Both of your characters found that growing up, or growing old, was never really part of the deal.", pairs:[
    ["Peter Pan","Dorian Gray"], ["Benjamin Button","Wolverine"]
  ]},
  {clue:"Both of your characters are small, clever, and always one step ahead of someone bigger.", pairs:[
    ["Mickey Mouse","Jerry"], ["Speedy Gonzales","Stuart Little"]
  ]},
  {clue:"Both of your characters never really had manners as part of their upbringing.", pairs:[
    ["Tarzan","Mowgli"], ["Simba","George of the Jungle"]
  ]},
  {clue:"Both of your characters can make a wish come true the moment you say it out loud.", pairs:[
    ["The Genie","Fairy Godmother"], ["The Blue Fairy","Rumpelstiltskin"]
  ]},
  {clue:"Both of your characters let life's problems just roll right off them, man.", pairs:[
    ["Shaggy","The Dude"], ["Winnie the Pooh","Bill S. Preston"]
  ]},
  {clue:"Both of your characters are never seen with their hands bare.", pairs:[
    ["Minion","Swiper"], ["Mickey Mouse","SpongeBob SquarePants"]
  ]},
  {clue:"Both of your characters are secret agents leading an ordinary double life.", pairs:[
    ["Kim Possible","Perry the Platypus"], ["Austin Powers","Sterling Archer"], ["Kim Possible","Mr. Bean"]
  ]},
  {clue:"Both of your characters are not from around here, and not sorry about it.", pairs:[
    ["Grogu","Stitch"], ["Marvin the Martian","Paul"]
  ]},
  {clue:"Both of your characters never seem to have a laundry day.", pairs:[
    ["SpongeBob SquarePants","Waldo"], ["Charlie Brown","Dora the Explorer"]
  ]},
  {clue:"Both of your characters are man's best friend, minus most of the actual bravery.", pairs:[
    ["Scooby-Doo","Snoopy"], ["Courage the Cowardly Dog","Odie"]
  ]},
  {clue:"Both of your characters beep before they speak, if they speak at all.", pairs:[
    ["WALL-E","BB-8"], ["R2-D2","Baymax"]
  ]},
  {clue:"Both of your characters answer to one very odd boss.", pairs:[
    ["Minion","Oompa Loompa"], ["Stormtrooper","Foot Soldier"]
  ]},
  {clue:"Both of your characters live somewhere with at least one talking household object as a neighbor.", pairs:[
    ["SpongeBob SquarePants","Gumball Watterson"], ["Jake the Dog","Patrick Star"]
  ]},
  {clue:"Both of your characters have a secret lab somewhere in the house that their parents don't know about.", pairs:[
    ["Dexter","Jimmy Neutron"], ["Doofenshmirtz","Dexter"]
  ]},
  {clue:"Both of your characters can turn a backyard into an entire universe just by playing in it.", pairs:[
    ["Tommy Pickles","Bluey Heeler"], ["Calvin","Tommy Pickles"]
  ]},
  {clue:"Both of your characters can change the temperature or terrain of a whole room with one touch.", pairs:[
    ["Aang","Elsa"], ["Magneto","Storm"]
  ]},
  {clue:"Both of your characters are a kid with way more power than any kid should have.", pairs:[
    ["Timmy Turner","Jimmy Neutron"], ["Danny Phantom","Ben Tennyson"]
  ]},

  // ---- SITCOMS ----
  {clue:"Both of your characters will correct you, whether you asked or not.", pairs:[
    ["Ross Geller","Sheldon Cooper"], ["Hermione Granger","Data"]
  ]},
  {clue:"Both of your characters have a confidence with women that the results never really support.", pairs:[
    ["Joey Tribbiani","Howard Wolowitz"], ["Barney Stinson","Michael Scott"]
  ]},
  {clue:"Both of your characters would have their whole week ruined by one messy drawer.", pairs:[
    ["Monica Geller","Amy Farrah Fowler"], ["Mary Poppins","Cinderella"]
  ]},
  {clue:"Both of your characters have a joke ready right when the moment gets too real.", pairs:[
    ["Chandler Bing","Leonard Hofstadter"], ["Dr. House","Deadpool"]
  ]},
  {clue:"Both of your characters walked into their friend group as a stranger and never really left.", pairs:[
    ["Rachel Green","Penny"], ["Mia Thermopolis","Robin Scherbatsky"]
  ]},
  {clue:"Both of your characters can say something a little unhinged and somehow still have everyone love them.", pairs:[
    ["Phoebe Buffay","Raj Koothrappali"], ["Luna Lovegood","Michael Scott"]
  ]},

  // ---- VIDEO GAMES ----
  {clue:"Both of your characters consider surviving the night to be basically the whole job description.", pairs:[
    ["Joel Miller","Alan Wake"], ["Rick Grimes","Frank West"]
  ]},
  {clue:"Both of your characters are tougher than everyone around them gives them credit for.", pairs:[
    ["Ellie Williams","Lara Croft"], ["Aloy","Samus Aran"]
  ]},
  {clue:"Both of your characters are on their way to rescue a princess. Again.", pairs:[
    ["Link","Mario"], ["Prince of Persia","Simon Belmont"]
  ]},
  {clue:"Both of your characters narrate the worst night of their life in their own voice.", pairs:[
    ["Alan Wake","Max Payne"], ["Booker DeWitt","Arthur Morgan"]
  ]},
  {clue:"Both of your characters have never really had their actual face seen by anyone.", pairs:[
    ["Master Chief","Solid Snake"], ["Doom Guy","Samus Aran"]
  ]},
  {clue:"Both of your characters will make anything that fits in their mouth basically disappear.", pairs:[
    ["Kirby","Pac-Man"], ["Yoshi","Homer Simpson"]
  ]},
  {clue:"Both of your characters have running fast as basically their entire personality.", pairs:[
    ["Crash Bandicoot","Sonic the Hedgehog"], ["Rayman","Spyro the Dragon"]
  ]},
  {clue:"Both of your characters tend to leave ancient ruins falling apart behind them.", pairs:[
    ["Nathan Drake","Lara Croft"], ["Indiana Jones","Carmen Sandiego"]
  ]},
  {clue:"Both of your characters have a voice alone that could probably win a fight.", pairs:[
    ["Geralt of Rivia","Master Chief"], ["Kratos","Solid Snake"]
  ]},
  {clue:"Both of your characters could be in the room and you'd never even know it.", pairs:[
    ["Sam Fisher","Solid Snake"], ["Ezio Auditore","Agent 47"]
  ]},

  // ---- MOVIES ----
  {clue:"Both of your characters are the smartest person in the room, and they know it.", pairs:[
    ["Iron Man","Doc Brown"], ["Sherlock Holmes","Reed Richards"]
  ]},
  {clue:"Both of your characters end up with their own kid on the opposing side.", pairs:[
    ["Thanos","Darth Vader"], ["Cronus","Zeus"]
  ]},
  {clue:"Both of your characters communicate in three words or fewer, tops.", pairs:[
    ["Groot","Grogu"], ["Chewbacca","BB-8"]
  ]},
  {clue:"Both of your characters are an unlikely hero guided by a mentor nobody saw coming.", pairs:[
    ["Po","Luke Skywalker"], ["Neo","Rey"]
  ]},
  {clue:"Both of your characters are grumpy villains whose plans get ruined by falling for a kid.", pairs:[
    ["Gru","The Grinch"], ["Megamind","Ebenezer Scrooge"]
  ]},
  {clue:"Both of your characters never asked to lead a rebellion and ended up doing it anyway.", pairs:[
    ["Rey","Katniss Everdeen"], ["Furiosa","Princess Leia"]
  ]},
  {clue:"Both of your characters were told their whole reality was basically a lie.", pairs:[
    ["Neo","Luke Skywalker"], ["Truman Burbank","Alice"]
  ]},
  {clue:"Both of your characters have more heart than half the humans in their own movie.", pairs:[
    ["WALL-E","E.T."], ["The Iron Giant","Baymax"]
  ]},
  {clue:"Both of your characters have a suit that does most of the flying, and most of the ego too.", pairs:[
    ["Buzz Lightyear","Iron Man"], ["Baymax","Iron Man"]
  ]},
  {clue:"Both of your characters manage to save the world and still make it home in time for dinner.", pairs:[
    ["Elastigirl","Wonder Woman"], ["Sue Storm","Wonder Woman"]
  ]},

  // ---- MASCOTS ----
  {clue:"Both of your characters have one job: convincing kids that breakfast should taste like dessert.", pairs:[
    ["Tony the Tiger","Coco the Monkey (Choco Krispis)"], ["Cookie Monster","Chester Cheetah"]
  ]},
  {clue:"Both of your characters have their face on the sign, not just the menu.", pairs:[
    ["Ronald McDonald","The Burger King"], ["Colonel Sanders","Wendy"]
  ]},
  {clue:"Both of your characters are literally made out of the thing they're selling you.", pairs:[
    ["The Michelin Man","Mr. Peanut"], ["Stay Puft Marshmallow Man","The Kool-Aid Man"]
  ]},
  {clue:"Both of your characters have one specific craving and absolutely no restraint about it.", pairs:[
    ["Cookie Monster","Winnie the Pooh"], ["Homer Simpson","The Kool-Aid Man"]
  ]},

  // ---- ANIMALS ----
  {clue:"Both of your characters don't have a single bone in their body, literally.", pairs:[
    ["Octopus","Sea Urchin"], ["Jellyfish","Starfish"]
  ]},
  {clue:"Both of your characters have wings, but flying was never really in the cards.", pairs:[
    ["Ostrich","Penguin"], ["Kiwi","Emu"]
  ]},
  {clue:"Both of your characters navigate the dark using sound, not sight.", pairs:[
    ["Bat","Dolphin"], ["Whale","Bat"]
  ]},
  {clue:"Both of your characters can change the color of their skin faster than you'd expect.", pairs:[
    ["Chameleon","Octopus"], ["Cuttlefish","Chameleon"]
  ]},
  {clue:"Both of your characters have an entire diet that's basically one plant, forever.", pairs:[
    ["Koala","Panda"], ["Silkworm","Panda"]
  ]},
  {clue:"Both of your characters make touching them a genuinely bad idea.", pairs:[
    ["Pufferfish","Sea Urchin"], ["Hedgehog","Porcupine"]
  ]},
  {clue:"Both of your characters have a color that's basically their whole personality.", pairs:[
    ["Peacock","Chameleon"], ["Toucan","Mandrill"]
  ]},
  {clue:"Both of your characters make it clear nature was just improvising by the time they were made.", pairs:[
    ["Platypus","Sea Urchin"], ["Aardvark","Naked Mole Rat"]
  ]},

  // ---- ACTORS ----
  {clue:"Both of your characters have the word 'man' in their name.", pairs:[
    ["Gary Oldman","Spider-Man"], ["Nicole Kidman","Aquaman"], ["Mandark","Gary Oldman"]
  ]},
  {clue:"Both of your characters gave the other their actual voice.", pairs:[
    ["Tom Hanks","Woody"], ["Ellen DeGeneres","Dory"]
  ]},
  {clue:"Both of your characters make it genuinely hard to tell where the actor ends and the role begins.", pairs:[
    ["Robert Downey Jr.","Tony Stark"], ["Hugh Jackman","Wolverine"]
  ]},
  {clue:"Both of your characters voice the other, and everyone always mentions it.", pairs:[
    ["Dwayne Johnson","Maui"], ["Vin Diesel","Groot"]
  ]},
  {clue:"Both of your characters play the other in a very web-heavy franchise.", pairs:[
    ["Zendaya","MJ"], ["Andrew Garfield","Peter Parker"]
  ]},
  {clue:"Both of your characters have personally saved humanity from the machines, more than once.", pairs:[
    ["Keanu Reeves","Neo"], ["Arnold Schwarzenegger","The Terminator"]
  ]},
  {clue:"Both of your characters play a very deadly spy on screen.", pairs:[
    ["Scarlett Johansson","Natasha Romanoff"], ["Daniel Craig","James Bond"]
  ]},
  {clue:"Both of your characters share a web-slinging connection: one does his own stunts, the other is entirely make-believe.", pairs:[
    ["Tom Holland","Spider-Man"], ["Robert Pattinson","Batman"]
  ]},

  // ---- MUSICALS ----
  {clue:"Both of your characters treat music as basically their whole love language, for better or worse.", pairs:[
    ["The Phantom","Orpheus"], ["Christian (Moulin Rouge!)","Orpheus"]
  ]},
  {clue:"Both of your characters are caught between two very different men, and neither choice is simple.", pairs:[
    ["Christine Daaé","Eurydice"], ["Maria","Eurydice"]
  ]},
  {clue:"Both of your characters have a past that keeps catching up no matter how far they run.", pairs:[
    ["Jean Valjean","Hades"], ["Sweeney Todd","Hades"]
  ]},
  {clue:"Both of your characters loved someone who chose someone else, and it cost them everything.", pairs:[
    ["Éponine","Kim"], ["Anita","Fantine"]
  ]},
  {clue:"Both of your characters knew their love story was never going to end well.", pairs:[
    ["Tony","Orpheus"], ["Jack Dawson","Orpheus"]
  ]},
  {clue:"Both of your characters would rather keep her somewhere underground than risk losing her.", pairs:[
    ["Hades","The Phantom"], ["Bluebeard","Hades"]
  ]},
  {clue:"Both of your characters are in a romance that everyone around them says is a terrible idea.", pairs:[
    ["Maria","Christine Daaé"], ["Danny Zuko","Christine Daaé"]
  ]},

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
  "Cookie Monster": { from: "Sesame Street" },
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

  // Video games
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
    members: ["Homer Simpson", "Kirby", "Garfield", "Cookie Monster", "Winnie the Pooh", "Snorlax",
              "Shaggy", "Joey Tribbiani", "Po", "Augustus Gloop", "Pac-Man"] },
  { id: "princesses", kind: "specific", clue: "Both of you are princesses.",
    members: ["Azula", "Vanellope von Schweetz", "Princess Leia", "Fiona", "Mia Thermopolis",
              "Merida", "Tiana", "Jasmine", "Bean", "Princess Peach", "San", "Buttercup"] },
  { id: "disguises", kind: "specific", clue: "Both of you wear disguises.",
    members: ["Team Rocket", "Robbie Rotten", "Mrs. Doubtfire", "Mulan", "Frank Abagnale",
              "The Copeland brothers", "Loki", "The Grinch"] },
  { id: "dreamworks", kind: "specific", clue: "Both of you are from DreamWorks movies.",
    members: ["B.O.B.", "Hiccup", "Shrek", "Po", "Megamind", "Alex the Lion", "Mr. Wolf",
              "Barry B. Benson", "Roz", "Puss in Boots"] },
  { id: "four-fingers", kind: "generic", clue: "Both of you have four fingers.",
    members: ["Bob the Builder", "E.T.", "Homer Simpson", "Mickey Mouse", "Bugs Bunny",
              "Rick Sanchez", "Kermit the Frog"] },
];

const DECK = { GROUPS, CONTEXT_LABELS, SEARCH_OVERRIDES, CHARACTERS, CATEGORIES };
if (typeof module !== 'undefined') module.exports = DECK;
