async function run(input) {
const SOURCES = [["NASA Venus", "https://science.nasa.gov/venus/facts/"], ["NASA Venus", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/venusfact.html"], ["NASA Moon", "https://science.nasa.gov/moon/facts/"], ["NASA Mars", "https://science.nasa.gov/resource/sunset-at-mars-gale-crater-curiosity/"], ["NASA Mars", "https://science.nasa.gov/mars/facts/"], ["NASA Mercury", "https://science.nasa.gov/mercury/facts/"], ["NASA Mercury", "https://www.jpl.nasa.gov/news/nasa-spacecraft-finds-new-mercury-water-ice-evidence/"], ["NASA Saturn", "https://science.nasa.gov/saturn/facts/"], ["NASA Uranus", "https://science.nasa.gov/uranus/facts/"], ["NASA Neptune", "https://science.nasa.gov/neptune/facts/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/education/tutorial_tides/tides07_cycles.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sound.html"], ["US Naval Observatory", "https://aa.usno.navy.mil/faq/leap_years"], ["US Naval Observatory", "https://aa.usno.navy.mil/faq/equinoxes"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/18/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/platypus"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/harp/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/50/tin"], ["National Park Service", "https://www.nps.gov/yell/learn/nature/hydrothermal-features.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1952/"], ["National Park Service", "https://www.nps.gov/redw/learn/nature/about-the-trees.htm"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sargassosea.html"], ["Library of Congress", "https://www.loc.gov/nls/services-and-resources/informational-publications/about-braille/"], ["NASA", "https://science.nasa.gov/sun/facts/"], ["NIST", "https://www.nist.gov/si-redefinition/meet-constants"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/344/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/wombat"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/trombone/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/49/indium"], ["National Park Service", "https://www.nps.gov/pefo/learn/nature/petrified-wood.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1951/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/ginger"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/upwelling.html"], ["National Park Service", "https://www.nps.gov/stli/learn/historyculture/statue-statistics.htm"], ["NASA", "https://science.nasa.gov/jupiter/facts/"], ["NIST", "https://www.nist.gov/si-redefinition/definitions-si-base-units"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/326/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/okapi"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/double-bass/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/27/cobalt"], ["National Park Service", "https://www.nps.gov/cave/learn/nature/cave.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1957/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/ferns"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/sand.html"], ["National Park Service", "https://www.nps.gov/inde/learn/historyculture/stories-libertybell.htm"], ["NASA", "https://science.nasa.gov/uranus/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/722/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/giant-panda"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/violin/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/31/gallium"], ["National Park Service", "https://www.nps.gov/brca/learn/nature/hoodoos.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1969/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/cactus"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/whale-fall.html"], ["Library of Congress", "https://www.loc.gov/exhibits/bibles/the-gutenberg-bible.html"], ["NASA", "https://science.nasa.gov/neptune/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/441/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/elephant"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/timpani/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/74/tungsten"], ["National Park Service", "https://www.nps.gov/havo/learn/nature/lava.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1976/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/bamboo"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/estuary.html"], ["NASA", "https://science.nasa.gov/moon/facts/"], ["NIST", "https://www.nist.gov/si-redefinition/kilogram/kilogram-focus-history"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/1592/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/flamingo"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/flute/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/18/argon"], ["National Park Service", "https://www.nps.gov/arch/learn/nature/geologicformations.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1963/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/acacia"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/coral.html"], ["NASA", "https://science.nasa.gov/saturn/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/1113/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/axolotl"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/oboe/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/5/boron"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1956/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/plants/grasses"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/coral_bleach.html"], ["National Park Service", "https://www.nps.gov/linc/learn/historyculture/lincoln-memorial-building-statistics.htm"], ["NASA", "https://science.nasa.gov/venus/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/700/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/cheetah"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/cello/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/22/titanium"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/pressure.html"], ["NASA", "https://science.nasa.gov/earth/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/514/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/ostrich"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/bassoon/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/10/neon"], ["National Park Service", "https://www.nps.gov/grca/learn/nature/grca-geology.htm"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1968/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/kelp.html"], ["NASA", "https://science.nasa.gov/mars/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/202/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/koala"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/14/silicon"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1971/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/mangroves.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/455/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/owl"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/29/copper"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/150/"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1944/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/thermocline.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/364/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/toucan"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/horn/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/2/helium"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1981/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/oceanblue.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/668/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/chameleon"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/6/carbon"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1948/"], ["National Park Service", "https://www.nps.gov/seki/learn/nature/bigtrees.htm"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/seamounts.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/353/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/meerkat"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1991/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/saltmarsh.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/438/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/giraffe"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/piccolo/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/83/bismuth"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/biolum.html"], ["NASA", "https://science.nasa.gov/mercury/facts/"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/660/"], ["Philharmonia Orchestra", "https://philharmonia.co.uk/resources/instruments/trumpet/"], ["Royal Society of Chemistry", "https://periodic-table.rsc.org/element/13/aluminium"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/ripcurrent.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/121/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/nautical-mile-knot.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/145/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/longitude.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/198/"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/red-panda"], ["Computer History Museum", "https://www.computerhistory.org/timeline/1941/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/geoid.html"], ["UNESCO World Heritage", "https://whc.unesco.org/en/list/147/"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/international-date-line.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/deadzone.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/tsunami.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/oceanwater.html"], ["NOAA Ocean Service", "https://oceanservice.noaa.gov/facts/geodesy.html"], ["San Diego Zoo Wildlife Alliance", "https://animals.sandiegozoo.org/animals/komodo-dragon"]];
const DECK = [
["Venus", "Venus takes longer to spin than to orbit the Sun", "Measured against the stars, one turn takes about 243 Earth days. Venus completes a lap around the Sun in about 225.", 0],
["Venus", "Sunrises on Venus come 117 Earth days apart", "Venus spins backwards as it orbits the Sun. That brings the Sun back into view well before Venus finishes its 243-day turn against the stars.", 1],
["Moon", "The Moon turns as it orbits", "One rotation takes about as long as one trip around Earth. This synchronous rotation keeps roughly the same lunar hemisphere facing us.", 2],
["Moon", "The far side of the Moon gets sunlight", "The same half of the Moon stays turned away from Earth. As the Moon orbits, sunlight falls on both the near and far sides.", 2],
["Mars", "Sunsets can look blue on Mars", "Fine dust scatters sunlight in the Martian atmosphere. Near the setting Sun, blue light reaches the eye more readily than the warmer colours.", 3],
["Mars", "Mars leans into its seasons", "The planet's spin axis tilts about 25 degrees. Over a Martian year, each hemisphere takes a turn leaning towards the Sun.", 4],
["Mercury", "One sunrise for two Mercury years", "One sunrise-to-sunrise cycle lasts about 176 Earth days. Mercury completes roughly two orbits during that interval.", 5],
["Mercury", "The closest planet has ice", "NASA’s MESSENGER spacecraft found evidence of water ice near Mercury’s north pole. Deep crater floors there stay in permanent shadow.", 6],
["Saturn", "Saturn is less dense than water", "That comparison uses the average for the whole planet, including its vast envelope of light gases.", 7],
["Saturn", "Saturn has a six-sided jet stream", "Around the north pole, the jet stream traces a hexagon tens of thousands of kilometres across.", 7],
["Uranus", "Uranus spins on its side", "Its spin axis tilts about 98 degrees. Near a solstice one pole can face the Sun for years.", 8],
["Neptune", "Neptune finished a lap in 2011", "That was its first full orbit since astronomers discovered it. One trip around the Sun takes Neptune about 165 Earth years.", 9],
["Oceans", "Some coasts get one high tide per lunar day", "Others get two. Those two high tides can be close in height or strikingly different, depending on the coast.", 10],
["Oceans", "Water carries sound faster than air", "Sound travels about 1,500 metres per second in seawater, compared with about 340 metres per second in air. Temperature and pressure affect the speed underwater.", 11],
["Time", "2000 was a leap year. 1900 wasn't.", "In the Gregorian calendar, a century year gains a leap day only if its number divides evenly by 400.", 12],
["Time", "Daylight usually beats darkness at the equinox", "The clock starts at sunrise when the Sun's first edge appears. Earth's atmosphere also bends sunlight over the horizon. Both lengthen the measured day.", 13],
["Ethiopia", "Lalibela's churches were cut into solid rock", "Medieval builders carved eleven churches into the rock at Lalibela in Ethiopia. Pilgrims still come here to worship.", 14],
["Platypuses", "Platypuses hunt with their eyes shut", "Underwater, receptors in the bill pick up the tiny electrical signals that living prey give off.", 15],
["Orchestra", "Harpists tune notes with their feet", "Seven pedals on a concert harp change the pitches available across its 47 strings. A player can change key without stopping to retune each string.", 16],
["Glassmaking", "Window glass can float on a metal bath", "In the float process, molten glass spreads across molten tin. This helps produce a flat sheet with smooth surfaces.", 17],
["Hot springs", "Pressure builds before a geyser erupts", "A narrow passage beneath the hot spring lets pressure build. When it drops, water and steam rush upwards.", 18],
["Early games", "OXO players chose squares with a telephone dial", "In Cambridge in 1952, a player turned a rotary dial to make a move. The EDSAC computer displayed the noughts and crosses on a cathode-ray tube.", 19],
["Redwoods", "Fog can water a forest", "Fog condenses on a coast redwood's foliage. Drops reach the forest floor, supplying moisture during California's dry summer.", 20],
["Ocean currents", "Currents mark the borders of the Sargasso Sea", "In the North Atlantic, moving water surrounds this sea on every side. Its boundaries shift with the currents.", 21],
["Writing systems", "Six dots offer 63 raised patterns", "Each dot in a traditional braille cell can be raised or flat. Six positions give 64 combinations, including the entirely blank cell.", 22],
["Solar physics", "The Sun spins at different speeds", "The Sun is made of plasma. Near its equator it rotates in roughly 25 Earth days, while its polar regions take about 36 days.", 23],
["Light and distance", "The metre takes its length from light", "Light travels exactly 299,792,458 metres in one second in a vacuum. A metre is the distance it covers in one 299,792,458th of that second.", 24],
["Roman engineering", "The Romans sent water over the Gard", "Water bound for Nîmes crossed the river on the Pont du Gard. Its three tiers supported the aqueduct high above the river.", 25],
["Wombats", "Wombat pouches open towards the tail", "As a mother wombat digs with her front paws, the rear-facing opening helps keep loose soil out of her joey's pouch.", 26],
["Brass", "How a trombone slides between notes", "Extending the slide lengthens the column of air inside. A player can change its length smoothly enough to glide from one pitch to another.", 27],
["Touchscreens", "Touchscreens use a see-through conductor", "Indium tin oxide sticks to glass and carries electric current while letting light from the screen pass through.", 28],
["Fossils", "Stone logs can look neatly sawn", "At Petrified Forest, brittle quartz in fossil logs cracks cleanly under stress. The evenly spaced breaks can resemble cuts made with a saw.", 29],
["Business computing", "A tea company built a computer for cakes", "J. Lyons & Co. developed LEO to help schedule production and deliveries for its British tea shops. The company later manufactured computers for others.", 30],
["Kitchen botany", "The ginger in your kitchen is a stem", "The knobbly piece sold as ginger root is a rhizome, an underground stem. It grows real roots downwards and shoots upwards.", 31],
["Ocean currents", "Wind can bring deep water to the surface", "When wind carries surface water away, colder water can rise to replace it. Nutrients brought up from the depths help support plankton.", 32],
["Sculpture", "Liberty's copper skin is 2.4 millimetres thick", "The Statue of Liberty gets its shape from thin copper sheets. A much heavier framework inside supports them.", 33],
["Gas giants", "The largest planet has the shortest day", "Jupiter turns once in just under ten Earth hours. Its year, by contrast, takes nearly twelve Earth years.", 34],
["Atomic time", "A second counts billions of atomic cycles", "The SI second uses a transition in caesium-133. Radiation at the specified frequency completes 9,192,631,770 cycles in one second.", 35],
["Jordan", "Petra's builders worked with the cliff face", "Some buildings at this trading centre in southern Jordan were carved into rock. Gorges led travellers in from routes linking Arabia, Egypt and the Mediterranean.", 36],
["Forest mammals", "Okapis leave scent marks underfoot", "Glands on an okapi's feet leave sticky marks as it walks. Another okapi can pick up the scent along the trail.", 37],
["Musical notation", "Double bass notes sound an octave below the page", "The player sees a note on the orchestral part and plays it one octave lower. Writing bass parts this way keeps the low pitches easier to read.", 38],
["Pigments", "Cobalt keeps its blue in the kiln", "Cobalt compounds give porcelain glazes an intense blue that survives firing. Glassmakers have used them for centuries too.", 39],
["Caves", "Acid carved Carlsbad Cavern from below", "Rising water carried hydrogen sulfide into the limestone. Where it met oxygen, sulfuric acid formed and ate away the rock.", 40],
["Digital pictures", "Russell Kirsch scanned a photo of his baby son", "In 1957 Kirsch and his team ran a small portrait of Walden through a drum scanner to turn it into a digital image.", 41],
["Ferns", "Each dot on a fern can hold many spore cases", "Look under a fern frond for clusters of spore cases. Each cluster has a name of its own, a sorus.", 42],
["Beaches", "Some sand has passed through a fish", "Parrotfish scrape algae from reefs and grind up pieces of coral skeleton along with their food. Fine grains come out the other end.", 43],
["Metalwork", "Repairers widened the Liberty Bell's crack", "In 1846 workers opened up a thin split in the bell to try to stop it spreading. Their repair left the wide gap visible today.", 44],
["Planetary colour", "Methane gives Uranus its blue-green tint", "Methane high in the planet's atmosphere absorbs some of the red in sunlight. More of the blue and green light makes its way back to us.", 45],
["Counting particles", "Chemists count by the mole", "A dozen means 12. A mole means exactly 6.02214076 × 10²³. The chemist specifies what's being counted, such as atoms or molecules.", 35],
["Philippines", "Rice fields can follow a mountain's contours", "Ifugao farmers shaped stepped fields into mountain slopes. Generations have maintained the terraces and passed on the knowledge needed to grow rice there.", 46],
["Pandas", "A panda grips bamboo with its wrist", "An enlarged wrist bone works alongside the giant panda's five digits. This extra gripping surface helps it turn a bamboo stalk as it eats.", 47],
["Strings", "A violin bow has a frog", "The frog is the part of the bow by the player's hand. A traditional bow has horsehair stretched along a stick from the frog towards the tip.", 48],
["Elements", "Gallium melts just below 30°C", "A piece of gallium can stay solid in a cool room, then turn to liquid in the warmth of a hand.", 49],
["Erosion", "Ice can split a rock without moving downhill", "Water seeps into cracks at Bryce Canyon and expands when it freezes. Repeated freezing helps carve the towers known as hoodoos.", 50],
["Space computing", "Apollo software was woven into memory", "In Apollo's rope memory, wires passed through or around tiny cores to represent bits. A program could take months to weave by hand.", 51],
["Desert plants", "A cactus spine is a specialised leaf", "Spines grow out of small buds called areoles. The green stem takes on the work of photosynthesis as well as storing water.", 52],
["Deep sea", "Whales feed the deep sea long after they die", "When a carcass sinks, scavengers strip the soft tissue first. Later, other organisms draw nutrients from the bones.", 53],
["Early printing", "One Gutenberg Bible was printed on skin", "The Library of Congress copy is printed on vellum, a fine animal parchment. Printing and manuscript making could use the same material.", 54],
["Astronomy history", "Mathematics pointed a telescope towards Neptune", "Urbain Le Verrier predicted where to look. In 1846 Johann Galle found Neptune on his first night of searching from Berlin.", 55],
["Brightness", "A unit of light is tuned to human eyes", "The candela definition uses radiation at 540 trillion hertz. That frequency lies in the green part of the spectrum, where daylight vision is sensitive.", 24],
["Ancient China", "China's terracotta warriors have different faces", "The figures stand guard at the burial complex of China's first emperor. Among the ranks are terracotta horses and chariots.", 56],
["Elephants", "Elephant molars move forwards", "A replacement molar grows behind a worn one and moves along the jaw. An elephant may use six sets of grinding teeth in its lifetime.", 57],
["Percussion", "Timpanists change pitch with a pedal", "The pedal changes the tension in the drumhead. A player can retune the kettledrum as the harmony changes.", 58],
["Lighting", "Why tungsten works in light bulbs", "Current heats the thin filament until it glows. Tungsten can take the heat because it has the highest melting point of any metal.", 59],
["Volcanoes", "Lava can turn rough on its way downhill", "In Hawaii, smooth pāhoehoe can give way to rough ʻaʻā farther along the same flow.", 60],
["Supercomputers", "A computer's curved shape helped it run faster", "The Cray-1 supercomputer was built in a C shape. Shorter connections cut the time that electrical signals needed to travel between components.", 61],
["Grasses", "A bamboo grove grows on underground stems", "Running bamboos send horizontal rhizomes away from the parent plant. New canes can then emerge some distance from the old ones.", 62],
["Coasts", "River water and seawater share an estuary", "Where river water meets the ocean, the mixture is often brackish. Its saltiness can change as freshwater flows and the tide comes and goes.", 63],
["Sculpture", "Look for the broken shackle at Liberty's feet", "Chains and a broken shackle lie at the Statue of Liberty's feet, hidden from people looking up from the ground.", 33],
["Lunar geology", "The Moon has a layer of crushed rock", "Impacts have broken surface material into dust and fragments called regolith. Below that lies a deeper layer of fractured bedrock.", 64],
["Measurement history", "The kilogram once lived near Paris", "For more than a century, a platinum-iridium cylinder defined the kilogram. In 2019 a definition based on the Planck constant took its place.", 65],
["Archaeology", "Stone Age rice growers built dams", "The Neolithic city of Liangzhu in China's Yangtze basin depended on rice cultivation. Remains include high dams at a valley mouth and low dams on the plain.", 66],
["Birds", "Flamingos get their pink from food", "The algae and small crustaceans they eat contain carotenoid pigments. Those pigments give the feathers their pink colour.", 67],
["Woodwinds", "A piccolo sounds higher than its notes look", "A piccolo normally sounds one octave above its written part. A standard concert flute sounds at the pitch printed on the page.", 68],
["Windows", "Argon can fill the gap in double glazing", "The sealed gap between panes can be filled with argon. Welders also use this unreactive gas to shield metal as they work.", 69],
["Desert geology", "Water carves arches in the desert", "At Arches National Park, water enters fractures in sandstone. Weathering gradually shapes fins of rock and then openings through those fins.", 70],
["Digital drawing", "A light pen could draw on a screen in 1963", "Ivan Sutherland's Sketchpad let a designer use a light pen to draw and change geometric shapes. It was developed as his doctoral project at MIT.", 71],
["Tree products", "Some food labels list tree sap", "Gum arabic comes from hardened sap of African acacias. It helps ingredients stay mixed in products such as sweets and soft drinks.", 72],
["Reefs", "A coral reef is built by animals", "Reef-building coral polyps lay down hard skeletons. Many generations of these tiny animals can build a structure visible from far above.", 73],
["Writing systems", "A braille symbol can stand for a whole word", "Contracted braille uses patterns for common groups of letters and words. These contractions reduce the number of pages a reader has to handle.", 22],
["Planetary rings", "Saturn's rings have no single rotation speed", "The main rings are made of countless pieces on separate orbits. Particles at different distances take different times to circle Saturn.", 74],
["Measurement history", "An early weight standard began with rainwater", "In 1668 John Wilkins proposed a standard weight based on a volume of rainwater. The Royal Society-era proposal was never adopted.", 65],
["Architecture", "Up to 800 people could share one tulou", "Families in Fujian lived around a common courtyard in these large earthen buildings. Some were circular and others square.", 75],
["Salamanders", "Axolotls keep their gills into adulthood", "The feathery gills stay on the outside of the head as the salamander grows. An axolotl also has lungs and can gulp air at the surface.", 76],
["Woodwinds", "The English horn belongs with the oboes", "The cor anglais, or English horn, has a conical wooden bore and a double reed. It is a larger relative of the oboe.", 77],
["Glassmaking", "Boron helps glass cope with heat", "Boron oxide is an ingredient of borosilicate glass. This heat-resistant family of glasses is useful in laboratory equipment.", 78],
["Rock formation", "Hot springs can build stone staircases", "At Yellowstone's Mammoth Hot Springs, water dissolves limestone underground. At the surface, deposited calcite builds pale travertine terraces.", 18],
["Storage", "IBM's RAMAC stacked fifty disks", "Each metal disk had a magnetic coating. Together the fifty platters could store about five million characters.", 79],
["Grasslands", "A blade of grass grows from its base", "A grass leaf can keep lengthening after an animal bites off the tip. Its growth region sits low on the blade.", 80],
["Reefs", "A bleached coral can still be alive", "Stress can make coral lose the microscopic algae living in its tissue. A pale colony can recover if conditions improve.", 81],
["Architecture", "Beeswax helped light a stone ceiling", "The Lincoln Memorial's ceiling panels are made of Alabama marble. Builders saturated the stone with melted beeswax to make it more translucent.", 82],
["Planetary weather", "Venus has about 93 times Earth's surface pressure", "At ground level on Venus, the atmosphere presses down about as hard as deep water does on Earth. The comparison uses Earth's sea-level pressure.", 83],
["Peru", "A desert drawing can stretch for kilometres", "On Peru's dry coastal plain, people scratched the Nasca and Palpa geoglyphs into the ground. Designs range from animal shapes to long geometric lines.", 84],
["Big cats", "A cheetah steers with its tail", "When pursuing prey, a cheetah uses its long tail to help control direction. Its flexible spine also lets its front legs reach far ahead.", 85],
["Bowing", "A bouncing bow makes separate notes", "A cellist can let the bow spring off the string between notes. That produces a different attack from keeping the bow in contact.", 86],
["Pigments", "White paint can contain titanium", "Titanium dioxide is a bright white pigment. It appears in paints and also gives a white colour to plastics, enamels and paper.", 87],
["Minerals", "A fossil log's rainbow is made of minerals", "Quartz makes up most of the petrified wood in Arizona's Petrified Forest. Traces of iron, manganese and other materials give it colour.", 29],
["Computer music", "A computer played Colonel Bogey in 1951", "Programmer Geoff Hill taught the Australian computer CSIRAC the march for a demonstration.", 30],
["Ants and trees", "Acacias can house ants inside their thorns", "Some acacias grow swollen thorns with room for ants inside. The ants defend their host from animals that would eat it.", 72],
["Deep sea", "Ten metres of seawater adds an atmosphere", "As a diver descends, more water presses down from above. Every ten metres adds roughly as much pressure as the air exerts at sea level.", 88],
["Book design", "Why it's called the 42-line Bible", "Look at a typical page of the Gutenberg Bible. Each of its two columns contains 42 lines of type.", 54],
["Plate tectonics", "A continent moves at about fingernail speed", "NASA compares the westward motion of the North American plate with the growth of a fingernail. Small yearly movements add up over geological time.", 89],
["Orkney", "A village and a tomb share a Neolithic landscape", "Skara Brae's settlement, the chambered tomb at Maeshowe and two stone circles preserve different parts of life in Orkney some 5,000 years ago.", 90],
["Birds", "Several hens can share one nest", "Ostrich hens sometimes lay their eggs in the same shallow scrape. The territorial male and the dominant hen help incubate the clutch.", 91],
["Woodwinds", "Bassoonists need both thumbs to play", "Playing the keys takes all ten fingers. Inside, the tube folds back on itself to fit about two and a half metres of air column into the instrument.", 92],
["Lighting", "Pure neon has a signature colour", "Run an electric discharge through a tube of pure neon and it glows reddish orange. Other gases help make other colours of illuminated sign.", 93],
["Landforms", "A river cut down as a plateau stood high", "Uplift raised the Colorado Plateau before the Grand Canyon took shape. The elevated landscape gave the river a long descent on which to erode rock.", 94],
["Computer interfaces", "In 1968, an audience watched a shared edit", "Douglas Engelbart's team demonstrated shared editing live in San Francisco. The same presentation showed videoconferencing and a computer mouse.", 95],
["Flowering plants", "Bamboo can wait decades to flower", "Some bamboo species grow for more than a century between flowering episodes. These tree-sized plants belong to the grass family.", 62],
["Underwater forests", "A seaweed can grow nearly half a metre a day", "In favourable conditions giant kelp can add about 45 centimetres in a day. Its tall blades form a canopy over the seabed.", 96],
["Sculpture", "Liberty's flame is lit by reflected light", "The torch fitted in 1986 has a copper flame covered with gold leaf. It reflects sunlight by day and light from floodlights by night.", 33],
["Planetary colour", "Mars gets its colour from oxidised iron", "Iron in Martian rocks and dust reacts to form reddish minerals. Fine dust carried into the atmosphere spreads the colour across the view.", 97],
["Sri Lanka", "Visitors to Sigiriya climbed through a lion", "The ancient capital stood on a granite peak in Sri Lanka. A monumental lion of brick and plaster once marked the ascent.", 98],
["Marsupials", "A koala has a built-in grooming comb", "Two toes on each hind foot are joined together. Their claws make a handy tool for combing through the koala's fur.", 99],
["Playing technique", "Harpists usually leave their little fingers free", "On a concert harp, each hand plucks with the thumb and the next three fingers.", 16],
["Electronics", "A tiny impurity can make a chip useful", "Electronic chips start with exceptionally pure silicon. Carefully added traces of elements such as boron change how it carries charge.", 100],
["Geothermal colour", "Iron oxides colour Yellowstone's bubbling mud", "At the Fountain Paint Pot, iron oxides help give the mud its pink, beige and grey tones. Its appearance also changes with the water supply.", 18],
["Email", "An old symbol found a new job in email", "Ray Tomlinson chose the @ sign for addresses on the ARPANET. It became the familiar separator between the user and the host.", 101],
["Spices", "Ginger, turmeric and cardamom are relatives", "The three spices taste quite different but all come from plants in the ginger family.", 31],
["Coasts", "Roots can help build a coastline", "Mangrove roots slow tidal water. Fine sediment settles among them, accumulating on the seabed and helping protect the shore from erosion.", 102],
["Music notation", "Braille has a code for sheet music", "Louis Braille used the same six-dot cell for music and writing. A reader can follow the musical symbols by touch.", 22],
["Solar atmosphere", "The Sun's outer atmosphere is hotter than its face", "The visible photosphere is about 5,500°C. In the corona, farther from the core, temperatures can reach millions of degrees.", 23],
["Greece", "Monasteries stand on sandstone pillars", "At Meteora, monks settled on steep rock columns. Frescoes survive inside monasteries built high above the valley floor.", 103],
["Birds", "An owl's face helps it listen", "Feathers around the face form a disc that directs sound towards the ear openings. The conspicuous feather tufts on some owls are separate.", 104],
["Playing technique", "Bass players have two styles of bow", "A double bassist may use a French bow or a taller German bow. The German style is held with an underhand grip.", 38],
["Metalworking", "Bronze begins with copper", "Tin added to copper forms a harder alloy. Bronze tools helped give an entire period of human history its name.", 105],
["Limestone", "Mammoth Cave runs for hundreds of kilometres", "Kentucky's national park protects a network of passages winding through the limestone underground.", 106],
["Computing machines", "The Harvard Mark I kept time with a shaft", "The room-sized calculator used a rotating shaft about 15 metres long to keep its parts moving in step.", 107],
["Redwoods", "A fallen redwood can leave living copies", "Coast redwoods can sprout from a stump or the roots of a fallen tree. New trunks can therefore share the original tree's genetic material.", 20],
["Ocean layers", "The sea can cool sharply in one layer", "Below the sun-warmed surface, water temperature can fall rapidly with depth. Oceanographers call this transition a thermocline.", 108],
["Public history", "Abolitionists helped name the Liberty Bell", "The bell began as Pennsylvania's State House bell. Campaigners against slavery adopted it as a symbol and helped popularise its familiar name.", 44],
["Planetary moons", "Triton orbits against Neptune's spin", "The moon travels around Neptune in the opposite direction to the planet's rotation. That orbit is a clue that Neptune captured Triton.", 55],
["Zimbabwe", "A medieval city traded across southern Africa", "Great Zimbabwe was a centre of Shona civilisation between the 11th and 15th centuries. Its ruins cover nearly 80 hectares.", 109],
["Birds", "A toucan bill has internal scaffolding", "A network of slender bony struts braces the inside of the bill. This gives a large beak strength without making it solid and heavy.", 110],
["Instrument design", "A horn's curves hide metres of tubing", "A coiled horn fits a long air path into the player's arms. The tubing widens towards the bell, with a cylindrical stretch through the valve section.", 111],
["Magnetism", "Liquid helium keeps MRI magnets cold", "Many scanners use helium to cool their superconducting magnets. At low enough temperatures, current flows through the magnets without electrical resistance.", 112],
["Home computers", "The BBC made computing a TV subject", "The BBC Computer Literacy Project paired its broadcasts with the BBC Micro. Viewers who had the machine could try the examples at home.", 113],
["Desert nights", "Some plants open their pores at night", "Many cacti take in carbon dioxide when the air is cooler. Opening pores at night helps limit water lost from their tissues.", 52],
["Ocean light", "Water filters sunlight by colour", "Water absorbs red light more readily than blue. Suspended particles can change the colour you see from the shore.", 114],
["Planetary rings", "Jupiter's rings are easiest to see when backlit", "Voyager 1 discovered rings around Jupiter in 1979. Their small, dark particles are faint unless sunlight illuminates them from behind.", 34],
["Cambodia", "Angkor preserves several capitals", "Angkor Wat is one temple within a much larger landscape. The park contains remains of successive Khmer capitals dating from the ninth to fifteenth centuries.", 115],
["Reptiles", "A chameleon can look two ways at once", "Its eyes can turn and focus separately. Once it locates prey, the chameleon can aim both eyes towards the same target.", 116],
["Instrument making", "A cello can have a carbon-fibre body", "Traditional cellos use spruce and maple. Makers have also built versions from carbon fibre while retaining the familiar bowed strings.", 86],
["Writing", "A pencil and a diamond share an element", "The graphite in a pencil and the diamond in a cutting tool are both carbon. Different arrangements of the atoms give them different properties.", 117],
["Information theory", "Cybernetics gets its name from a steersman", "Norbert Wiener borrowed the Greek word for a steersman when naming cybernetics, the study of control and communication.", 118],
["Tree rings", "Giant sequoias carry a fire history in their rings", "A fire can scar a tree without killing it. Researchers use the growth rings around the scars to date fires as far back as about 2,000 years.", 119],
["Underwater mountains", "Mountains can end beneath the waves", "A seamount rises steeply from the seabed without emerging as an island. Many of these submerged peaks are extinct volcanoes.", 120],
["Magnetism", "A planet's magnetic poles can be far off-axis", "The magnetic axis of Uranus is tilted nearly 60 degrees from its spin axis. Its magnetic field is also offset from the planet's centre.", 45],
["North America", "Chaco Canyon linked ancestral Pueblo communities", "Between about 850 and 1250, ancestral Pueblo communities across the Four Corners region gathered at Chaco Canyon for trade and ceremony.", 121],
["Meerkats", "A meerkat announces guard duty", "One adult climbs to a lookout and calls while the group forages. A different call warns the others when it spots a predator.", 122],
["Instrument history", "A metal flute is still a woodwind", "The orchestral flute was once commonly wooden. The shift to metal construction left it in the same family of instruments.", 68],
["Packaging", "A tin can may be mostly steel", "Some food cans are steel with a thin coating of tin. The tin protects the surface while the underlying steel supplies the structure.", 17],
["Mechanical computing", "Babbage's Victorian design ran in 1991", "London's Science Museum built his Difference Engine No. 2 from the original design, using techniques available in Babbage's day.", 123],
["Leaves", "A leaf stalk can do a leaf blade's job", "Some dry-country acacias have flattened leaf stalks in place of feathery compound leaves. These blade-like stalks are called phyllodes.", 72],
["Wetlands", "The tide soaks a marsh's spongy floor", "Salt-marsh peat forms from partly decomposed plant material. It can build up into a thick layer of roots and waterlogged soil.", 124],
["Planetary rings", "Parts of Saturn's rings are only ten metres thick", "The ring system spans hundreds of thousands of kilometres from side to side. Seen edge-on, parts of the main rings measure only about ten metres thick.", 74],
["China", "The Great Wall grew by joining earlier walls", "Around 220 BCE, Qin Shi Huang connected older fortifications. Later dynasties extended the system over many centuries.", 125],
["Giraffes", "The bumps on a giraffe's head are ossicones", "Look for the pair of hair-covered projections on top of the head. Both male and female giraffes have them.", 126],
["Musical scores", "Sousa gave the piccolo its own tune", "The high, agile solo in Sousa's The Stars and Stripes Forever is written for piccolo. The instrument also appears in Beethoven's Fifth Symphony finale.", 127],
["Cosmetics", "A bismuth compound gives a pearly sheen", "Bismuth oxychloride is used in cosmetics for its pearly appearance. A different bismuth compound supplies a yellow pigment.", 128],
["Computer music", "A computer helped write a string quartet", "Lejaren Hiller and Leonard Isaacson used ILLIAC for experiments in composition. The resulting Illiac Suite was scored for four string players.", 79],
["Ocean light", "A flash in dark seawater can come from an animal", "Some marine animals produce their own light through a chemical reaction. This is called bioluminescence.", 129],
["Planetary nights", "Mercury can be bitterly cold after dark", "Surface temperatures on the sunlit planet can approach 430°C. With little atmosphere to retain heat, the night side can fall to about −180°C.", 130],
["Historic timber", "Japanese timber buildings have stood for centuries", "Some Buddhist buildings in the Horyu-ji area date to the late seventh or early eighth century, more than a thousand years ago.", 131],
["Forest mammals", "Okapis strip leaves with their tongues", "An okapi wraps its dark tongue around leaves and buds, then pulls them from the twig.", 37],
["Orchestration", "A trumpet can have a gentle voice", "A softly played muted trumpet can sound surprisingly close to an oboe. Shostakovich exchanged material between the two in his First Symphony.", 132],
["Telescopes", "A telescope mirror can wear a metal film", "Aluminium deposited in a vacuum makes a thin reflective surface. The coating reflects light without requiring a mirror made of solid aluminium.", 133],
["Video games", "An arcade space game ran without a microprocessor", "Computer Space, released in 1971, created its gameplay with dedicated electronic circuits. It had neither a microprocessor nor the usual RAM or ROM chips.", 101],
["Shorelines", "Rip currents also form in lakes", "A narrow current moving away from a beach can form along the Great Lakes. Ocean tides are not required for this kind of flow.", 134],
["Starlight", "Sunlight begins with fusion", "In the Sun's core, hydrogen nuclei combine to form helium. Some of the mass involved is released as energy that eventually reaches space.", 23],
["Nepal", "Seven monument zones share the Kathmandu Valley", "The heritage site includes three Durbar Squares alongside Buddhist stupas and Hindu temples.", 135],
["Birds", "A flamingo's meal passes through a sieve", "The bird pumps water out through the sides of its bill. Rows of fine plates trap food particles as the water escapes.", 67],
["Instrument design", "Concert harp strings pull with nearly a tonne-force", "That's the combined pull of all the strings. The harp's neck has to bear the load while holding each string in tune.", 16],
["Living chemistry", "Vitamin B12 has cobalt at its centre", "The body needs only a trace of cobalt. In vitamin B12, an atom of this metal sits at the active centre.", 39],
["Character codes", "Seven bits can label 128 things", "The original ASCII character code used 128 binary patterns. Some stood for letters and digits, others for actions such as a carriage return.", 71],
["Navigation", "One knot is 1,852 metres per hour", "A knot is a speed of one nautical mile per hour. The international nautical mile is exactly 1,852 metres long.", 136],
["Giant planets", "Hydrogen acts like a metal deep inside Jupiter", "Enormous pressure makes hydrogen electrically conductive. Motion in this deep layer helps generate Jupiter's powerful magnetic field.", 34],
["Patagonia", "Icebergs can form far from the ocean", "Glaciers in Argentina's Los Glaciares National Park meet Lake Argentino. Ice breaking from their fronts floats away into freshwater.", 137],
["Platypuses", "Platypuses brake with their back feet", "The broad front feet supply the power on a dive. The back feet help the animal slow down and steer.", 15],
["Strings", "A bass tunes its strings in fourths", "The usual four strings of a double bass sound E, A, D and G from lowest to highest. Each neighbouring pair is a perfect fourth apart.", 38],
["Air", "Argon outranks carbon dioxide in the air", "Argon makes up roughly 0.94% of Earth's atmosphere. Only nitrogen and oxygen are more abundant in the dry air around us.", 69],
["Email history", "Queen Elizabeth II sent email in 1976", "The Queen sent a message from the Royal Signals and Radar Establishment at Malvern during a demonstration of computer networking.", 61],
["Maps", "Degrees of longitude narrow towards the poles", "Meridians meet at both poles. The ground distance between neighbouring degrees of longitude is greatest at the equator.", 138],
["Martian calendar", "Seasons on Mars have unequal lengths", "Mars moves at different speeds around its elliptical orbit. A season's length therefore depends on which part of the orbit the planet is crossing.", 97],
["Urban archaeology", "Cahokia's inhabitants built about 120 mounds", "Thousands of people once lived at this Mississippian farming settlement near present-day St Louis. Earthen mounds stood throughout the city.", 139],
["Tree dwellers", "A red panda sleeps beneath its tail", "A resting red panda can curl up with its long, furry tail pulled across its face. The same tail helps it balance on branches.", 140],
["Everyday materials", "Silicon and silicone do different jobs", "Silicon is the element used in chips. Silicones are materials with chains of silicon and oxygen, used in products such as rubber sealants.", 100],
["Early computers", "The Z3 calculated with about 2,300 relays", "In 1941 these electromechanical switches carried out binary calculations inside Konrad Zuse's computer.", 141],
["Maps", "Sea level has an uneven shape", "Differences in gravity give mean sea level an irregular shape. Surveyors use a model called the geoid as a reference for elevations.", 142],
["Lunar water", "SOFIA found water on sunlit lunar ground", "From an airborne observatory, researchers detected water molecules at Clavius, a crater where sunlight reaches the Moon's surface.", 64],
["Australian rock art", "Kakadu's rock art records Aboriginal life", "Generations of Aboriginal people painted and carved scenes in Kakadu's rock shelters. Their communities still live in the region today.", 143],
["Elephants", "Elephant trunks have different numbers of tips", "An African elephant has two finger-like tips at the end of its trunk. An Asian elephant has one. The tips help the animal handle objects.", 57],
["Space hardware", "Gallium went to Mars in rover solar panels", "The solar cells on the Mars Exploration Rovers used gallium arsenide. This compound is also used as a semiconductor on Earth.", 49],
["Keyboards", "An electric typewriter became a computer input", "MIT researchers tried a Flexowriter with the Whirlwind computer in 1956. Direct typing offered an alternative to feeding a machine punched cards.", 79],
["Timekeeping", "The date line takes detours", "The International Date Line runs roughly along 180 degrees longitude. Its bends allow island groups to use the same calendar date.", 144],
["Planetary weather", "Jupiter's stripes have two names", "Dark bands are belts and bright ones are zones. Strong winds flow in alternating directions across the planet's banded atmosphere.", 34],
["Birds", "Ostriches run on two toes per foot", "Long legs propel an ostrich across open ground. When it changes direction, it can spread its wings for balance.", 91],
["Seawater", "Titanium stands up to seawater", "Engineers use titanium for parts of desalination plants that touch salty water because the metal resists corrosion.", 87],
["Seaweed", "A floating seaweed can spend its life adrift", "Some Sargassum in the Atlantic grows and reproduces while floating. Its drifting mats provide shelter for small fish and young sea turtles.", 21],
["Salamanders", "Axolotls can regrow a leg, toes and all", "The replacement has to grow the right structures in the right places for the limb to work. Even the toes grow back.", 76],
["Metals", "Indium sticks to glass", "The silvery metal can form a reflective coating. A compound made with it, indium tin oxide, lets light pass through while carrying an electric current.", 28],
["Ocean oxygen", "A dead zone is short of oxygen", "In a coastal dead zone, dissolved oxygen falls too low for many animals. Mobile fish can leave while less mobile creatures may die.", 145],
["Birds", "Flamingos lay their egg on a mound of mud", "Both parents pull mud together to build the raised nest. It holds their single egg above the ground.", 67],
["Ocean waves", "Ocean depth sets a tsunami's speed", "A tsunami can cross deep water quickly with a low wave height. In shallower water it slows down and its height can increase.", 146],
["Tree dwellers", "Toucans grip a branch from both sides", "Two toes on each foot point forwards and two point backwards, wrapping around opposite sides of the branch.", 110],
["Ocean chemistry", "Rain helps deliver salt to the sea", "Slightly acidic rainwater weathers exposed rock on land. Rivers carry dissolved ions from that rock towards the ocean.", 147],
["Birds", "An owl pellet is a record of dinner", "An owl brings up compact pellets of material it could not digest. Bones and other remains inside can reveal which animals it ate.", 104],
["Mapping Earth", "Mapping a planet includes measuring how it turns", "Geodesists study Earth's gravity field, shape and orientation in space. All three help locate points precisely on its moving surface.", 148],
["Marsupials", "Koalas climb with a two-against-three grip", "On each front paw, two digits oppose the other three. The koala can grasp either side of a branch as it climbs.", 99],
["Reptiles", "Komodo dragons sometimes nest in birds' mounds", "A female Komodo dragon can lay her eggs in a mound built by scrubfowl. She can also dig a nest of her own.", 149]
];
const LEARNING = false;
const ACTION = false;
const day = 86400000;
const board = (value, caption, rows, stamp) => ({value, caption, rows, stamp});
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
  if (!cycle && opening >= 0 && opening < size) {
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
  let today;
  try {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: c.zone, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(c.now);
    const calendar = Object.fromEntries(parts.map(part => [part.type, part.value]));
    today = Math.floor(Date.UTC(+calendar.year, +calendar.month - 1, +calendar.day) / day);
  } catch {
    today = Math.floor(c.now.getTime() / day);
  }
  const size = DECK.length;
  const order = c.settings.order === 'published' ? 'published' : 'shuffle';
  const inputOffset = Number(c.settings.offset);
  const offset = Number.isInteger(inputOffset) && inputOffset >= 0 && inputOffset < size ? inputOffset : 0;
  const prior = c.state;
  let state = prior;

  if (prior.size !== size || prior.order !== order || (order === 'published' && prior.offset !== offset)) {
    let opening = order === 'published' ? offset : -1;
    if (order === 'shuffle' && prior.order && (prior.size !== size || prior.order !== order)) {
      opening = positionAt(Math.max(0,today-prior.start),prior);
    } else if (order === 'shuffle' && !prior.order && Number.isInteger(prior.first)) {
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

const t = input?.trmnl || {};
return observe({now: new Date(), zone: t.user?.time_zone_iana || 'UTC', settings: t.plugin_settings?.custom_fields_values || {}, state: t.state || {}});
}
