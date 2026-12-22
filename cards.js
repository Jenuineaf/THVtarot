// The words for all 22 major arcana cards. Edit any text here, save, and refresh the page.
// "book" is the wording in A. E. Waite's Key to the Tarot (public domain, Project Gutenberg eBook 43548).
// "meaning" is the same idea in plain words. "impact" is your bestie's take for each topic.
const CARDS = [
{
  name: "The Fool",
  upright: {
    keywords: "New starts, leaps of faith, zero plan",
    book: "Folly, mania, extravagance, intoxication, delirium, frenzy, bewrayment.",
    meaning: "The Fool is the very first card: someone happily stepping off a cliff with one tiny bag. It's about beginning before you feel ready, and trusting you'll learn on the way.",
    impact: {
      day: "Today's going off script, and honestly? Good. Say yes to the random thing. Just take a charger, because I know you.",
      love: "Someone's about to catch you off guard. Let it be a bit awkward and exciting. You don't need to plan the wedding by dinner.",
      work: "You're going to be the beginner in the room today. Ask the \"dumb\" question. Half of them are dying for someone else to ask it.",
      money: "You have big \"it's fine, I'll figure it out\" energy at checkout. Adorable. Look at your balance first, then go be free.",
      friends: "A new person could turn into your person. Talk to them. Worst case, you get a funny story to tell me."
    }
  },
  reversed: {
    keywords: "Carelessness, bad timing, holding back",
    book: "Negligence, absence, distribution, carelessness, apathy, nullity, vanity.",
    meaning: "Flipped over, the leap is either reckless or never happens. Check what you're rushing into, or what you're too scared to begin.",
    impact: {
      day: "Look before you leap today. Actually look. Keys, wallet, phone, then vibes.",
      love: "Don't text them on pure impulse. Draft it, eat something, then see if you still mean it.",
      work: "You're about to hit send without the attachment. I can feel it. Double-check everything.",
      money: "This isn't the day for \"it'll sort itself out.\" It won't. Open the app and look.",
      friends: "Someone's inviting you into a silly idea. Ask one follow-up question before you say yes."
    }
  },
  year: "This is a beginner year. New place, new people, new version of you, no manual. You'll look a bit silly sometimes, and that's the entrance fee. Pay it.",
  todo: "Start one thing you've been putting off until you're \"ready.\" Ten minutes counts."
},
{
  name: "The Magician",
  upright: {
    keywords: "Skill, focus, making it happen",
    book: "Skill, diplomacy, address, subtlety; sickness, pain, loss, disaster, snares of enemies; self-confidence, will; the Querent, if male.",
    meaning: "The Magician has every tool laid out on the table already. This card says you have what you need, and the magic part is actually using it.",
    impact: {
      day: "You're weirdly powerful today. Emails answered, hair behaving, comebacks on time. Aim it at one thing or you'll waste it reorganizing your apps.",
      love: "Your charm is on max today and you know it. Use it honestly. If you like them, make a move that has actual words in it.",
      work: "You've got the skills, so stop watching tutorials about the thing and do the thing. I'm serious. Close the tab.",
      money: "You could turn a skill you already have into some cash. That thing people always ask you for help with? Yeah. That.",
      friends: "You're the glue today. One text from you and the whole group is suddenly free on Friday. Real magic."
    }
  },
  reversed: {
    keywords: "Scattered energy, tricks, unused talent",
    book: "Physician, Magus, mental disease, disgrace, disquiet.",
    meaning: "Reversed, the tools are there but the focus isn't. It can also mean someone's being slippery, so watch for smooth talk.",
    impact: {
      day: "You've got nine tabs open, and that's just in your head. Close eight. Do one.",
      love: "If their words are gorgeous and their actions are missing, that's a magic show. Enjoy it, don't marry it.",
      work: "You're better than you're acting right now. Stop hiding the good idea in your notes app.",
      money: "If someone promises easy money today, that's the trick and you're the volunteer. Stay seated.",
      friends: "Somebody's stirring the pot with a very innocent face. Notice it, and don't pass the spoon."
    }
  },
  year: "You make things happen this year. The skills are already there, so the only question is where you point them. Pick one or two big things. Not eleven. I'll be counting.",
  todo: "Pick your one most important thing and finish it before lunch."
},
{
  name: "The High Priestess",
  upright: {
    keywords: "Intuition, secrets, quiet knowing",
    book: "Secrets, mystery, the future as yet unrevealed; the woman who interests the Querent, if male; the Querent herself, if female; silence, tenacity; mystery, wisdom, science.",
    meaning: "The High Priestess sits between two pillars guarding what isn't being said out loud. She means trust your gut, and listen more than you talk.",
    impact: {
      day: "Something's going to feel slightly off today, and you'll be right. Don't announce it. Sip your drink and observe.",
      love: "You already know how you feel about them. You're polling five friends hoping one of us says something different.",
      work: "Say less in that meeting or class. You'll catch the thing everyone else talked over.",
      money: "If a deal needs you to decide right this second, your gut's yelling for a reason. Sleep on it.",
      friends: "A friend's \"I'm fine\" is not fine. Don't interrogate them. Just sit near them with snacks."
    }
  },
  reversed: {
    keywords: "Ignored gut feelings, surface-level answers",
    book: "Passion, moral or physical ardor, conceit, surface knowledge.",
    meaning: "Reversed, you're drowning out your own instincts or settling for the shallow version of the story. Get quiet and look again.",
    impact: {
      day: "You ignored your gut last time, and then we had a whole phone call about it. Listen to it today.",
      love: "There's more going on than what's being said. Ask the real question, not the cute one.",
      work: "Don't pretend you read it. Go read it. It's four pages, you'll live.",
      money: "You only half understand that payment plan. Half is not enough. Ask or skip.",
      friends: "A secret's getting heavy. Don't leak it, and don't collect any new ones today."
    }
  },
  year: "A quieter year, and a deep one. You'll learn more by watching than by announcing. Trust that little voice, and keep some plans to yourself until they're cooked.",
  todo: "Take five quiet minutes with no phone, then write down the first honest thought."
},
{
  name: "The Empress",
  upright: {
    keywords: "Care, comfort, growth, beauty",
    book: "Fruitfulness, action, initiative, length of days; the unknown, clandestine; also difficulty, doubt, ignorance.",
    meaning: "The Empress is abundance in human form: good food, soft blankets, things growing. She's about nurturing, and that includes nurturing yourself.",
    impact: {
      day: "Today you deserve a slow morning and a real meal. Iced coffee is not a meal. We've talked about this.",
      love: "Love is soft today. Let someone take care of you without saying \"no no I'm good\" four times.",
      work: "Your ideas need water and sunlight, same as you. Give the project patience. Yelling at it won't make it grow.",
      money: "Treat yourself to one nice thing you'll use every day. One. I can see the other tabs.",
      friends: "You're the mom of the group again. Cute, but make somebody bring YOU a snack today."
    }
  },
  reversed: {
    keywords: "Running on empty, untangling, indecision",
    book: "Light, truth, the unravelling of involved matters, public rejoicings; according to another reading, vacillation.",
    meaning: "Waite's reversal is surprisingly sunny: tangled things come loose. Many modern readers add a warning about caring for everyone except yourself.",
    impact: {
      day: "You've watered everybody's plants but yours. Today you're the plant. Drink something.",
      love: "Stop parenting them. You're a partner, not a reminder app.",
      work: "A messy problem finally starts to untangle today. Pull one thread at a time, no yanking.",
      money: "You've been spending on everyone else. Sweet. Also, your own shoes have a hole.",
      friends: "You can't fix every friend by Friday. Listen, hug, go home, sleep."
    }
  },
  year: "A growing year. Things you've been feeding, like people, projects and your own self, start to bloom. Your job is to stay fed and rested. I'm checking.",
  todo: "Eat something good, sitting down, off an actual plate."
},
{
  name: "The Emperor",
  upright: {
    keywords: "Structure, boundaries, being in charge",
    book: "Stability, power, protection, realization; a great person; aid, reason, conviction; also authority and will.",
    meaning: "The Emperor sits on a solid throne because he built it. This card is about order, rules that protect you, and taking responsibility.",
    impact: {
      day: "Today needs a plan. Three things on a list, in order. Yes, \"shower\" can be one of them, I'm not a monster.",
      love: "Say what you want clearly. \"Whatever you want\" is not a boundary, it's a trap, and we both know it.",
      work: "Boss energy today. Set the deadline, lead the group project, tell Kyle to do his slides. There's always a Kyle.",
      money: "Budget time. I know, boo. But one look at where it all goes and you'll feel ten feet tall.",
      friends: "You're allowed to say no to the plan. A real friend will survive you staying home."
    }
  },
  reversed: {
    keywords: "Control issues, immaturity, softening up",
    book: "Benevolence, compassion, credit; also confusion to enemies, obstruction, immaturity.",
    meaning: "Reversed, control slips or gets too tight. The better side of it is kindness: leading without having to win everything.",
    impact: {
      day: "The day won't obey you. Loosen up, move two things to tomorrow, unclench your jaw.",
      love: "Someone's being stubborn. If it isn't them, well. I say this with love.",
      work: "A bossy person's going to boss. Nod, do good work, don't take it home with you.",
      money: "Your budget's either way too strict or completely imaginary. Find one you'd actually follow.",
      friends: "Stop refereeing the group. Let them pick the bad restaurant and learn."
    }
  },
  year: "The year you build. Routines, boundaries, a real plan with real dates. It sounds boring, and then it's December and you've got a whole foundation. Very hot of you.",
  todo: "Set one boundary today and don't write a paragraph apologizing for it."
},
{
  name: "The Hierophant",
  upright: {
    keywords: "Tradition, teachers, learning the rules",
    book: "Marriage, alliance, captivity, servitude; by another account, mercy and goodness; inspiration; the man to whom the Querent has recourse.",
    meaning: "The Hierophant holds the keys to knowledge that's been handed down. He points to mentors, rituals, and learning from people who've done it before.",
    impact: {
      day: "Stick to your routine today. It's boring and it works. Also, call whoever raised you. They're wondering.",
      love: "Go a bit old school. Actual date, actual time, actual plan. \"We should hang sometime\" is a disease.",
      work: "Ask someone who's done it before. Ten minutes with them saves you three days of pretending you've got this.",
      money: "The boring advice is the good advice today: spend less than you make, save a little. Grandma was right.",
      friends: "Bring back a group tradition. Bad movie night, Sunday noodles, whatever. You all miss it and nobody's saying it."
    }
  },
  reversed: {
    keywords: "Breaking the mold, being too nice",
    book: "Society, good understanding, concord, over-kindness, weakness.",
    meaning: "Reversed, the usual rules may not fit you. It also warns about over-kindness, when you go along just to keep the peace.",
    impact: {
      day: "You don't have to do it the way it's always been done. Try your way and see who faints.",
      love: "Forget the timeline your relatives have for you. Your love life isn't a train.",
      work: "The rule makes no sense? Ask why, politely. Somebody has to.",
      money: "You keep saying yes because you're nice. Nice is getting expensive.",
      friends: "You agree with everyone so nobody's upset. Have one actual opinion today. Small one. Pizza topping."
    }
  },
  year: "A learning year. A teacher, a course, a mentor or a tradition could really shape you. Commit to something, show up even when it's dull, and let someone wiser help.",
  todo: "Ask one person you respect for advice, and actually listen to the answer."
},
{
  name: "The Lovers",
  upright: {
    keywords: "Connection, choices, honesty",
    book: "Attraction, love, beauty, trials overcome.",
    meaning: "The Lovers is about real connection, and also about choosing. It asks whether what you're picking matches what you actually value.",
    impact: {
      day: "You've got a choice to make today, and you're already leaning one way. Go with the one you'd be proud to tell me about.",
      love: "Oh, it's THE love card. Look at you. Be honest, be a little brave, and please don't wait three hours to reply on purpose.",
      work: "Pick work you'd actually care about on a rainy Tuesday. The fancy title won't keep you warm.",
      money: "Your spending should look like your values today. So ask yourself if your values are really \"another water bottle.\"",
      friends: "One of your friendships is levelling up. Tell them they matter. Be corny, I'll allow it."
    }
  },
  reversed: {
    keywords: "Mismatch, mixed feelings, shaky choices",
    book: "Failure, foolish designs. Another account speaks of marriage frustrated and contrarieties of all kinds.",
    meaning: "Reversed, something's out of tune: two people wanting different things, or a choice that doesn't match your values.",
    impact: {
      day: "You're torn today. Don't choose just to end the discomfort. Give it one night.",
      love: "You two are having different conversations at the same time. Pause and ask what they actually meant.",
      work: "A partnership feels off. Sort out who's doing what before you both get quietly furious.",
      money: "You're about to buy something so you'll feel better. It has a 20-minute return on joy.",
      friends: "You and a friend are out of sync. Nobody's evil. Go get food and talk."
    }
  },
  year: "A year of heart-sized choices. Love, sure, but also what you stand for. When you're stuck, pick the option that feels like you, even if it's harder to explain at dinner.",
  todo: "Tell one person something you appreciate about them, in full sentences."
},
{
  name: "The Chariot",
  upright: {
    keywords: "Drive, willpower, moving forward",
    book: "Succor, providence; also war, triumph, presumption, vengeance, trouble.",
    meaning: "The Chariot charges ahead because the driver holds two opposite forces in line. It means victory through focus and self-control.",
    impact: {
      day: "You're unstoppable today, main character music and all. Just don't get into it with slow walkers. They didn't do anything to you.",
      love: "If you want them, drive toward them. If you don't, stop circling the block. Gas is expensive.",
      work: "Big win energy. Put your phone in another room for an hour and watch yourself become a problem.",
      money: "You can hit that savings goal. Every time you want to detour into the app with the cart, keep your hands on the wheel.",
      friends: "You're picking the plan today because nobody else will. Choose the place, send the time, done."
    }
  },
  reversed: {
    keywords: "Lost direction, conflict, pushing too hard",
    book: "Riot, quarrel, dispute, litigation, defeat.",
    meaning: "Reversed, the two forces are pulling apart. You may be pushing hard in no clear direction, or picking fights that slow you down.",
    impact: {
      day: "You're speeding with no destination. Pull over, drink water, choose where you're going.",
      love: "Don't try to win the argument. You'd get the trophy and an awful evening.",
      work: "Pushing harder isn't working. Change the plan, not just the volume.",
      money: "Goal got derailed? Fine. Get back on today, not \"next month.\"",
      friends: "A tiny dispute's trying to become a season finale. Let it be a filler episode."
    }
  },
  year: "A moving year. Fast, driven, possibly with luggage. You can win big if you steer, so decide where you're headed early on. And take breaks, please. Even race cars stop.",
  todo: "Do one focused hour with your phone in another room."
},
{
  name: "Strength",
  upright: {
    keywords: "Patience, courage, gentle power",
    book: "Power, energy, action, courage, magnanimity; also complete success and honors.",
    meaning: "In the classic picture, someone calmly closes a lion's mouth with bare hands. Strength is the quiet kind: patience, courage, keeping your cool.",
    impact: {
      day: "Somebody will test you before noon. You could destroy them. You won't, because you're grown. I'm so proud and a little disappointed.",
      love: "Go gently today. The soft conversation takes more guts than the loud one, and you've got the guts.",
      work: "It's hard right now, and you're handling it better than you think. Keep going, one annoying piece at a time.",
      money: "Real strength is seeing \"last chance, 40% off\" and putting the phone face down. Biceps of steel.",
      friends: "A friend's being a lot lately. Be patient, they're scared about something. You can still tell them to chill."
    }
  },
  reversed: {
    keywords: "Self-doubt, short temper, raw nerves",
    book: "Despotism, abuse of power, weakness, discord, sometimes even disgrace.",
    meaning: "Reversed, your confidence or your patience is thin. Self-doubt gets loud, or temper takes over. Be kind to yourself first.",
    impact: {
      day: "You're low on patience, so don't answer anything spicy before you've eaten.",
      love: "You're not \"too much.\" You're tired. Tell them that instead of going quiet.",
      work: "Self-doubt's being very loud for something with zero qualifications. Do the work anyway.",
      money: "You slipped on spending? Okay. One slip isn't a lifestyle. Carry on.",
      friends: "You're about to snap at someone who doesn't deserve it. Breathe, then blame me."
    }
  },
  year: "You find out how strong you are this year, mostly in quiet ways. Staying calm, trying again, not sending that message. By the end you'll surprise yourself. I won't be surprised.",
  todo: "When something annoys you, take three breaths before you answer it."
},
{
  name: "The Hermit",
  upright: {
    keywords: "Alone time, reflection, inner answers",
    book: "Prudence, circumspection; also and especially treason, dissimulation, roguery, corruption.",
    meaning: "The Hermit walks alone with a lantern, lighting only the next step. This card is about stepping back so you can hear yourself think.",
    impact: {
      day: "Your social battery is at 4%. Cancel something. Go home, get cozy, become a mystery.",
      love: "Take a little space to work out what YOU want. Checking if they've seen your story doesn't count as reflection.",
      work: "Work solo today if you can. Headphones on, world off. You'll do three hours of work in one.",
      money: "Quiet night in, zero spent, soul repaired. Your bank account just blew you a kiss.",
      friends: "You can love your friends and also not want to see a single one of them today. We'll be here tomorrow."
    }
  },
  reversed: {
    keywords: "Isolation, hiding, too much caution",
    book: "Concealment, disguise, policy, fear, unreasoned caution.",
    meaning: "Reversed, alone time has turned into hiding. Fear may be dressed up as being careful, so let someone in.",
    impact: {
      day: "You've been in your cave a bit long. Come outside. There are snacks and people who like you.",
      love: "You're hiding behind \"I'm just busy.\" You're not that busy. I've seen your screen time.",
      work: "Stuck on your own? Ask for help. It's one message, not a surrender.",
      money: "You're avoiding looking at the number. It's less scary than the version in your head.",
      friends: "Text a friend back. The one from last Tuesday. They think you've moved to a mountain."
    }
  },
  year: "A look-inward year. Fewer parties, better answers. You'll figure out what you really want once everyone else's voice gets quieter. Just don't vanish on me completely.",
  todo: "Take a walk alone, with no podcast. I know. Try it."
},
{
  name: "Wheel of Fortune",
  upright: {
    keywords: "Luck, change, turning points",
    book: "Destiny, fortune, success, elevation, luck, felicity.",
    meaning: "The Wheel keeps spinning, so nobody stays at the top or the bottom forever. It signals a shift, and usually one you didn't schedule.",
    impact: {
      day: "Your luck's turning today. Something tiny goes right, then something else does. Act normal so you don't scare it.",
      love: "Timing is doing its thing. You may bump into someone, or a name you forgot may light up your phone. Fix your hair.",
      work: "Plans change today, and the new version might suit you better. Give it an hour before you complain to me.",
      money: "Money goes out, money comes in. If it's a good week, save a bit for the weird week.",
      friends: "A friend from an old chapter could pop up. Say hi. People change, and thankfully so did your haircut."
    }
  },
  reversed: {
    keywords: "Resisting change, delays, too much at once",
    book: "Increase, abundance, superfluity.",
    meaning: "Waite's reversal is still generous: increase, even excess. Many modern readers see it as a rough patch, or fighting a change that's coming anyway.",
    impact: {
      day: "Bit of an unlucky start, maybe. Missed bus, wet sock. It turns around, so don't write the day off by 10 a.m.",
      love: "You keep hoping it goes back to how it was. It's moving. See what it could be now.",
      work: "Everything lands at once today. Do the one with a deadline, then breathe.",
      money: "Too much of a good thing is still too much. You don't need three.",
      friends: "Plans will flop. Have a backup. Your place, noodles, done."
    }
  },
  year: "Big turning-point energy. Doors open, plans flip, and something random becomes important. You can't control the spin, but you can say yes quickly when it's good.",
  todo: "Say yes to one small thing you'd normally skip."
},
{
  name: "Justice",
  upright: {
    keywords: "Fairness, truth, consequences",
    book: "Equity, rightness, probity, executive; triumph of the deserving side in law.",
    meaning: "Justice holds the scales level and looks straight at you. It's about honesty, fair decisions, and owning your part.",
    impact: {
      day: "What you put out comes right back today. So let that car merge. You'll need someone to let you merge later.",
      love: "Keep score fairly, or better, don't keep score. If you owe an apology, send it. No \"but\" in the middle.",
      work: "Your effort's getting noticed. If it isn't, bring receipts. Politely. In a nice organized list.",
      money: "Pay back the person you owe. Then ask for the money that YOU are owed. Yes, even that twelve bucks.",
      friends: "There are two sides to the group chat drama, and you've heard one. Hold the pitchfork for a minute."
    }
  },
  reversed: {
    keywords: "Unfairness, bias, dodging the truth",
    book: "Law in all its departments, legal complications, bigotry, bias, excessive severity.",
    meaning: "Reversed, the scales are tipped. Something's unfair, someone's biased, or there's a truth being avoided, possibly by you.",
    impact: {
      day: "Something unfair might happen today. Say something once, clearly, then don't let it eat your evening.",
      love: "Someone's not owning their part. Check your side first, then hand them theirs.",
      work: "If credit goes to the wrong person, correct it nicely and in writing.",
      money: "Check the bill. Check it again. There's a mystery charge and it isn't yours.",
      friends: "You already picked a side and you've heard about a third of the story. Go hear the rest."
    }
  },
  year: "A year of evening things out. Paperwork, decisions, honest talks. What you put in, you get back, so put in good stuff. And read before you sign, my friend.",
  todo: "Settle one thing you owe: a reply, an apology or some money."
},
{
  name: "The Hanged Man",
  upright: {
    keywords: "Pausing, letting go, a new angle",
    book: "Wisdom, circumspection, discernment, trials, sacrifice, intuition, divination, prophecy.",
    meaning: "The Hanged Man is upside down on purpose, and he's totally calm. The card means pause, stop forcing it, and look at things from another angle.",
    impact: {
      day: "Everything's running late today and none of it's your fault. Stop refreshing. Get a snack, enjoy the delay.",
      love: "Don't force the answer out of them. Try seeing it from their side, even if their side is wrong. Kidding. Mostly.",
      work: "Stuck? Walk away from it for twenty minutes. Your brain will hand you the answer in the shower, like always.",
      money: "Leave it in the cart for 24 hours. If you forget it exists, congratulations, you just made money.",
      friends: "You and a friend are seeing the same thing from opposite sides. Ask what it looked like to them."
    }
  },
  reversed: {
    keywords: "Stalling, needless sacrifice, following the crowd",
    book: "Selfishness, the crowd, body politic.",
    meaning: "Reversed, the pause has gone on too long, or you're giving things up for no real reason. Check whether you're just following the crowd.",
    impact: {
      day: "You've been \"thinking about it\" for a week. You've thought. Go.",
      love: "You're sacrificing a lot and they haven't noticed. Tell them, or stop.",
      work: "You're not stuck, you're stalling. Do the ugly first draft.",
      money: "Everyone's buying it. You don't want it. You just don't want to be left out.",
      friends: "Don't agree just because the whole table did. You can like the other movie."
    }
  },
  year: "A year that asks you to slow down. Some things will hang in the air longer than you'd like. Let them. You'll see the whole situation differently, and that's the prize.",
  todo: "Pause one decision until tomorrow, on purpose."
},
{
  name: "Death",
  upright: {
    keywords: "Endings, change, a fresh chapter",
    book: "End, mortality, destruction, corruption; also, for a man, the loss of a benefactor; for a woman, many contrarieties; for a maid, failure of marriage projects.",
    meaning: "Relax, it's almost never read as actual death. This card is one thing ending so the next can start, like clearing out a closet so there's room again.",
    impact: {
      day: "Okay, don't panic. Nobody's dying. You're just finally done with a habit that's been annoying us both.",
      love: "An old version of your love life is over. Delete the thread, or stop rereading it at 1 a.m. I can tell when you do.",
      work: "A chapter's closing: a project, a role, or an old way of doing things. Let it. You outgrew it months ago.",
      money: "Cancel the subscription you forgot about. It's been eating your money quietly since spring.",
      friends: "Some friendships change shape, and nobody has to be the villain. Be thankful for it, and make room."
    }
  },
  reversed: {
    keywords: "Clinging on, stagnation, fear of change",
    book: "Inertia, sleep, lethargy, petrifaction, somnambulism; hope destroyed.",
    meaning: "Reversed, the change is ready and you're holding the door shut. Things feel stuck because something old hasn't been let go yet.",
    impact: {
      day: "You're clinging to something that's already done. Loosen one finger today. Just one.",
      love: "You're keeping it alive with memories and one meme a week. Be honest with yourself.",
      work: "Same rut, different day. Change one tiny thing so your brain knows it's allowed.",
      money: "That thing you keep paying for \"just in case\"? The case isn't coming.",
      friends: "An old grudge is getting a bit dusty. You can put it down now."
    }
  },
  year: "Don't freak out, it's the makeover card. Something old ends this year and you get space back. It might ache a little. Then you'll wonder why you carried it for so long.",
  todo: "Let go of one thing: an app, a shirt, a grudge."
},
{
  name: "Temperance",
  upright: {
    keywords: "Balance, patience, the right mix",
    book: "Economy, moderation, frugality, management, accommodation.",
    meaning: "Temperance pours water between two cups without spilling. It's about moderation, blending things well, and taking your time.",
    impact: {
      day: "Balance today. One coffee, one water, one productive thing, one stupid video. See? You're basically a monk.",
      love: "Slow is good. You two don't need to text all 16 waking hours. Leave something to talk about.",
      work: "You don't have to pull an all-nighter or do nothing. There's a middle option. It's called \"start at 4.\"",
      money: "Save some, spend some. You can have the treat AND pay the bill, as long as you do it in the other order.",
      friends: "You're the peacemaker today. Mix the friend groups gently and seat the loud ones apart."
    }
  },
  reversed: {
    keywords: "Imbalance, excess, clashing interests",
    book: "Things connected with churches, religions, sects, the priesthood, sometimes even the priest who will marry the Querent; also disunion, unfortunate combinations, competing interests.",
    meaning: "Reversed, the mix is off. Too much of one thing, or two parts of life competing. Adjust the amounts before you throw anything out.",
    impact: {
      day: "You've had three coffees and no water. That isn't anxiety, that's chemistry. Fix the mix.",
      love: "One of you is all in and the other's at 40%. Talk about pace.",
      work: "Work's eating everything else. Put a stop time on today and keep it.",
      money: "All save or all spend, you have two settings. Let's install a third.",
      friends: "Those two friends do not mix. Don't seat them together again. We learned."
    }
  },
  year: "A balancing year. Slow, steady, quietly good. No dramatic makeover, just small habits that stack up until one day you go, oh, I'm actually okay. Love that for you.",
  todo: "Swap one extreme for a middle: half the scroll, half the spend, half the coffee."
},
{
  name: "The Devil",
  upright: {
    keywords: "Temptation, habits, what has a hold on you",
    book: "Ravage, violence, vehemence, extraordinary efforts, force, fatality; that which is predestined but is not for this reason evil.",
    meaning: "In the classic picture, the chains are loose enough to slip off. The Devil points to habits and temptations you could walk away from once you notice them.",
    impact: {
      day: "Temptation's everywhere today, and it's mostly your bed and your phone. \"Five more minutes\" is a lie. You wrote that lie.",
      love: "Is it chemistry, or are they just inconsistent? I'm asking as someone who has heard every voice note.",
      work: "You're about to reorganize your desk to avoid the real task. I see you. The desk's fine.",
      money: "The little \"buy now\" button is flirting with you. It says that to everyone. Have some self-respect.",
      friends: "Gossip's going to taste so good today. Have one bite and don't be the one serving it."
    }
  },
  reversed: {
    keywords: "Breaking free, facing a habit, pettiness",
    book: "Evil fatality, weakness, pettiness, blindness.",
    meaning: "Waite reads the reversal as weakness and blindness. Many modern readers see chains loosening: you've spotted the habit and can start to leave it.",
    impact: {
      day: "You're this close to quitting that bad habit. Don't celebrate by doing the habit.",
      love: "You're finally seeing the pattern. Good. Don't go back for \"closure.\" Closure's a trap with nice hair.",
      work: "You've been petty about it. Funny, but petty. Let it go and get your afternoon back.",
      money: "Unsubscribe from the sale emails. That's it, that's how you win.",
      friends: "Don't screenshot it, don't send it, don't be the messenger today. Be free."
    }
  },
  year: "The year you look your habits in the eye. Some are fun, some are running your life. Be honest about which is which and you'll finish this year a lot freer.",
  todo: "Name the habit that's been running you, then skip it once today."
},
{
  name: "The Tower",
  upright: {
    keywords: "Sudden change, truth, rebuilding",
    book: "Misery, distress, indigence, adversity, calamity, disgrace, deception, ruin. It is a card in particular of unforeseen catastrophe.",
    meaning: "Lightning hits the Tower and the shaky bits come down. It's sudden change that shows you what wasn't solid, so you can rebuild it better.",
    impact: {
      day: "Alright, today might be a bit chaotic. Something small may fall apart. Eat first, reply later, and call me after.",
      love: "A truth might come out, and it could sting. Still better than building on a wobbly thing for another six months.",
      work: "The plan may blow up. Save your work. Right now. I'll wait. Okay, now whatever happens, you'll rebuild it faster.",
      money: "Surprise expense vibes. Nothing dramatic, just the day to be glad about a little emergency cash, or to start some.",
      friends: "An argument might clear the air. Say the true thing without the extra spicy thing. You know which one's which."
    }
  },
  reversed: {
    keywords: "A softer shake-up, delaying the inevitable",
    book: "According to one account, the same in a lesser degree; also oppression, imprisonment, tyranny.",
    meaning: "Reversed, it's a smaller shake-up, or one you've been putting off. Dealing with the crack now beats waiting for the wall.",
    impact: {
      day: "Something's a bit wobbly, nothing major. Fix it today while it's still a five-minute job.",
      love: "You both keep stepping around the thing. Mention the thing. Gently.",
      work: "You've seen the problem coming for days. Say it now and look clever, not later and look tired.",
      money: "A small leak in your money. Find it: fees, deliveries, that one app.",
      friends: "There's tension and everyone's acting normal. Someone be brave. It's you, sorry."
    }
  },
  year: "I'm not going to lie, this year could shake a few things. Whatever falls was probably already wobbly. You'll rebuild it stronger, and you won't be doing it alone.",
  todo: "Back up your files and charge your phone. Boring heroes do this."
},
{
  name: "The Star",
  upright: {
    keywords: "Hope, healing, calm after the storm",
    book: "Loss, theft, privation, abandonment; another reading says, hope and bright prospects.",
    meaning: "The Star comes right after the Tower, and that's the point. It's hope, healing, and the feeling that things are going to be okay.",
    impact: {
      day: "Today's gentle. You'll get one little sign that things are working out. Don't argue with it, just take it.",
      love: "Your heart's healing nicely, and it looks good on you. Stay open. The right person won't feel like a riddle.",
      work: "That dream you say as a joke? It isn't a joke. Say it seriously to one person today.",
      money: "It's getting better, slowly. Go look at how far you've come before you panic about how far is left.",
      friends: "Someone looks up to you and hasn't told you. So I'm telling you. Don't make it weird."
    }
  },
  reversed: {
    keywords: "Low hope, doubt, burnout",
    book: "Arrogance, haughtiness, impotence.",
    meaning: "Reversed, the light's still there but you're having trouble seeing it. Discouragement or pride may be in the way, so rest and reconnect.",
    impact: {
      day: "Feeling a bit flat? Then today's just a low-battery day. Charge. Don't make big conclusions.",
      love: "Don't decide nobody's out there because one person replied \"lol.\"",
      work: "You've lost the spark for this. Remember why you started, or take a proper break.",
      money: "You're discouraged because it's slow. Slow still counts. Check the total, not today.",
      friends: "Comparing yourself to a friend's highlight reel again? Ask how they really are. You'll see."
    }
  },
  year: "A healing year, finally. You get your hope back, bit by bit. Dream properly this time and tell people about it, because half of them will want to help.",
  todo: "Write down one thing you're hoping for, and put it where you'll see it."
},
{
  name: "The Moon",
  upright: {
    keywords: "Confusion, dreams, overthinking",
    book: "Hidden enemies, danger, calumny, darkness, terror, deception, occult forces, error.",
    meaning: "Under moonlight everything looks a little strange. The Moon means things aren't clear yet, and your fears may be filling in the blanks.",
    impact: {
      day: "Your brain's writing fan fiction today. That \"k.\" text was just a \"k.\" Go to bed on time.",
      love: "You don't have the full picture yet, so don't invent it. Ask them. With words. I'll hold your phone if you need.",
      work: "The instructions make no sense and it isn't only you. Ask for clarity before you do it all twice.",
      money: "Read the small print today. If the price looks magical, there's a trick in the sleeve.",
      friends: "You think they're mad at you. They're probably asleep. Check before you spiral."
    }
  },
  reversed: {
    keywords: "Fog lifting, truth surfacing, mixed signals fading",
    book: "Instability, inconstancy, silence, lesser degrees of deception and error.",
    meaning: "Reversed, the confusion is smaller and starting to clear. Something hidden may come into view, and fears look less huge in daylight.",
    impact: {
      day: "Yesterday's giant worry looks kind of small this morning, doesn't it? Told you. You never listen.",
      love: "Mixed signals start making sense. If the answer's no, at least you can sleep.",
      work: "The confusing part clicks today. Go back to it with fresh eyes.",
      money: "You finally spot where the money's been going. It's food delivery. It's always food delivery.",
      friends: "A misunderstanding clears up. Accept the apology, skip the victory lap."
    }
  },
  year: "A foggy, dreamy sort of year. You won't always see the full road, so go slower and check facts before you panic. Your intuition gets really sharp. Your overthinking does too, so watch that.",
  todo: "Before you react, ask yourself: do I know this, or did I make it up?"
},
{
  name: "The Sun",
  upright: {
    keywords: "Joy, success, good energy",
    book: "Material happiness, fortunate marriage, contentment.",
    meaning: "The Sun is the happiest card in the deck. It's warmth, success, and being fully yourself with nothing to hide.",
    impact: {
      day: "Oh, today's GOOD. Go outside, wear the outfit, take the photo. You're glowing and it's slightly annoying.",
      love: "You're so easy to love today. Be your loud, weird self. The right ones lean in.",
      work: "You're going to nail it. When they compliment you, say \"thank you,\" not \"oh it was nothing.\" It was something.",
      money: "Good news vibes. Enjoy it with something small, like ice cream. Not a boat.",
      friends: "Round everybody up. Today's one of those random days you'll all still bring up in five years."
    }
  },
  reversed: {
    keywords: "Joy on a dimmer, small wins",
    book: "The same in a lesser sense.",
    meaning: "Reversed, it's still a happy card, just turned down a little. The good stuff's there, and you might have to look for it.",
    impact: {
      day: "Good day hiding behind a grumpy cloud. Go find one nice thing. Coffee counts.",
      love: "Things are sweet, just quiet. Not every day needs fireworks. Hold hands, watch something dumb.",
      work: "You did well and nobody clapped. I'm clapping. Keep going.",
      money: "Small win on the money front. Tiny. Still a win, write it down.",
      friends: "Low-key hang beats big party today. Two people, one sofa, perfect."
    }
  },
  year: "Oh, you got the good one. Warm, bright, confident year. Let yourself be seen, enjoy the wins loudly, and invite me to all of it. I'm bringing sunglasses.",
  todo: "Get ten minutes of actual daylight on your actual face."
},
{
  name: "Judgement",
  upright: {
    keywords: "Wake-up calls, second chances, honesty",
    book: "Change of position, renewal, outcome. Another account specifies total loss through lawsuit.",
    meaning: "A trumpet sounds and everyone gets up. Judgement is a wake-up call: look back honestly, forgive yourself, and answer what's calling you.",
    impact: {
      day: "This is your wake-up call, and not the one you've snoozed four times. You know what you need to do. Go do it.",
      love: "Look at your pattern, lovingly. Same type, same ending, different haircut. You're allowed to choose better this time.",
      work: "Take the feedback. One bit is useful, one bit is rude. Keep the useful bit and leave the rest on read.",
      money: "Look back at last month's spending with no shame. We're only looking. Okay, wow. Anyway, fresh start.",
      friends: "Forgive somebody, or forgive yourself for that thing from ages ago. Nobody remembers it but you."
    }
  },
  reversed: {
    keywords: "Self-criticism, putting off a decision",
    book: "Weakness, pusillanimity, simplicity; also deliberation, decision, sentence.",
    meaning: "Reversed, you hear the call and keep hitting snooze. Harsh self-judgment may be what's stopping you, so go easier and decide.",
    impact: {
      day: "You're being so mean to yourself today. Would you talk to me like that? Exactly.",
      love: "You're replaying that one awkward moment from ages ago. They forgot. Let it rest.",
      work: "You already have enough info. Decide. A decent choice today beats a perfect one never.",
      money: "Stop punishing yourself for that one purchase. Learn the lesson, wear the jacket.",
      friends: "You've been meaning to apologize for a while. Today's fine. Short and real."
    }
  },
  year: "A wake-up year. You look back, forgive some stuff, and answer the thing that's been calling you. By the end you may barely recognize the old excuses.",
  todo: "Do the one thing that popped into your head while you were reading this."
},
{
  name: "The World",
  upright: {
    keywords: "Completion, celebration, coming full circle",
    book: "Assured success, recompense, voyage, route, emigration, flight, change of place.",
    meaning: "The World is the last card of the big journey. Something's complete, you've grown, and you get to celebrate before the next lap.",
    impact: {
      day: "Something wraps up today and it's going to feel SO good. Take the win before you go hunting for the next problem.",
      love: "You feel whole on your own, and that's exactly when love gets fun. If you've got someone, celebrate you two.",
      work: "Finish line's right there. Send it. It's done. Stop changing the font.",
      money: "You hit a goal, or you're close. Notice it! Then pick the next one, after dessert.",
      friends: "Look at the people around you. You built that. Get everyone together and take the blurry group photo."
    }
  },
  reversed: {
    keywords: "Nearly there, loose ends, feeling stuck",
    book: "Inertia, fixity, stagnation, permanence.",
    meaning: "Reversed, you're close to finished but something's dragging. Tie up the last loose end so you can actually move on.",
    impact: {
      day: "You're at 95% and you've wandered off. Come back. Finish the thing.",
      love: "You need one last honest chat before this chapter can close. Have it, then breathe.",
      work: "It's nearly done and you've started something new. Classic. Finish this one first.",
      money: "So close to that goal. Don't blow it on a \"nearly there\" present to yourself.",
      friends: "There's a loose end with a friend. One message ties it. You know which one."
    }
  },
  year: "A completion year. Something you've worked on for ages comes together, and travel could be in there too. Finish strong, celebrate properly, then rest before the next big thing.",
  todo: "Finish one almost-done thing, then celebrate it properly."
}
];
