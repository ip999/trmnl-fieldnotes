const SOURCES = [["NASA Venus", "https://science.nasa.gov/venus/facts/"], ["NASA Venus", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html"], ["NASA Moon", "https://science.nasa.gov/moon/facts/"], ["NASA Mars", "https://science.nasa.gov/resource/sunset-at-mars-gale-crater-curiosity/"], ["NASA Mars", "https://science.nasa.gov/mars/facts/"], ["NASA Mercury", "https://science.nasa.gov/mercury/facts/"], ["NASA Mercury", "https://www.jpl.nasa.gov/news/nasa-spacecraft-finds-new-mercury-water-ice-evidence/"], ["NASA Saturn", "https://science.nasa.gov/saturn/facts/"], ["NASA Uranus", "https://science.nasa.gov/uranus/facts/"], ["NASA Neptune", "https://science.nasa.gov/neptune/facts/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sound.html"], ["US Naval Observatory", "https://aa.usno.navy.mil/faq/leap_years"], ["US Naval Observatory", "https://aa.usno.navy.mil/faq/equinoxes"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/18/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/platypus"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/harp/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/50/tin"], ["National Park Service", "https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1952/"], ["National Park Service", "https://www.nps.gov/redw/learn/nature/about-the-trees.htm"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sargassosea.html"], ["Library of Congress", "https://www.loc.gov/nls/services-and-resources/informational-publications/about-braille/"], ["NASA", "https://science.nasa.gov/sun/facts/"], ["NIST", "https://www.nist.gov/si-redefinition/meet-constants"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/344/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/wombat"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/trombone/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/49/indium"], ["National Park Service", "https://www.nps.gov/pefo/learn/nature/petrified-wood.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1951/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/ginger"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/upwelling.html"], ["National Park Service", "https://www.nps.gov/stli/learn/historyculture/statue-statistics.htm"], ["NASA", "https://science.nasa.gov/jupiter/facts/"], ["NIST", "https://www.nist.gov/si-redefinition/definitions-si-base-units"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/326/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/okapi"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/double-bass/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/27/cobalt"], ["National Park Service", "https://www.nps.gov/cave/learn/nature/cave.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1957/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/ferns"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sand.html"], ["National Park Service", "https://www.nps.gov/inde/learn/historyculture/stories-libertybell.htm"], ["NASA", "https://science.nasa.gov/uranus/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/722/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/giant-panda"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/violin/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/31/gallium"], ["National Park Service", "https://www.nps.gov/brca/learn/nature/hoodoos.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1969/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/cactus"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/whale-fall.html"], ["Library of Congress", "https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html"], ["NASA", "https://science.nasa.gov/neptune/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/441/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/elephant"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/timpani/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/74/tungsten"], ["National Park Service", "https://www.nps.gov/havo/learn/nature/lava.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1976/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/bamboo"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/estuary.html"], ["NASA", "https://science.nasa.gov/moon/facts/"], ["NIST", "https://www.nist.gov/si-redefinition/kilogram/kilogram-focus-history"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/1592/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/flamingo"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/flute/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/18/argon"], ["National Park Service", "https://www.nps.gov/arch/learn/nature/geologicformations.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1963/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/acacia"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/coral.html"], ["NASA", "https://science.nasa.gov/saturn/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/1113/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/axolotl"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/oboe/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/5/boron"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1956/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/grasses"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/coral_bleach.html"], ["National Park Service", "https://www.nps.gov/linc/learn/historyculture/lincoln-memorial-building-statistics.htm"], ["NASA", "https://science.nasa.gov/venus/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/700/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/cheetah"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/cello/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/22/titanium"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/pressure.html"], ["NASA", "https://science.nasa.gov/earth/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/514/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/ostrich"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/bassoon/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/10/neon"], ["National Park Service", "https://www.nps.gov/grca/learn/nature/grca-geology.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1968/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/kelp.html"], ["NASA", "https://science.nasa.gov/mars/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/202/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/koala"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/14/silicon"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1971/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/mangroves.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/455/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/owl"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/29/copper"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/150/"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1944/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/thermocline.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/364/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/toucan"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/horn/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/2/helium"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1981/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/oceanblue.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/668/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/chameleon"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/6/carbon"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1948/"], ["National Park Service", "https://www.nps.gov/seki/learn/nature/bigtrees.htm"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/seamounts.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/353/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/meerkat"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1991/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/saltmarsh.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/438/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/giraffe"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/piccolo/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/83/bismuth"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/biolum.html"], ["NASA", "https://science.nasa.gov/mercury/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/660/"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/trumpet/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/13/aluminium"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/ripcurrent.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/121/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/nautical-mile-knot.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/145/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/longitude.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/198/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/red-panda"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1941/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/geoid.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/147/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/international-date-line.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/deadzone.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/tsunami.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/oceanwater.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/geodesy.html"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/komodo-dragon"]];
const DECK = [
["Venus", "A day can outlast a year", "Venus takes about 243 Earth days to spin once relative to the stars. It completes an orbit around the Sun in about 225 Earth days.", 0],
["Venus", "A sunrise is a different kind of clock", "Venus spins backwards relative to its orbit. The interval between its sunrises is about 117 Earth days, shorter than its rotation relative to the stars.", 1],
["Moon", "The Moon turns as it orbits", "One rotation takes about as long as one trip around Earth. This synchronous rotation keeps roughly the same lunar hemisphere facing us.", 2],
["Moon", "The far side gets sunlight", "As the Moon travels around Earth, the Sun lights different parts of both hemispheres. Far side describes its direction from Earth.", 2],
["Mars", "Sunsets can look blue on Mars", "Fine dust scatters sunlight in the Martian atmosphere. Near the setting Sun, blue light reaches the eye more readily than the warmer colours.", 3],
["Mars", "Mars has seasons too", "Its rotation axis tilts about 25 degrees. That tilt changes the angle of sunlight each hemisphere receives during the Martian year.", 4],
["Mercury", "One sunrise for two Mercury years", "One sunrise-to-sunrise cycle lasts about 176 Earth days. Mercury completes roughly two orbits during that interval.", 5],
["Mercury", "The closest planet has ice", "NASA’s MESSENGER spacecraft found evidence of water ice near Mercury’s north pole. Deep crater floors there stay in permanent shadow.", 6],
["Saturn", "A giant planet with a low mean density", "Saturn’s average density is lower than that of liquid water. The average includes its vast envelope of light gases.", 7],
["Saturn", "A hexagon circles a pole", "Saturn’s north polar atmosphere has a six-sided jet stream. The pattern spans tens of thousands of kilometres.", 7],
["Uranus", "A planet rolls through its seasons", "Uranus’s rotational axis is tilted about 98 degrees. Near a solstice, one pole faces the Sun for years at a time.", 8],
["Neptune", "One year lasts several human generations", "Neptune takes about 165 Earth years to orbit the Sun. It completed its first full orbit since discovery in 2011.", 9],
["Oceans", "Tides can arrive in different rhythms", "Depending on the coast, a lunar day can have one high tide, two similar high tides, or two very different highs.", 10],
["Oceans", "Water carries sound faster than air", "Sound travels about 1,500 metres per second in seawater, compared with about 340 metres per second in air. Temperature and pressure affect the speed underwater.", 11],
["Time", "A leap year has a century exception", "In the Gregorian calendar, century years need to be divisible by 400 to gain a leap day. The rule made 2000 a leap year and 1900 a common year.", 12],
["Time", "The equinox rarely splits daylight exactly in half", "Sunrise counts from the first visible edge of the Sun, and the atmosphere bends its light. Both effects lengthen measured daylight.", 13],
["Ethiopia", "A church can be carved out of a hillside", "At Lalibela, medieval builders cut churches into solid rock. The group of eleven remains a place of Christian worship and pilgrimage.", 14],
["Platypuses", "A bill can sense electricity", "A hunting platypus closes its eyes underwater. Receptors in its bill pick up tiny electrical signals from living prey.", 15],
["Orchestra", "Harpists tune notes with their feet", "Seven pedals on a concert harp change the pitches available across its 47 strings. A player can change key without stopping to retune each string.", 16],
["Glassmaking", "Window glass can float on a metal bath", "In the float process, molten glass spreads across molten tin. This helps produce a flat sheet with smooth surfaces.", 17],
["Hot springs", "A narrow passage helps make a geyser", "A constriction below a hot spring allows pressure to build. Its release sends water and steam upwards during an eruption.", 18],
["Early games", "A telephone dial once played noughts and crosses", "Cambridge's OXO game ran on EDSAC in 1952. Its human player chose squares with a rotary dial and saw the board on a cathode-ray tube.", 19],
["Redwoods", "Fog can water a forest", "Fog condenses on a coast redwood's foliage. Drops reach the forest floor, supplying moisture during California's dry summer.", 20],
["Ocean currents", "A sea with no coastline", "Currents surround the Sargasso Sea in the North Atlantic. Its drifting borders are moving water on all sides.", 21],
["Writing systems", "Six dots offer 63 raised patterns", "Each dot in a traditional braille cell can be raised or flat. Six positions give 64 combinations, including the entirely blank cell.", 22],
["Solar physics", "The Sun spins at different speeds", "The Sun is made of plasma. Near its equator it rotates in roughly 25 Earth days, while its polar regions take about 36 days.", 23],
["Light and distance", "A metre is tied to the speed of light", "Light travels exactly 299,792,458 metres per second in a vacuum under SI definitions. A defined second therefore provides a way to realise the metre.", 24],
["Roman engineering", "A bridge once carried water over a river", "The three tiers of the Pont du Gard supported an aqueduct carrying water across the Gard River towards Nîmes in southern France.", 25],
["Wombats", "A digging mother's pouch opens backwards", "A wombat's joey rides in a pouch that opens towards the tail. Its orientation helps keep out the dirt its mother throws while digging.", 26],
["Brass", "A slide makes pitch continuous", "Moving a trombone slide changes the length of the air column. A player can sweep between certain notes in a smooth glissando.", 27],
["Touchscreens", "A transparent film can carry current", "Indium tin oxide sticks to glass, conducts electricity and lets light through. These properties make it useful on touchscreens.", 28],
["Fossils", "Stone logs can look neatly sawn", "At Petrified Forest, brittle quartz in fossil logs cracks cleanly under stress. The evenly spaced breaks can resemble cuts made with a saw.", 29],
["Business computing", "A tea company built a computer for cakes", "J. Lyons & Co. developed LEO to help schedule production and deliveries for its British tea shops. The company later manufactured computers for others.", 30],
["Kitchen botany", "The ginger in your kitchen is a stem", "The knobbly piece sold as ginger root is a rhizome, an underground stem. It grows real roots downwards and shoots upwards.", 31],
["Ocean currents", "Wind can bring deep water to the surface", "When wind carries surface water away, colder water can rise to replace it. Nutrients brought up from the depths help support plankton.", 32],
["Sculpture", "A monument wears a very thin skin", "The Statue of Liberty's copper sheeting is only about 2.4 millimetres thick. A much heavier internal framework holds the figure up.", 33],
["Gas giants", "The largest planet has the shortest day", "Jupiter turns once in just under ten Earth hours. Its year, by contrast, takes nearly twelve Earth years.", 34],
["Atomic time", "A second counts billions of atomic cycles", "The SI second uses a transition in caesium-133. Radiation at the specified frequency completes 9,192,631,770 cycles in one second.", 35],
["Jordan", "Parts of Petra were carved into its cliffs", "Buildings at Petra were both constructed and carved into rock. Gorges led travellers to a trading centre linking Arabia, Egypt and the Mediterranean.", 36],
["Forest mammals", "An okapi can leave a scent trail", "Glands on the feet leave sticky scent marks behind. Other okapis can detect the trail through the forest.", 37],
["Musical notation", "The double bass reads an octave high", "A double bass sounds an octave below its written notes. This convention makes its low music easier to fit on the stave.", 38],
["Pigments", "A metal gives porcelain its blue", "Cobalt compounds have coloured glass and pottery for centuries. Their intense blue can survive the firing of ceramic glazes.", 39],
["Caves", "A cave can be hollowed out from below", "At Carlsbad Cavern, rising water carried hydrogen sulfide. Where it met oxygen, sulfuric acid formed and dissolved limestone underground.", 40],
["Digital pictures", "A baby portrait helped pioneer digital images", "In 1957 Russell Kirsch and his team used a drum scanner to digitise a small photograph of his son Walden.", 41],
["Ferns", "Dots on a fern frond can be spore cases", "Many fern fronds carry clusters of spore-producing structures underneath. A cluster has its own name, a sorus.", 42],
["Beaches", "Some sand has passed through a fish", "Parrotfish scrape algae from reefs and grind up pieces of coral skeleton along with their food. Fine grains come out the other end.", 43],
["Metalwork", "A bell's famous crack includes a repair", "In 1846 workers widened a thin split in Philadelphia's Liberty Bell to try to stop it spreading. The visible gap preserves their repair attempt.", 44],
["Planetary colour", "A gas helps turn a planet blue-green", "Methane in the atmosphere of Uranus absorbs some of the red light arriving from the Sun. More of the blue-green light reaches our eyes.", 45],
["Counting particles", "A mole counts particles like a dozen counts eggs", "One mole contains exactly 6.02214076 × 10²³ specified entities. They can be atoms, molecules or other specified particles.", 35],
["Philippines", "Rice fields can follow a mountain's contours", "Ifugao farmers shaped stepped fields into mountain slopes. Generations have maintained the terraces and passed on the knowledge needed to grow rice there.", 46],
["Pandas", "A panda grips bamboo with its wrist", "An enlarged wrist bone works alongside the giant panda's five digits. This extra gripping surface helps it turn a bamboo stalk as it eats.", 47],
["Strings", "A violin bow has a frog", "The frog is the part of the bow by the player's hand. A traditional bow has horsehair stretched along a stick from the frog towards the tip.", 48],
["Elements", "A solid metal can melt in a warm hand", "Gallium melts at just under 30°C. That puts its melting point above a cool room's temperature and below normal body temperature.", 49],
["Erosion", "Ice can split a rock without moving downhill", "Water seeps into cracks at Bryce Canyon and expands when it freezes. Repeated freezing helps carve the towers known as hoodoos.", 50],
["Space computing", "Apollo software was woven into memory", "In Apollo's rope memory, wires passed through or around tiny cores to represent bits. A program could take months to weave by hand.", 51],
["Desert plants", "A cactus spine is a specialised leaf", "Spines grow out of small buds called areoles. The green stem takes on the work of photosynthesis as well as storing water.", 52],
["Deep sea", "A whale can feed a community after death", "When a whale carcass reaches the deep seabed, scavengers eat the soft tissue. Later, other organisms draw on nutrients in the bones.", 53],
["Early printing", "A printed book could still have pages of skin", "The Library of Congress copy of the Gutenberg Bible is printed on vellum. Its pages are fine animal parchment, the same material used by manuscript makers.", 54],
["Astronomy history", "Mathematics pointed a telescope towards Neptune", "Urbain Le Verrier predicted where to look. In 1846 Johann Galle found Neptune on his first night of searching from Berlin.", 55],
["Brightness", "A unit of light is tuned to human eyes", "The candela definition uses radiation at 540 trillion hertz. That frequency lies in the green part of the spectrum, where daylight vision is sensitive.", 24],
["Ancient China", "A buried army has individual faces", "Terracotta figures guard the burial complex of China's first emperor. The statues differ in appearance, and horses and chariots accompany the warriors.", 56],
["Elephants", "Elephant molars move forwards", "A replacement molar grows behind a worn one and moves along the jaw. An elephant may use six sets of grinding teeth in its lifetime.", 57],
["Percussion", "A drum can change note underfoot", "A timpanist can adjust a pedal to change a drumhead's tension. This lets a kettledrum play specific pitches as the harmony changes.", 58],
["Lighting", "A glowing filament needs a stubborn metal", "Tungsten has the highest melting point of any metal. A thin tungsten wire can glow inside an incandescent lamp without melting.", 59],
["Volcanoes", "One lava flow can wear two textures", "Hawaiian flows can change from smooth pāhoehoe to rough ʻaʻā downstream. Both textures can appear along the same flow.", 60],
["Supercomputers", "A computer's curved shape helped it run faster", "The Cray-1 supercomputer was built in a C shape. Shorter connections cut the time that electrical signals needed to travel between components.", 61],
["Grasses", "A bamboo grove grows on underground stems", "Running bamboos send horizontal rhizomes away from the parent plant. New canes can then emerge some distance from the old ones.", 62],
["Coasts", "River water and seawater share an estuary", "Where river water meets the ocean, the mixture is often brackish. Its saltiness can change as freshwater flows and the tide comes and goes.", 63],
["Sculpture", "There is a broken shackle at Liberty's feet", "The Statue of Liberty has chains and a broken shackle at its feet. The detail is hidden from people looking up from below.", 33],
["Lunar geology", "The Moon has a layer of crushed rock", "Impacts have broken surface material into dust and fragments called regolith. Below that lies a deeper layer of fractured bedrock.", 64],
["Measurement history", "The kilogram used to have a physical original", "For more than a century, a platinum-iridium cylinder near Paris defined the kilogram. In 2019 a definition using the Planck constant took its place.", 65],
["Archaeology", "Stone Age rice growers built dams", "The Neolithic city of Liangzhu in China's Yangtze basin depended on rice cultivation. Remains include high dams at a valley mouth and low dams on the plain.", 66],
["Birds", "Flamingo pink begins in a meal", "Carotenoid pigments in algae and small crustaceans give flamingo feathers their colour. The birds obtain the pigments through their food.", 67],
["Woodwinds", "A piccolo sounds higher than its notes look", "A piccolo normally sounds one octave above its written part. A standard concert flute sounds at the pitch printed on the page.", 68],
["Windows", "There can be argon in a window", "The sealed gap in double glazing can be filled with argon. This same unreactive gas is also used to shield metal during welding.", 69],
["Desert geology", "Water carves arches in the desert", "At Arches National Park, water enters fractures in sandstone. Weathering gradually shapes fins of rock and then openings through those fins.", 70],
["Digital drawing", "A light pen could draw on a screen in 1963", "Ivan Sutherland's Sketchpad let a designer use a light pen to draw and change geometric shapes. It was developed as his doctoral project at MIT.", 71],
["Tree products", "Some food labels list tree sap", "Gum arabic comes from hardened sap of African acacias. It helps ingredients stay mixed in products such as sweets and soft drinks.", 72],
["Reefs", "A coral reef is built by animals", "Reef-building coral polyps lay down hard skeletons. Many generations of these tiny animals can build a structure visible from far above.", 73],
["Writing systems", "A braille symbol can stand for a whole word", "Contracted braille uses patterns for common groups of letters and words. These contractions reduce the number of pages a reader has to handle.", 22],
["Planetary rings", "Saturn's rings have no single rotation speed", "The main rings are made of countless pieces on separate orbits. Particles at different distances take different times to circle Saturn.", 74],
["Measurement history", "An early weight standard began with rainwater", "In 1668 John Wilkins proposed a standard weight based on a volume of rainwater. The Royal Society-era proposal was never adopted.", 65],
["Architecture", "An earthen building could house a village", "Some Fujian tulou accommodated up to 800 people. Families shared a circular or square building, with living space arranged around a courtyard.", 75],
["Salamanders", "A salamander can grow up with gills", "Axolotls keep the feathery external gills of their young even after reaching adulthood. They also have lungs and can gulp air at the surface.", 76],
["Woodwinds", "The English horn belongs with the oboes", "The cor anglais, or English horn, has a conical wooden bore and a double reed. It is a larger relative of the oboe.", 77],
["Glassmaking", "Boron helps glass cope with heat", "Boron oxide is an ingredient of borosilicate glass. This heat-resistant family of glasses is useful in laboratory equipment.", 78],
["Rock formation", "Hot springs can build stone staircases", "At Yellowstone's Mammoth Hot Springs, water dissolves limestone underground. At the surface, deposited calcite builds pale travertine terraces.", 18],
["Storage", "An early hard drive stacked fifty platters", "IBM's RAMAC drive used fifty metal disks coated with magnetic material. Together they stored about five million characters.", 79],
["Grasslands", "A blade of grass grows from its base", "A grass leaf can keep lengthening after an animal bites off the tip. Its growth region sits low on the blade.", 80],
["Reefs", "A bleached coral can still be alive", "Stress can make coral lose the microscopic algae living in its tissue. A pale colony can recover if conditions improve.", 81],
["Architecture", "Beeswax helped light a stone ceiling", "The Lincoln Memorial's ceiling panels are made of Alabama marble. Builders saturated the stone with melted beeswax to make it more translucent.", 82],
["Planetary weather", "Venus puts deep-sea pressure on its surface", "The weight of Venus's atmosphere produces roughly 93 times Earth's sea-level pressure. A comparable pressure on Earth occurs far underwater.", 83],
["Peru", "A desert drawing can stretch for kilometres", "On Peru's dry coastal plain, people scratched the Nasca and Palpa geoglyphs into the ground. Designs range from animal shapes to long geometric lines.", 84],
["Big cats", "A cheetah steers with its tail", "When pursuing prey, a cheetah uses its long tail to help control direction. Its flexible spine also lets its front legs reach far ahead.", 85],
["Bowing", "A bouncing bow makes separate notes", "A cellist can let the bow spring off the string between notes. That produces a different attack from keeping the bow in contact.", 86],
["Pigments", "White paint can contain titanium", "Titanium dioxide is a bright white pigment. It appears in paints and also gives a white colour to plastics, enamels and paper.", 87],
["Minerals", "A fossil log's rainbow is made of minerals", "Quartz makes up most of the petrified wood in Arizona's Petrified Forest. Traces of iron, manganese and other materials give it colour.", 29],
["Computer music", "An Australian computer played a march", "Programmer Geoff Hill taught CSIRAC to play the Colonel Bogey march for a 1951 demonstration, decades before laptop speakers were commonplace.", 30],
["Ants and trees", "A tree can grow housing for its guards", "Some acacias have swollen thorns that shelter ants. The ants defend the plant against animals that might otherwise eat it.", 72],
["Deep sea", "Ten metres adds about an atmosphere", "Each additional ten metres of seawater adds roughly one atmosphere of pressure. The water above a diver supplies that extra weight.", 88],
["Book design", "A famous Bible gets a name from its layout", "The Gutenberg Bible is often called the 42-line Bible. Most pages have two printed columns with 42 lines of type in each.", 54],
["Plate tectonics", "A continent moves at about fingernail speed", "NASA compares the westward motion of the North American plate with the growth of a fingernail. Small yearly movements add up over geological time.", 89],
["Orkney", "A village and a tomb share a Neolithic landscape", "Skara Brae's settlement, the chambered tomb at Maeshowe and two stone circles preserve different parts of life in Orkney some 5,000 years ago.", 90],
["Birds", "Several hens can share one nest", "Ostrich hens sometimes lay their eggs in the same shallow scrape. The territorial male and the dominant hen help incubate the clutch.", 91],
["Woodwinds", "A bassoon puts both thumbs to work", "The bassoon's keys require all ten fingers, including both thumbs. Its folded tube packs about two and a half metres of air column into the instrument.", 92],
["Lighting", "Pure neon has a signature colour", "Run an electric discharge through a tube of pure neon and it glows reddish orange. Other gases help make other colours of illuminated sign.", 93],
["Landforms", "A river cut down as a plateau stood high", "Uplift raised the Colorado Plateau before the Grand Canyon took shape. The elevated landscape gave the river a long descent on which to erode rock.", 94],
["Computer interfaces", "A 1968 audience saw people edit together", "Douglas Engelbart's team demonstrated shared editing, videoconferencing and a mouse in one live presentation in San Francisco.", 95],
["Flowering plants", "Bamboo can wait decades to flower", "Some bamboo species grow for more than a century between flowering episodes. These tree-sized plants belong to the grass family.", 62],
["Underwater forests", "A seaweed can grow nearly half a metre a day", "In favourable conditions giant kelp can add about 45 centimetres in a day. Its tall blades form a canopy over the seabed.", 96],
["Sculpture", "Liberty's flame is lit by reflected light", "The torch fitted in 1986 has a copper flame covered with gold leaf. It reflects sunlight by day and light from floodlights by night.", 33],
["Planetary colour", "Mars gets its colour from oxidised iron", "Iron in Martian rocks and dust reacts to form reddish minerals. Fine dust carried into the atmosphere spreads the colour across the view.", 97],
["Sri Lanka", "A lion marked the way up to a capital", "The ancient capital at Sigiriya occupied a granite peak. Its ascent once passed through a monumental lion made of brick and plaster.", 98],
["Marsupials", "A koala has a built-in grooming comb", "Two toes on each hind foot are joined together. Their claws make a handy tool for combing through the koala's fur.", 99],
["Playing technique", "A harpist usually leaves two fingers idle", "Concert harpists normally pluck with each thumb and the first three fingers of each hand. The little fingers generally sit out.", 16],
["Electronics", "A tiny impurity can make a chip useful", "Electronic chips start with exceptionally pure silicon. Carefully added traces of elements such as boron change how it carries charge.", 100],
["Geothermal colour", "A mudpot can have a mineral paint palette", "Iron oxides help give Yellowstone's Fountain Paint Pot its pink, beige and grey tones. The mud changes appearance with its water supply.", 18],
["Email", "An old symbol found a new job in email", "Ray Tomlinson chose the @ sign for addresses on the ARPANET. It became the familiar separator between the user and the host.", 101],
["Spices", "Three spice jars share a family", "Ginger, turmeric and cardamom all come from the ginger family. The plants are relatives despite the very different flavours in the kitchen.", 31],
["Coasts", "Roots can help build a coastline", "Mangrove roots slow tidal water. Fine sediment settles among them, accumulating on the seabed and helping protect the shore from erosion.", 102],
["Music notation", "A score can be read with the fingertips", "Louis Braille included a code for music using the same six-dot cell as his writing system. Dots can represent musical symbols as well as text.", 22],
["Solar atmosphere", "The Sun's outer atmosphere is hotter than its face", "The visible photosphere is about 5,500°C. In the corona, farther from the core, temperatures can reach millions of degrees.", 23],
["Greece", "Monasteries stand on sandstone pillars", "At Meteora, monks settled on steep rock columns. Frescoes survive inside monasteries built high above the valley floor.", 103],
["Birds", "An owl's face helps it listen", "Feathers around the face form a disc that directs sound towards the ear openings. The conspicuous feather tufts on some owls are separate.", 104],
["Playing technique", "Bass players have two styles of bow", "A double bassist may use a French bow or a taller German bow. The German style is held with an underhand grip.", 38],
["Metalworking", "Bronze begins with copper", "Tin added to copper forms a harder alloy. Bronze tools helped give an entire period of human history its name.", 105],
["Limestone", "One national park extends far underground", "Kentucky's Mammoth Cave preserves a network of limestone passages stretching hundreds of kilometres beneath the surface.", 106],
["Computing machines", "A calculator kept time with a long shaft", "The Harvard Mark I used a rotating shaft about 15 metres long to synchronise parts of its room-sized calculating machinery.", 107],
["Redwoods", "A fallen redwood can leave living copies", "Coast redwoods can sprout from a stump or the roots of a fallen tree. New trunks can therefore share the original tree's genetic material.", 20],
["Ocean layers", "The sea can cool sharply in one layer", "Below the sun-warmed surface, water temperature can fall rapidly with depth. Oceanographers call this transition a thermocline.", 108],
["Public history", "Abolitionists helped name the Liberty Bell", "The bell began as Pennsylvania's State House bell. Campaigners against slavery adopted it as a symbol and helped popularise its familiar name.", 44],
["Planetary moons", "A large moon orbits backwards", "Triton travels around Neptune in the opposite direction to the planet's spin. Its unusual orbit suggests that Neptune captured it.", 55],
["Zimbabwe", "A medieval city traded across southern Africa", "Great Zimbabwe was a centre of Shona civilisation between the 11th and 15th centuries. Its ruins cover nearly 80 hectares.", 109],
["Birds", "A toucan bill has internal scaffolding", "A network of slender bony struts braces the inside of the bill. This gives a large beak strength without making it solid and heavy.", 110],
["Instrument design", "A horn's curves hide metres of tubing", "A coiled horn fits a long air path into the player's arms. The tubing widens towards the bell, with a cylindrical stretch through the valve section.", 111],
["Magnetism", "A scanner can depend on liquid helium", "Helium cools superconducting magnets in many MRI machines. It can keep equipment cold enough for current to flow without electrical resistance.", 112],
["Home computers", "A television project had its own computer", "The BBC Computer Literacy Project paired broadcasts with the BBC Micro. Viewers with the machine could try computing at home.", 113],
["Desert nights", "Some plants open their pores at night", "Many cacti take in carbon dioxide when the air is cooler. Opening pores at night helps limit water lost from their tissues.", 52],
["Ocean light", "Water filters sunlight by colour", "Water absorbs red light more readily than blue. Suspended particles can change the colour you see from the shore.", 114],
["Planetary rings", "Jupiter's rings are easiest to see when backlit", "Voyager 1 discovered rings around Jupiter in 1979. Their small, dark particles are faint unless sunlight illuminates them from behind.", 34],
["Cambodia", "Angkor preserves several capitals", "Angkor Wat is one temple within a much larger landscape. The park contains remains of successive Khmer capitals dating from the ninth to fifteenth centuries.", 115],
["Reptiles", "A chameleon can look two ways at once", "Its eyes can turn and focus separately. Once it locates prey, the chameleon can aim both eyes towards the same target.", 116],
["Instrument making", "A cello can have a carbon-fibre body", "Traditional cellos use spruce and maple. Makers have also built versions from carbon fibre while retaining the familiar bowed strings.", 86],
["Writing", "A pencil and a diamond share an element", "The graphite in a pencil and the diamond in a cutting tool are both carbon. Different arrangements of the atoms give them different properties.", 117],
["Information theory", "Cybernetics gets its name from a steersman", "Norbert Wiener borrowed the Greek word for a steersman when naming cybernetics, the study of control and communication.", 118],
["Tree rings", "A tree can keep a record of past fires", "Fire scars preserved in giant sequoia growth rings let researchers date earlier fires. Some records extend back about two thousand years.", 119],
["Underwater mountains", "Mountains can end beneath the waves", "A seamount rises steeply from the seabed without emerging as an island. Many of these submerged peaks are extinct volcanoes.", 120],
["Magnetism", "A planet's magnetic poles can be far off-axis", "The magnetic axis of Uranus is tilted nearly 60 degrees from its spin axis. Its magnetic field is also offset from the planet's centre.", 45],
["North America", "A canyon connected a whole region", "Between about 850 and 1250, Chaco Canyon was a centre of trade and ceremony for ancestral Pueblo communities across the Four Corners region.", 121],
["Meerkats", "A meerkat announces guard duty", "One adult climbs to a lookout and calls while the group forages. A different call warns the others when it spots a predator.", 122],
["Instrument history", "A metal flute is still a woodwind", "The orchestral flute was once commonly wooden. The shift to metal construction left it in the same family of instruments.", 68],
["Packaging", "A tin can may be mostly steel", "Some food cans are steel with a thin coating of tin. The tin protects the surface while the underlying steel supplies the structure.", 17],
["Mechanical computing", "A Victorian design finally ran in 1991", "London's Science Museum built Charles Babbage's Difference Engine No. 2 from his design, using techniques available in his own era.", 123],
["Leaves", "A leaf stalk can do a leaf blade's job", "Some dry-country acacias have flattened leaf stalks in place of feathery compound leaves. These blade-like stalks are called phyllodes.", 72],
["Wetlands", "The tide soaks a marsh's spongy floor", "Salt-marsh peat forms from partly decomposed plant material. It can build up into a thick layer of roots and waterlogged soil.", 124],
["Planetary rings", "A vast ring can be remarkably thin", "While Saturn's ring system spans hundreds of thousands of kilometres, typical thickness in parts of the main rings is only around ten metres.", 74],
["China", "The Great Wall grew by joining earlier walls", "Around 220 BCE, Qin Shi Huang connected older fortifications. Later dynasties extended the system over many centuries.", 125],
["Giraffes", "A giraffe's headgear has a name", "Both male and female giraffes have hair-covered projections called ossicones. These are the paired bumps visible on top of the head.", 126],
["Musical scores", "Sousa gave the piccolo its own tune", "The high, agile solo in Sousa's The Stars and Stripes Forever is written for piccolo. The instrument also appears in Beethoven's Fifth Symphony finale.", 127],
["Cosmetics", "A bismuth compound gives a pearly sheen", "Bismuth oxychloride is used in cosmetics for its pearly appearance. A different bismuth compound supplies a yellow pigment.", 128],
["Computer music", "A computer helped compose for string quartet", "Lejaren Hiller and Leonard Isaacson used the ILLIAC computer for musical experiments. The resulting Illiac Suite was scored for four string players.", 79],
["Ocean light", "Living things can make their own light", "Some marine animals produce light through chemical reactions. A flash in dark water can come from the organism itself.", 129],
["Planetary nights", "Mercury can be bitterly cold after dark", "Surface temperatures on the sunlit planet can approach 430°C. With little atmosphere to retain heat, the night side can fall to about −180°C.", 130],
["Historic timber", "Wooden buildings can survive over a millennium", "Some Buddhist buildings in Japan's Horyu-ji area date to the late seventh or early eighth century. Timber from that tradition still stands today.", 131],
["Forest mammals", "A tongue can pull leaves from twigs", "The okapi has a dark, grasping tongue. It wraps the tongue around young leaves and buds to strip them from rainforest plants.", 37],
["Orchestration", "A trumpet can have a gentle voice", "A softly played muted trumpet can sound surprisingly close to an oboe. Shostakovich exchanged material between the two in his First Symphony.", 132],
["Telescopes", "A telescope mirror can wear a metal film", "Aluminium deposited in a vacuum makes a thin reflective surface. The coating reflects light without requiring a mirror made of solid aluminium.", 133],
["Video games", "An arcade space game ran without a microprocessor", "Computer Space, released in 1971, created its gameplay with dedicated electronic circuits. It had neither a microprocessor nor the usual RAM or ROM chips.", 101],
["Shorelines", "Rip currents also form in lakes", "A narrow current moving away from a beach can form along the Great Lakes. Ocean tides are not required for this kind of flow.", 134],
["Starlight", "Sunlight begins with fusion", "In the Sun's core, hydrogen nuclei combine to form helium. Some of the mass involved is released as energy that eventually reaches space.", 23],
["Nepal", "One valley contains seven monument zones", "Kathmandu Valley's heritage site includes three Durbar Squares, Buddhist stupas and Hindu temples. Its seven zones preserve several architectural traditions.", 135],
["Birds", "A flamingo's meal passes through a sieve", "The bird pumps water out through the sides of its bill. Rows of fine plates trap food particles as the water escapes.", 67],
["Instrument design", "A harp holds nearly a tonne of tension", "The strings of a concert harp together exert a pull close to a tonne-force. Its neck has to withstand that load while keeping the strings in tune.", 16],
["Living chemistry", "A vitamin contains a metal atom", "Vitamin B12 contains cobalt at its active centre. The tiny quantity required by the body makes cobalt a trace element in nutrition.", 39],
["Character codes", "Seven bits can label 128 things", "The original ASCII character code used 128 binary patterns. Some stood for letters and digits, others for actions such as a carriage return.", 71],
["Navigation", "A knot is a nautical mile per hour", "One knot means one nautical mile per hour. The international nautical mile measures exactly 1,852 metres.", 136],
["Giant planets", "Hydrogen acts like a metal deep inside Jupiter", "Enormous pressure makes hydrogen electrically conductive. Motion in this deep layer helps generate Jupiter's powerful magnetic field.", 34],
["Patagonia", "Icebergs can form far from the ocean", "Glaciers in Argentina's Los Glaciares National Park meet Lake Argentino. Ice breaking from their fronts floats away into freshwater.", 137],
["Platypuses", "A swimmer with built-in brakes", "A platypus paddles with its large front feet. The back feet help it steer and slow down during a dive.", 15],
["Strings", "A bass tunes its strings in fourths", "The usual four strings of a double bass sound E, A, D and G from lowest to highest. Each neighbouring pair is a perfect fourth apart.", 38],
["Air", "Argon outranks carbon dioxide in the air", "Argon makes up roughly 0.94% of Earth's atmosphere. Only nitrogen and oxygen are more abundant in the dry air around us.", 69],
["Email history", "Queen Elizabeth II sent email in 1976", "The Queen sent a message from the Royal Signals and Radar Establishment at Malvern during a demonstration of computer networking.", 61],
["Maps", "Degrees of longitude narrow towards the poles", "Meridians meet at both poles. The ground distance between neighbouring degrees of longitude is greatest at the equator.", 138],
["Martian calendar", "Seasons on Mars have unequal lengths", "Mars moves at different speeds around its elliptical orbit. A season's length therefore depends on which part of the orbit the planet is crossing.", 97],
["Urban archaeology", "A city near St Louis once had about 120 mounds", "At Cahokia, a Mississippian farming society built earthen mounds across a large settlement. Thousands of people lived there at its medieval peak.", 139],
["Tree dwellers", "A red panda sleeps beneath its tail", "A resting red panda can curl up with its long, furry tail pulled across its face. The same tail helps it balance on branches.", 140],
["Everyday materials", "Silicon and silicone do different jobs", "Silicon is the element used in chips. Silicones are materials with chains of silicon and oxygen, used in products such as rubber sealants.", 100],
["Early computers", "An early computer calculated with switches", "Konrad Zuse's Z3 used about 2,300 relays. These electromechanical switches carried out binary calculations in 1941.", 141],
["Maps", "Sea level has an uneven shape", "Differences in gravity give mean sea level an irregular shape. Surveyors use a model called the geoid as a reference for elevations.", 142],
["Lunar water", "Water molecules exist on sunlit lunar ground", "The airborne SOFIA observatory detected water molecules at Clavius, a crater on the sunlit Moon. Sunlit lunar soil can hold traces of water.", 64],
["Australian rock art", "A rock shelter can hold a record across generations", "Paintings and carvings in Kakadu record activities of Aboriginal communities over a long span of time. Aboriginal people continue to live in the region.", 143],
["Elephants", "A trunk can end in one finger or two", "African elephants have two finger-like tips on their trunks. Asian elephants have a single tip that they use to manipulate objects.", 57],
["Space hardware", "Some rover solar cells used gallium", "The Mars Exploration Rovers carried solar panels that used gallium arsenide. This compound is also used as a semiconductor on Earth.", 49],
["Keyboards", "An electric typewriter became a computer input", "MIT researchers tried a Flexowriter with the Whirlwind computer in 1956. Direct typing offered an alternative to feeding a machine punched cards.", 79],
["Timekeeping", "The date line takes detours", "The International Date Line runs roughly along 180 degrees longitude. Its bends allow island groups to use the same calendar date.", 144],
["Planetary weather", "Jupiter's stripes have two names", "Dark bands are belts and bright ones are zones. Strong winds flow in alternating directions across the planet's banded atmosphere.", 34],
["Birds", "An ostrich runs on two toes per foot", "Each foot carries just two toes, and long legs propel the bird across open ground. It can spread its wings for balance when changing direction.", 91],
["Seawater", "Salt water is one reason engineers choose titanium", "Titanium resists corrosion in seawater. Engineers use it for equipment in desalination plants where salty water contacts the metal.", 87],
["Seaweed", "A floating seaweed can spend its life adrift", "Some Sargassum in the Atlantic grows and reproduces while floating. Its drifting mats provide shelter for small fish and young sea turtles.", 21],
["Salamanders", "A lost limb can grow back", "An axolotl can regenerate a missing leg. The replacement includes structures arranged into a working limb, down to the toes.", 76],
["Metals", "A silvery metal can cling to glass", "Indium metal sticks to glass and can form a reflective coating. Its compound indium tin oxide has a different use as a transparent conductor.", 28],
["Ocean oxygen", "A dead zone is short of oxygen", "In a coastal dead zone, dissolved oxygen falls too low for many animals. Mobile fish can leave while less mobile creatures may die.", 145],
["Birds", "A flamingo builds upwards with mud", "Both parents pull mud into a mound for their single egg. The raised nest keeps the egg above the surrounding ground.", 67],
["Ocean waves", "Ocean depth sets a tsunami's speed", "A tsunami can cross deep water quickly with a low wave height. In shallower water it slows down and its height can increase.", 146],
["Tree dwellers", "Two toes face each way", "Toucans have two toes pointing forwards and two pointing backwards. The arrangement gives the foot a grip on a branch from opposite sides.", 110],
["Ocean chemistry", "Rain helps deliver salt to the sea", "Slightly acidic rainwater weathers exposed rock on land. Rivers carry dissolved ions from that rock towards the ocean.", 147],
["Birds", "An owl pellet is a record of dinner", "An owl brings up compact pellets of material it could not digest. Bones and other remains inside can reveal which animals it ate.", 104],
["Mapping Earth", "Mapping a planet includes measuring how it turns", "Geodesists study Earth's gravity field, shape and orientation in space. All three help locate points precisely on its moving surface.", 148],
["Marsupials", "Two digits oppose three", "On each front paw of a koala, two digits face the other three. The arrangement helps it grip a branch while climbing.", 99],
["Reptiles", "A dragon can borrow a bird's mound", "Among the sites where a female Komodo dragon can lay eggs are nesting mounds built by scrubfowl. She can also dig a nest in soil.", 149]
];
const LEARNING = false;
const ACTION = false;
// Each generated transform includes this runtime and exactly one recipe.
async function readJSON(url) {
  const response = await fetch(url, {headers: {'User-Agent': 'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'}, signal: AbortSignal.timeout(10000)});
  if (!response.ok) throw Error('Source unavailable');
  return response.json();
}
function number(value) {
  if (value === null || value === undefined || value === '' || !Number.isFinite(Number(value))) throw Error('Incomplete reading');
  return Number(value);
}
const day = 86400000;
function iso(date) { return new Date(date).toISOString().slice(0,10); }
function board(value, caption, rows, stamp) {
  return {value: String(value), caption, rows: rows.map(([label, detail]) => ({label, detail: String(detail)})), stamp};
}
async function run(input) {
  const settings = input?.trmnl?.plugin_settings?.custom_fields_values || {};
  try {
    const now = new Date();
    const zone = input?.trmnl?.user?.time_zone_iana || 'UTC';
    const time = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone, hour:'2-digit', minute:'2-digit',hourCycle:'h23'}).format(new Date(d));
    const date = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone,day:'numeric',month:'short'}).format(new Date(d));
    const lat = number(settings.latitude ?? 51.5), lon = number(settings.longitude ?? -0.12);
    if (Math.abs(lat)>90 || Math.abs(lon)>180) throw Error('Invalid location');
    const nextState={};
    const result=await observe({nextState, settings, now, time, date, zone, lat, lon, state:input?.trmnl?.state || {}});
    if(Object.keys(nextState).length)result.trmnl_state=nextState;
    return result;
  } catch {
    return board('No reading', 'Check the recipe settings or try the next refresh.', [], 'Source unavailable');
  }
}

// A deterministic Fisher–Yates shuffle keeps only a small seed in saved state.
function permutation(size, seed, cycle) {
  let state = (seed + Math.imul(cycle, 0x9e3779b9)) >>> 0;
  const order = Array.from({length: size}, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ state >>> 15, state | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    const random = ((value ^ value >>> 14) >>> 0) / 4294967296;
    const j = Math.floor(random * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function positionAt(dayIndex, state) {
  const {size, seed, order, opening} = state;
  if (order === 'published') return (dayIndex + opening) % size;
  const cycle = Math.floor(dayIndex / size);
  const cards = permutation(size, seed, cycle);
  if (!cycle && opening >= 0) {
    const i = cards.indexOf(opening);
    [cards[0], cards[i]] = [cards[i], cards[0]];
  }
  if (cycle && dayIndex % size < 2) {
    const last = cycle === 1 ? positionAt(size - 1,state) : permutation(size,seed,cycle-1)[size-1];
    if (cards[0] === last) [cards[0],cards[1]] = [cards[1],cards[0]];
  }
  return cards[dayIndex % size];
}

function previousPosition(elapsed, state, offset) {
  if (!LEARNING) return (elapsed + offset) % 16;
  const rhythm = state.rhythm || 'classic';
  let lesson = elapsed;
  if (rhythm === 'spaced') {
    const studyDay = elapsed % 2 ? elapsed - (elapsed >= 7 ? 7 : 1) : elapsed;
    lesson = Math.floor(studyDay / 2);
  } else if (rhythm === 'classic') {
    lesson = elapsed - Math.floor(elapsed / 4) - (elapsed % 4 === 3 ? 3 : 0);
  }
  const size = state.rhythm ? DECK.length : 20;
  return ((lesson + offset + (state.shift || 0)) % size + size) % size;
}

async function observe(c) {
  const local = new Intl.DateTimeFormat('en-CA',{
    timeZone:c.zone, year:'numeric', month:'2-digit', day:'2-digit'
  }).format(c.now);
  const today = Math.floor(Date.parse(local+'T00:00:00Z') / day);
  const size = DECK.length;
  const order = c.settings.order === 'published' ? 'published' : 'shuffle';
  const inputOffset = Number(c.settings.offset);
  const offset = Number.isInteger(inputOffset) && inputOffset >= 0 && inputOffset < size ? inputOffset : 0;
  const prior = c.state;
  let state = prior;

  if (prior.size !== size || prior.order !== order || (order === 'published' && prior.offset !== offset)) {
    let opening = order === 'published' ? offset : -1;
    if (prior.order && (prior.size !== size || prior.order !== order)) {
      opening = positionAt(Math.max(0,today-prior.start),prior);
    } else if (!prior.order && Number.isInteger(prior.first)) {
      opening = previousPosition(Math.max(0,today-prior.first),prior,offset);
    }
    const seed = Number.isInteger(prior.seed) ? prior.seed : Math.floor(Math.random()*4294967296);
    state = {start:today, size, order, offset, opening, seed};
  }
  const position = positionAt(Math.max(0,today-state.start),state);
  const [topic,title,body,sourceIndex] = DECK[position];
  const [source,link] = SOURCES[sourceIndex];
  const label = ACTION ? 'Daily action' : 'Daily fact';
  return {...board(title,body,[],label+' · '+(position+1)+' / '+size), topic,source,link,trmnl_state:state};
}
