import { esc } from "./_seo.js";
import { base } from "./_cats.js";
/* Long, original "what does this category mean" text for every category page (/genre/<category>/). Not a route.
   m = what it is, p = how it plays, k = kinds [name, text], f = why people enjoy it.
   A category that is not listed here (for example one the leader adds later in the admin portal) simply shows the shorter generic text. */
export const CAT_ABOUT = {
  "Arcade": {
    m: "Arcade games take their name from the coin-operated machines that filled game halls and shopping centres from the late 1970s. Those machines had to teach you the rules in seconds and make you want to play again, so the games were short, fast and built around a score. Today the word describes any game with simple rules, quick rounds and a challenge that keeps getting harder.",
    p: "You usually control one thing, such as a ship, a ball or a character, with a few buttons or taps. The game throws patterns at you, you react, and your score goes up. There is often no real ending: the speed rises until you make a mistake, and then you start again. Because a round takes only a minute or two, it is easy to play between other things.",
    k: [["Score chasers", "games where the only goal is to beat your own best number."], ["Reflex games", "games that test how quickly you can tap, dodge or move."], ["Classic-style games", "fresh versions of old ideas such as brick breakers, snake and space shooters."]],
    f: "The pull of arcade games is progress you can see. Every attempt teaches you a little more about the pattern, so your second try is better than your first. That makes them good for a short break and good for players of any age."
  },
  "Board": {
    m: "Board games are played on a board or a fixed layout with pieces, tokens or cards, where players take turns and follow shared rules. Chess, Ludo, Carrom, checkers and Snakes and Ladders all belong to this family, and many of them have been played for hundreds or even thousands of years. In a browser the board is drawn on screen and the computer keeps track of the rules for you.",
    p: "On your turn you move a piece, place a token or choose a card, and then the next player does the same. Some board games are pure planning, where nothing is left to chance. Others add dice or cards, so luck and planning mix together. You can often play against the computer, and some games let two people share one screen.",
    k: [["Strategy boards", "chess, checkers and similar games where careful thinking wins."], ["Dice and race games", "Ludo and Snakes and Ladders, where luck and a good decision both matter."], ["Family classics", "simple games that a child and a grandparent can enjoy together."]],
    f: "Board games are slower and calmer than most video games. There is time to think, and a loss usually feels fair because you can see which move was the mistake. That makes them a good choice when you want a game that exercises your mind without rushing you."
  },
  "Casual": {
    m: "Casual games are made for people who just want to play for a little while, with no manual and no pressure. There is no single rule that defines them. What they share is that you can understand the game within a few seconds, you can stop at any time without losing much, and you do not need hours of practice to enjoy yourself.",
    p: "Controls are usually one finger or one mouse click. Levels are short, and the game forgives mistakes, so you can retry straight away. Many casual games reward patience and creativity more than speed, such as drawing, decorating, matching, collecting or running a small shop.",
    k: [["Relaxing games", "gentle games with soft colours, calm music and no timer."], ["Creative games", "games where you draw, build or decorate something of your own."], ["Quick-fun games", "games made for a minute or two, such as tapping or timing challenges."]],
    f: "Casual games are the easiest way to start playing. They suit a short break, a bus ride or a moment when you want to switch off. Because nobody is judging your score, you can simply enjoy the game."
  },
  "Educational": {
    m: "Educational games help you learn something while you play. The subject can be maths, spelling, geography, science, typing, logic or general knowledge. The important idea is that the learning is part of the fun: you practise a skill because the game asks you to, and you improve because you want to get further.",
    p: "A good educational game shows a question or a challenge, lets you try an answer and tells you straight away whether you were right. A wrong answer is not punished harshly. It is a chance to try again. Levels get harder step by step, so you always work on something just beyond what you already know.",
    k: [["Maths games", "practise counting, tables, fractions and mental calculation."], ["Word and language games", "build spelling, vocabulary and reading speed."], ["Knowledge games", "learn about maps, animals, space, history and the world around you."], ["Logic games", "train memory, patterns and step-by-step thinking."]],
    f: "Practice feels much lighter when it is a game. Students can revise without getting bored, and adults can keep their minds active. Parents and teachers often like these games because they give quick feedback and let a learner go at their own speed."
  },
  "Fighting": {
    m: "Fighting games are one-on-one battles where two characters face each other and try to empty the other's health bar. They became popular in arcades in the early 1990s and are still among the most competitive types of game. The skill is not about strength on the screen but about your timing, your choices and how well you read your opponent.",
    p: "You move left and right, jump, block, punch and kick, and use special moves that need a certain button combination. A round ends when one health bar reaches zero, and a match is usually the best of three. Playing against the computer teaches you the basics. Playing against a friend on the same screen teaches you the rest.",
    k: [["Classic one-on-one fighters", "two characters on a flat stage, with punches, kicks and special moves."], ["Brawlers", "fight your way through a crowd of enemies, level after level."], ["Physics fighters", "funny battles where the characters move in a loose, wobbly way."]],
    f: "A fighting game is like a short conversation between two players, with every move a reply to the last one. Winning feels earned, because it comes from learning your moves and spotting your rival's habits. Even a short match can be tense and exciting."
  },
  "Horror": {
    m: "Horror games are built to make you feel afraid, tense or uneasy, in the same way a scary film does. The fear comes from a dark setting, strange sounds, hidden dangers and the feeling that something is close by. Most horror games are not about blood. They are about suspense, the moment just before something happens.",
    p: "You usually explore a place such as a house, a forest or a school at night, looking for items, keys or a way out. Often you cannot fight back and must hide, run or use light and sound carefully. Limited vision, low supplies and sudden surprises keep you alert. Many horror games are best played in a quiet room with headphones.",
    k: [["Survival horror", "stay alive with limited light, ammo or health while something hunts you."], ["Escape horror", "find clues and open the way out before the danger reaches you."], ["Psychological horror", "a slow, strange story where you are never sure what is real."], ["Cute and funny horror", "spooky characters with a light mood, good for players who like gentle scares."]],
    f: "Fear in a safe place is a thrill many people enjoy, because you know the game cannot really hurt you. The relief when you reach safety feels great. Horror games are meant for older players, so younger children should play with a parent nearby or choose another category."
  },
  "Platformer": {
    m: "In a platformer you control a character who runs and jumps across platforms, gaps and obstacles. The name comes from the platforms themselves, which can be ledges, floating blocks, moving bridges or rooftops. Platformers are one of the oldest types of video game, and the idea is still so strong that new ones appear every year.",
    p: "The main action is the jump. How long you hold the button changes how high and far you go, so each jump is a small decision. Levels place traps, enemies and collectables along the way, and you reach a flag, door or exit to finish. If you fall, you try again from a checkpoint and do better, because now you know where the danger is.",
    k: [["Side-scrolling platformers", "run from left to right through levels full of enemies and coins."], ["Puzzle platformers", "jumping is mixed with switches, boxes and clever thinking."], ["Precision platformers", "very hard levels that reward perfect timing and many retries."]],
    f: "Platformers feel good because the controls are direct. You press, your character moves, and you can see right away why you succeeded or failed. Each level is a small challenge to master, and finally landing a jump you missed ten times is very satisfying."
  },
  "Puzzle": {
    m: "Puzzle games ask you to solve a problem using logic, observation or planning instead of speed. The problem may be matching colours, sliding tiles, connecting pipes, finding a pattern, sorting objects or escaping a room. There is usually one clear goal, and the fun is working out how to reach it.",
    p: "Most puzzle games start easy and teach you the rules with the first levels. Then they add one new idea at a time, so the challenge grows slowly. There is often no timer, so you can stop and think. If you get stuck, you can undo a move, restart, or leave and come back later, when the answer often looks obvious.",
    k: [["Match games", "swap or clear pieces of the same colour or shape."], ["Logic and sliding puzzles", "move blocks, tiles or lines until the picture is correct."], ["Physics puzzles", "use gravity, balance and movement to solve each level."], ["Word and number puzzles", "find the right letters or numbers to fill a grid."]],
    f: "Solving a puzzle gives a clear feeling of success, the moment when the answer finally clicks. Puzzle games keep the mind active, improve concentration and teach you to look at a problem from a new side. They also work well for relaxing, since you can play at your own speed."
  },
  "Racing": {
    m: "Racing games are about speed. You drive a car, bike, truck or other vehicle and try to be faster than the others, or faster than the clock. The idea is as old as video games, and it appeals to nearly everyone because everybody understands what winning a race means. Some racing games copy real driving, and others are wild and exaggerated.",
    p: "You steer, speed up and brake, and the best players learn where to slow down before a corner and where to go faster. Tracks have curves, jumps and obstacles, and rival cars try to block you. Many games let you collect coins to upgrade your vehicle or unlock a new one, so each race helps the next.",
    k: [["Circuit racing", "several laps on a track, with rivals to beat."], ["Time trials", "race alone and beat your best time."], ["Stunt and hill-climb games", "drive over rough ground and jumps while keeping the vehicle balanced."], ["Traffic racers", "weave between other vehicles at high speed."]],
    f: "Racing games give a strong sense of speed and control. A good lap, with a perfect corner and no mistakes, is very satisfying. They are also easy to understand, so a new player can join in at once and still get better with practice."
  },
  "Runner": {
    m: "Runner games, also called endless runners, put your character on a path that keeps moving forward by itself. You cannot stop the run. Your job is to react to what comes up: jump over a gap, slide under a bar, switch lanes or collect coins, for as long as you can. When you finally hit an obstacle, the run ends and the game shows how far you got.",
    p: "Controls are very simple, often just a tap, a swipe or an arrow key. The game builds the path as you go, so no two runs are exactly alike. The speed slowly rises, which makes obstacles come faster. Coins collected during a run can be spent on upgrades, new characters or a better start.",
    k: [["Lane runners", "switch between lanes to avoid obstacles and collect items."], ["Jump-and-slide runners", "side-view games where timing a jump matters most."], ["3D runners", "fast games where the camera follows behind your character."]],
    f: "Runner games are easy to start and hard to stop. Each run is short, and beating your last distance gives you a clear target. That mix makes them one of the most popular types of game on phones, and they fit well into a short break."
  },
  "Shooting": {
    m: "Shooting games are games where you aim and fire at targets, enemies or objects. The target might be a zombie, a flying ship, a bottle or a bullseye. What matters most is accuracy and reaction time, because you must hit the right thing at the right moment. Many shooting games are cartoon-style or set in space, and some are simple target practice.",
    p: "You move a crosshair or your character, aim, and fire. Enemies come in waves or from different directions, and you may need to reload, collect ammo or use cover. Later levels add tougher enemies and bosses. In many games you earn points or coins for each hit, which you can use to improve your weapon.",
    k: [["Target shooting", "hit targets as fast and as accurately as you can."], ["Space shooters", "fly a ship and fire at waves of enemies and obstacles."], ["Wave defence", "stay in one place and stop the enemies that keep coming."], ["Top-down shooters", "see the action from above and move in every direction."]],
    f: "Shooting games train quick eyes and steady hands. The rewards are immediate: you aim, you hit, you score. Waves and bosses keep the challenge fresh, so there is always another round to try."
  },
  "Sports": {
    m: "Sports games let you play a sport on your screen, such as football, cricket, basketball, tennis, badminton, golf or pool. They either copy the real sport or take a simpler, funnier version of it. Because most people already know the basic idea of the sport, you can start playing without a long explanation.",
    p: "You control a player, a bat or a ball and try to score more than the other side. Timing is the most important skill: when to kick, swing, throw or jump. Many sports games are short matches against the computer or a friend, and some are tournaments where each win takes you to the next round.",
    k: [["Team sports", "football, basketball and similar games played as a quick match."], ["Bat-and-ball games", "cricket, baseball and other games built around timing your hit."], ["Racket and table games", "tennis, table tennis, pool and badminton."], ["Skill challenges", "penalty shootouts, basket throws and trick shots."]],
    f: "Sports games capture the excitement of a match without needing a field, a team or good weather. A last-minute goal or a perfect shot feels great. They also appeal to fans, who enjoy playing a version of their favourite sport at any time."
  },
  "Stickman": {
    m: "Stickman games use characters drawn as simple figures made of lines and a circle for the head. The simple style is a choice, not a limit: with so little detail, the animation can be fast, smooth and funny. Stickman games can be of any type, such as fighting, running, shooting, climbing or puzzle, and the drawing style is what ties them together.",
    p: "Because the figure is so light, movement feels quick and bouncy. Many stickman games use physics, so your character swings, falls or flies in a loose and surprising way. Levels are often short and full of action, with traps, weapons or tricks to learn.",
    k: [["Stickman fighters", "duels and brawls with fast, smooth moves."], ["Stickman adventures", "jump, climb and escape through levels full of traps."], ["Stickman physics games", "swing, launch and tumble in funny ways."]],
    f: "These games are quick to understand and often make you laugh. The clear drawing style means you always see exactly what is happening on screen, which is helpful in fast action. They are a good fit for players who like fun more than complicated rules."
  },
  "Tower Defense": {
    m: "Tower defense is a strategy game in which you protect a base by building defences along the path the enemies walk. The enemies come in waves, and each wave is bigger or tougher than the last. You cannot move the enemies or stop them yourself. You win by choosing which towers to build, where to put them and when to upgrade them.",
    p: "Before each wave you spend coins to place or improve towers. Different towers have different strengths: some shoot fast, some hit hard, some slow enemies down and some hit many at once. During the wave you watch your plan at work, and between waves you fix what went wrong. If too many enemies reach the end, you lose the level.",
    k: [["Classic path defence", "enemies follow a fixed road and you build next to it."], ["Maze defence", "you build walls and towers to change the route the enemies take."], ["Hero defence", "a hero you control helps your towers during the fight."]],
    f: "Tower defense rewards planning. A well-built defence that holds back a huge wave is very satisfying, and every loss teaches you something for the next try. The pace is calm enough to think, yet each wave brings tension."
  },
  "Adventure": {
    m: "Adventure games send you on a journey through a world that you explore at your own pace. You meet characters, find objects, solve small puzzles and slowly uncover a story or a mystery. Unlike a game about score or speed, an adventure game is about curiosity: what is behind that door, who is that stranger, where does the path lead?",
    p: "You walk through different places, talk to characters and pick up things you find. Items are often useful later, so you think about where to use each one. Many adventures mix in jumping, fighting or puzzles, but the main drive is moving forward through the story. Progress feels like reading a book in which you make things happen.",
    k: [["Exploration adventures", "wander through a world and discover its secrets."], ["Puzzle adventures", "solve riddles and use items to open the way."], ["Story adventures", "follow characters and choices that shape what happens next."], ["Action adventures", "mix exploring with jumping, fighting and escaping."]],
    f: "Adventure games suit players who like stories and discovery. There is usually no rush, and finishing a chapter or reaching a new place feels like a reward. They are a good choice when you want a game that feels like a small journey."
  },
  /* older categories that may still have games */
  "Action": {
    m: "Action games are built around fast reactions and constant movement. Instead of waiting and planning, you run, jump, dodge, aim and fight in real time, and the game keeps adding new threats. The word is a wide umbrella: platform fighters, shooters, brawlers and survival games can all be action games.",
    p: "You need quick eyes and quick fingers. Enemies attack from several sides, platforms move, and you must decide in a split second whether to attack, dodge or run. Health bars, power-ups and bosses give each level a rhythm of danger and relief.",
    k: [["Fighting and brawling", "close-range battles against one or many enemies."], ["Shooting action", "aim and fire while staying on the move."], ["Survival action", "stay alive against waves of danger."]],
    f: "Action games give an energetic experience where something is always happening. Beating a hard boss or finishing a tough level gives a rush that slower games rarely match. They are a good choice when you want excitement right away."
  },
  "Card": {
    m: "Card games use a deck of cards, either the ordinary 52-card deck or a special set, and the aim changes with each game: collect pairs, get rid of your cards, make the best hand or win the most rounds. Solitaire, Rummy, Go Fish, Uno-style games and memory matching are all card games. In the browser the computer deals the cards and checks the rules.",
    p: "Each round you get a hand of cards and choose which to keep, play or throw away. What you can do depends on what you hold, which is a matter of luck, but how you use it is a matter of skill. Good players remember what has been played and guess what the others may hold.",
    k: [["Solitaire games", "play alone and arrange the whole deck in order."], ["Matching and shedding games", "get rid of your cards before everyone else."], ["Memory card games", "flip cards and remember where the matching pairs are."]],
    f: "Card games mix chance with thinking, so every deal feels different. They are easy to learn, quick to play and have a long tradition, which makes them popular with all ages."
  },
  "Idle": {
    m: "Idle games, also called clicker or incremental games, are games where your progress keeps growing even when you are not doing much. You start with a small action, such as tapping a button or running a tiny shop. You spend what you earn on upgrades that earn more, and soon the numbers are growing by themselves.",
    p: "At first you tap or click to earn. Then you buy helpers, machines or upgrades that work automatically, and your income rises faster and faster. After some time you can reset the game for a permanent bonus and start again, quicker than before. The skill is deciding what to buy first.",
    k: [["Clicker games", "each tap earns a little, and upgrades make each tap worth more."], ["Tycoon idle games", "grow a small business, farm or factory into a big one."], ["Merge and upgrade games", "combine items to get better ones."]],
    f: "Idle games give a steady feeling of progress without pressure. You can play for a minute, leave, and come back to find your progress waiting. They suit players who like planning growth and watching numbers climb."
  },
  "Kids": {
    m: "Kids games are made for young players, with bright pictures, simple controls and friendly characters. They avoid frightening or violent content and keep the rules easy to follow. Many of them help children practise something useful, such as colours, shapes, counting, letters, drawing or matching, without feeling like a lesson.",
    p: "These games are slow enough for small hands and eyes. Instructions are short or shown with pictures, mistakes do not lead to a harsh game over, and rewards such as stars and cheerful sounds encourage the child to continue.",
    k: [["Colouring and drawing", "create pictures with colours and shapes."], ["Matching and memory", "find pairs and notice small details."], ["Learning through play", "early counting, letters and shapes."]],
    f: "A good kids game lets a child feel clever and in control. We still suggest that a parent or guardian stays close, chooses the games and keeps screen time balanced with other activities."
  },
  "Multiplayer": {
    m: "Multiplayer games are games you play with or against other people instead of only against the computer. Players can share one screen and take turns, or play at the same time. The other people make the game unpredictable, because a person does not follow a pattern the way a computer does.",
    p: "In a game for two on one device, each player uses their own keys or side of the screen. In others, you compete for a score, race to a goal or work together. Matches are usually short, so a friendly rematch is always one click away.",
    k: [["Same-screen games", "two players share a keyboard or a device."], ["Competitive games", "race, fight or score against another player."], ["Team and co-op games", "work together to reach a shared goal."]],
    f: "Playing with others adds laughter, rivalry and bragging rights. Winning against a friend feels different from beating a computer, and even losing is part of the fun when you can try again together."
  },
  "Music": {
    m: "Music games are games where rhythm and sound are the centre of play. You press keys, tap or move in time with a beat, and the music reacts to what you do. You do not need to be a musician. Having a sense of timing is enough, and the game helps you build it.",
    p: "Notes, arrows or shapes move toward a line, and you must hit them exactly when they reach it. The better your timing, the higher your score and combo. Harder songs have faster patterns. Other music games let you make your own tunes by tapping pads or playing a simple keyboard.",
    k: [["Rhythm games", "hit notes in time with a song."], ["Music-making games", "create beats and melodies with pads or keys."], ["Piano and tapping games", "tap tiles in time as they move down the screen."]],
    f: "Playing along with music makes the game feel alive. Your fingers learn the rhythm, and a long combo gives a lovely flow. Headphones are a good idea, since the sound is part of the game."
  },
  "Role Playing": {
    m: "Role playing games, or RPGs, let you take on the role of a character and guide them through a world. Your character has a name, abilities and stats, such as health, strength or magic, and becomes stronger as the story goes on. The game is as much about the choices you make for your character as about fast reactions.",
    p: "You complete quests, fight enemies, collect items and earn experience points. With enough experience your character levels up and you choose new skills or better equipment. Many RPGs are turn-based, so you take time to choose each action, while others happen in real time.",
    k: [["Turn-based RPGs", "choose an action for each turn in a fight."], ["Action RPGs", "real-time combat with upgrades and loot."], ["Fantasy quest games", "adventures with heroes, monsters and treasure."]],
    f: "The big attraction is growth. Your character begins weak and slowly becomes powerful, and you can see your own choices in the result. RPGs suit players who like story, planning and a long-term goal."
  },
  "Sandbox": {
    m: "Sandbox games give you a space and a set of tools and let you decide what to do. There may be no fixed goal at all. You can build, dig, create, destroy or experiment, just as a child does in a sandbox with sand and a bucket.",
    p: "You pick materials, objects or elements and place them in the world. The game follows rules, such as gravity, water or fire, so your creations react. Some sandbox games have small challenges, but you are free to ignore them and do your own thing.",
    k: [["Building games", "construct houses, towns or machines."], ["Element and physics sandboxes", "mix sand, water and other materials to see what happens."], ["Creative worlds", "design your own scene, level or story."]],
    f: "Sandbox games reward imagination. There is no wrong way to play, so they are relaxing and are enjoyed by both children and adults. You often discover things the makers never planned."
  },
  "Simulation": {
    m: "Simulation games copy a part of real life, or an imagined version of it, so that you can try it safely. You might drive a truck, run a restaurant, look after a farm, manage a city or fly a plane. The goal is not to win a fight but to run something well.",
    p: "You make a series of decisions and the game shows the results, such as customers, money, traffic or crops. The rules follow real logic, so careful planning is rewarded. Many simulations run slowly enough to think and let you grow your project step by step.",
    k: [["Vehicle simulations", "drive, park or fly with realistic controls."], ["Management games", "run a shop, cafe, farm or city."], ["Life and pet simulations", "look after a character, a pet or a home."]],
    f: "Simulation games let you try jobs and situations you could not try in real life, and they show how the parts of a system fit together. They suit patient players who enjoy seeing their decisions slowly pay off."
  },
  "Space": {
    m: "Space games take place among stars, planets and spaceships. Whether the game is about fighting, exploring, landing or surviving, the setting is outer space, with its silence, distance and strange worlds. Space has been a favourite subject for games since the earliest days of video games.",
    p: "You might pilot a ship through an asteroid field, defend a planet, collect resources or travel between planets. Controls often include steering and thrusting, and in some games gravity and fuel matter. Space shooters are quick and loud, while exploration games are slow and quiet.",
    k: [["Space shooters", "fly a ship and fight enemy fleets."], ["Exploration games", "travel between planets and discover new places."], ["Rocket and landing games", "build, launch and land rockets."]],
    f: "Space is exciting because it is so big and unknown. Games set there let you feel like an astronaut or a pilot of the future, and the dark backdrop makes lights and colours stand out beautifully."
  },
  "Strategy": {
    m: "Strategy games reward planning over reflexes. You manage units, resources or territory and try to outsmart an opponent or solve a larger challenge. Every choice has a cost, so the key question is what to do first and what to leave for later.",
    p: "You gather resources, build, move your forces and react to what the opponent does. Some strategy games run in real time and some wait for your turn. A good player thinks several steps ahead and keeps a plan, but changes it when something unexpected happens.",
    k: [["Turn-based strategy", "plan each move without time pressure."], ["Real-time strategy", "manage units and resources while the clock runs."], ["Defence and resource strategy", "protect what you have and grow it carefully."]],
    f: "A well-planned win feels earned, because it came from your thinking. Strategy games train patience, planning and decision making, and they stay interesting for a long time as you try new approaches."
  },
  "Survival": {
    m: "Survival games ask one question: how long can you last? You are placed in a harsh situation, such as a forest, an island, a zombie town or a dark building, with limited supplies. You must find food, water, tools and shelter, and avoid whatever tries to harm you.",
    p: "Resources are small and danger keeps growing. You collect and craft items, decide what to carry and decide when to rest or move. Some survival games are about staying alive for as many days as possible, while others are about escaping or reaching a safe place.",
    k: [["Wilderness survival", "gather and craft to stay alive in nature."], ["Wave survival", "last as long as you can against waves of enemies."], ["Escape survival", "find a way out of a dangerous place."]],
    f: "Survival games create tension because every choice matters. Overcoming a tough situation with few resources gives a strong feeling of achievement, and every attempt teaches you how to last a little longer."
  },
  "Trivia": {
    m: "Trivia games test what you know. They ask questions about subjects such as general knowledge, geography, films, sports, science or history, and you choose or type your answer. The aim is to get as many right as you can, often against a timer or another player.",
    p: "A question appears with a few answers to choose from, or an empty space to fill. A correct answer earns points, and quick answers can earn more. Some games have lifelines, such as removing wrong options, and others grow harder with each round.",
    k: [["Quiz games", "multiple choice questions on many subjects."], ["Guessing games", "name a place, a flag or a person from a clue."], ["Challenge quizzes", "answer against the clock or against a friend."]],
    f: "Trivia is fun because you learn new facts every round. It is easy to play with friends and family, and good for showing off what you know."
  },
  "Word": {
    m: "Word games use letters and words as the game pieces. You might find hidden words in a grid, guess a secret word, unscramble letters or build words from a set of tiles. They exercise your vocabulary and spelling, so they are popular with people who enjoy language.",
    p: "Most word games give you a set of letters and a goal, such as finding as many words as you can or reaching a target word in a few guesses. Longer or rarer words often score higher. Hints help when you are stuck, and the puzzles are usually short.",
    k: [["Word search", "find words hidden in a grid of letters."], ["Word guessing", "work out a secret word using clues."], ["Letter building", "make words from a set of letters or tiles."]],
    f: "Word games keep the mind sharp and can teach you new words along the way. They are calm, quick to play, and a good way to practise spelling while having fun."
  },
  "Other": {
    m: "Some games do not fit neatly into one box, and that is why this category exists. They may mix several types, invent something completely new or be an experiment from a developer who wanted to try an unusual idea. These are often the games that surprise you most.",
    p: "Because there is no standard model, each game can work differently. Read the short description and the how-to-play note on the game page first. Controls and goals can change from game to game, so give each one a minute to learn.",
    k: [["Mixed-style games", "combine ideas from two or more types of game."], ["Experiments", "small creative ideas that try something new."], ["Toys and tools", "playful things to try that are not exactly games."]],
    f: "If you like discovering something different, this is a good place to look. A short try costs nothing, and you may find a favourite you would not have found in a normal category."
  }
};

/* the detailed sections shown on a category page, or "" when there is no long text for that category */
export function aboutHTML(name) {
  const a = CAT_ABOUT[name]; if (!a) return "";
  const cl = base(name).toLowerCase();
  return "<h3>What are " + esc(cl) + " games?</h3><p>" + esc(a.m) + "</p>" +
    "<h3>How " + esc(cl) + " games work</h3><p>" + esc(a.p) + "</p>" +
    "<h3>Kinds of " + esc(cl) + " games</h3><ul>" + a.k.map(x => "<li><b>" + esc(x[0]) + ":</b> " + esc(x[1]) + "</li>").join("") + "</ul>" +
    "<h3>Why people enjoy " + esc(cl) + " games</h3><p>" + esc(a.f) + "</p>";
}
