/* Little Universe / content.js (classic script; shares global scope; load order is set in index.html) */
/* ---------- curated content ---------- */
const FACTS=[
{id:"f1",c:"Space",t:"A day on Venus is longer than its year",b:"Venus spins so slowly that one rotation takes about 243 Earth days, but it circles the Sun in about 225. Its day really is longer than its year."},
{id:"f2",c:"Space",t:"Light from the Sun is old news",b:"Sunlight takes roughly 8 minutes and 20 seconds to reach Earth. If the Sun vanished, we would not know for about eight minutes."},
{id:"f3",c:"Space",t:"Neutron stars are absurdly dense",b:"A teaspoon of neutron-star material would weigh billions of tonnes. They are the collapsed cores of massive stars, only about 20 km wide."},
{id:"f4",c:"Space",t:"Saturn could float",b:"Saturn’s average density is lower than water's. Ignoring the impossible-bathtub problem, it would float."},
{id:"f5",c:"Science",t:"Octopuses have three hearts",b:"Two pump blood through the gills and one sends it to the rest of the body. Their blood is blue because it uses copper-based haemocyanin."},
{id:"f6",c:"Science",t:"Bananas are slightly radioactive",b:"They contain potassium-40, a naturally occurring radioactive isotope. The dose is tiny and completely harmless."},
{id:"f7",c:"Tech",t:"The first computer bug was a real moth",b:"In 1947 operators found a moth stuck in a relay of the Harvard Mark II and taped it into the logbook. The word “debugging” was already in use, but this made it famous."},
{id:"f8",c:"Tech",t:"Your phone outpowers Apollo",b:"The Apollo Guidance Computer ran at about 2 MHz with roughly 4 KB of RAM. A modern phone is millions of times more capable."},
{id:"f9",c:"Tech",t:"Ada Lovelace wrote the first published algorithm",b:"In the 1840s she described a method for Babbage's Analytical Engine to compute Bernoulli numbers, and imagined machines working with more than numbers."},
{id:"f10",c:"Science",t:"Tennis balls and fuzz physics",b:"The felt on a tennis ball increases air drag and changes how it flies and bounces, which is why a fresh ball plays so differently from a flat one."}];
const CS=[
{id:"c1",c:"CS",t:"Variables: labelled boxes",b:"A variable is a named place to keep a value, like score = 10. You can change what is in the box later. Naming things clearly is half of good programming."},
{id:"c2",c:"CS",t:"Loops: doing it again",b:"A loop repeats instructions. “For each task in my list, print it” is a loop. It saves you from writing the same line a hundred times."},
{id:"c3",c:"CS",t:"Binary: everything is on or off",b:"Computers store information as 0s and 1s. 5 is 101 in binary (4 + 0 + 1). Text, images and music are all just patterns of bits."},
{id:"c4",c:"CS",t:"Functions: reusable recipes",b:"A function packages steps under a name so you can reuse it. Give it inputs, it gives back an output."},
{id:"c5",c:"CS",t:"Big-O: how work grows",b:"Big-O describes how an algorithm slows down as data grows. Checking every item in a list is O(n); binary search on a sorted list is O(log n), far faster."},
{id:"c6",c:"CS",t:"Recursion: a function that calls itself",b:"To compute 5!, say 5 × 4!, and so on until you reach 1. Every recursive solution needs a base case that stops the chain."}];
const ALL=[...FACTS,...CS];
const QUIZ=[
{q:"Which planet has the shortest day in our solar system?",o:["Jupiter","Earth","Mars"],a:0,e:"Jupiter spins once in about 10 hours."},
{q:"What is 1010 in binary, in decimal?",o:["8","10","12"],a:1,e:"8 + 0 + 2 + 0 = 10."},
{q:"What does a loop do?",o:["Stores a value","Repeats instructions","Deletes a file"],a:1,e:"Loops repeat a block of code."},
{q:"How many hearts does an octopus have?",o:["1","3","8"],a:1,e:"Two branchial hearts and one systemic heart."},
{q:"A light-year measures...",o:["Time","Distance","Brightness"],a:1,e:"It is the distance light travels in one year, about 9.46 trillion km."},
{q:"What stops a recursive function from running forever?",o:["A base case","A comment","A bigger computer"],a:0,e:"The base case ends the chain of calls."}];
const CHAL=[
{t:"FizzBuzz warm-up",b:"Print the numbers 1 to 20. For multiples of 3 print “Fizz” instead, multiples of 5 “Buzz”, and both “FizzBuzz”.",h:"Check for 'both' (divisible by 15) first. The % operator gives the remainder."},
{t:"Reverse a word",b:"Write a function that takes a word and returns it backwards.",h:"Strings can be looped through. Build a new string from the last letter to the first."},
{t:"Count the vowels",b:"Write a function that counts how many vowels are in a sentence.",h:"Loop over each character and check whether it is in “aeiou”."},
{t:"Tennis score tracker",b:"Make variables for two players' points and a function that adds a point to one of them, then prints the score.",h:"Start with player1 = 0 and player2 = 0, then write add_point(player)."}];
const MOODS={
"Afrobeats":{d:"Warm, bouncy and good for a reset.",q:["Afrobeats hits","Burna Boy","Tems","Rema","Ayra Starr","Asake","Wizkid"]},
"Rap":{d:"Sharp bars, strong beats, big energy.",q:["rap focus playlist","Kendrick Lamar","J. Cole","Little Simz","Tyler, the Creator","Nipsey Hussle"]},
"Study focus":{d:"Low-distraction sound for deep work.",q:["lofi beats to study","instrumental focus","ambient study music","synthwave coding"]},
"Game day":{d:"For tennis and basketball energy.",q:["workout hype playlist","basketball warm-up playlist","pump up rap","Afrobeats workout"]},
"Wind down":{d:"Soft and slow for the end of a day.",q:["chill R&B","acoustic evening","soft Afrobeats","calm piano"]},
"Space mood":{d:"Music that feels like drifting past stars.",q:["space ambient","cosmic synth","Hans Zimmer Interstellar","dreamy electronic"]}};
const SNACKS=[["Plantain chips","Crunchy, sweet or salty. Great with a movie."],["Fruit and yoghurt","Cool and fresh, takes two minutes."],["Popcorn","Sweet, salty or spicy. Pure study-night energy."],["Chin chin","A classic crunchy bite."],["Peanuts and a drink","Simple and satisfying."],["Toast with something tasty","Peanut butter, jam or cheese."],["Suya-spiced anything","If you like a little heat."],["Small bowl of cereal","Snack-sized and comforting."]];
const BREAKS=["Stand up, stretch your arms overhead and roll your shoulders.","Look out of a window and find the farthest thing you can see for 20 seconds.","Drink a glass of water.","Walk to another room and back.","Put on one song and just listen to it.","Write down one thing you understood today.","Do ten slow breaths in and out.","Toss a ball or an imaginary tennis serve."];
const LIGHT=["You have earned this snack. Probably.","Even rockets refuel.","Brains run better with breaks. That is basically science.","Plot twist: the bug was a missing semicolon."];
const ENC=["Small steps still move you forward.","Curiosity is a real superpower.","You do not have to understand it all today.","Good questions matter as much as quick answers.","One focused session at a time."];
const BETWEEN=["Nice session. Stand up and stretch.","That was real focus. Take a breather.","Done. Your future self says thanks.","Good work. Water and a snack, maybe?"];
const NOTES=["I hope this little space makes learning feel lighter.","Asking questions is how every great computer scientist started.","Take breaks, enjoy the music and keep exploring.","Your curiosity is something to be proud of."];
