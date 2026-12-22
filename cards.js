// The words for all 22 major arcana cards. Edit any text here, save, and refresh the page.
// "book" is the wording in A. E. Waite's Key to the Tarot (public domain, Project Gutenberg eBook 43548).
// "meaning" is the same idea in plain words. "impact" is what might happen, for each topic.
const CARDS = [
{
  name: "The Fool",
  upright: {
    keywords: "New beginnings, leaps of faith, the unknown",
    book: "Folly, mania, extravagance, intoxication, delirium, frenzy, bewrayment.",
    meaning: "The Fool is the first card of all: a wanderer at the edge of a cliff, with one small bag and no fear. It speaks of beginning before you feel ready, and trusting that the road will teach you.",
    impact: {
      day: "An invitation or idea may reach you out of nowhere today, and it could pull you somewhere you did not plan to go. You will feel a little nervous. Go anyway, that is where the good part starts. Walk through it with your head held high.",
      love: "Listen well. Someone could catch your attention in a completely ordinary moment. It may feel light, almost like nothing, but you will think about it again tonight. Let it unfold without naming it yet. Your heart deserves no less.",
      work: "I foresee that you may be handed something you have never done before. It will feel too big for the first hour, then it starts to make sense. Someone will notice how fast you pick it up. You were made for more than you know.",
      money: "A new way to earn could cross your path, perhaps through a passing comment. It will not look serious at first. Listen, ask questions, and do not put money in today. Be wise with it, and be glad.",
      friends: "Here is what I see. You might meet someone today who feels strangely easy to talk to. What starts as small talk could turn into a real friendship over the next few months. Keep such people close. They are rare."
    }
  },
  reversed: {
    keywords: "Carelessness, bad timing, holding back",
    book: "Negligence, absence, distribution, carelessness, apathy, nullity, vanity.",
    meaning: "When it falls reversed, the leap is reckless, or it is never made. Ask yourself what you are rushing into, or what you are too afraid to begin.",
    impact: {
      day: "A sudden urge may push you to act fast this day, and you would likely regret the speed more than the choice. Something you have overlooked shows itself by evening. Wait for it. Be gentle with yourself. I ask it of you.",
      love: "This much I can tell you. Feelings could rush ahead of the facts. Someone may seem very keen, then go quiet. Keep your footing until their actions catch up with their words. Guard your heart, but do not lock it away.",
      work: "A small detail could slip past you today and come back later. If something feels too easy, look at it once more before you hand it over. No crown was ever won in a single day.",
      money: "The cards tell me you may be tempted by something on impulse, and the excitement will probably fade by tomorrow. An unexpected cost could follow, so keep a little aside. Keep your purse close, and your wits closer.",
      friends: "Mark my words. A plan with a friend might fall apart at the last minute. It is not about you. The evening that replaces it could turn out to be the one you needed. Be kind first. It costs you little."
    }
  },
  year: "This may be the year you begin again, my dear. A new place, new faces or a new path may open sooner than you expect, and you will not feel ready. By midsummer you may look back and see that the yes you feared most was the right one.",
  todo: "Say yes to one thing that makes you a little nervous."
},
{
  name: "The Magician",
  upright: {
    keywords: "Skill, focus, making it happen",
    book: "Skill, diplomacy, address, subtlety; sickness, pain, loss, disaster, snares of enemies; self-confidence, will; the Querent, if male.",
    meaning: "The Magician has every tool laid upon his table already. This card says you have all that you need. The true magic lies in using it.",
    impact: {
      day: "Things may start answering to you today. You think of someone and they appear, you ask and the door opens. Decide early what you want, because the day seems to be listening. I am glad for you already.",
      love: "I see that someone may be more drawn to you today than they let on. Watch for a look that lasts a second too long. If you speak first, you will likely get a real answer. You may tell me all about it afterwards.",
      work: "Listen well. A skill you take for granted could put you in the spotlight. Someone may ask how you did it, and that conversation could lead further than you expect. I would have you at my own court.",
      money: "An idea you have been carrying could show its first sign of being worth something. Someone might ask for exactly what you can do. Name a fair price and do not shrink it. A treasury is filled one coin at a time.",
      friends: "You may be the one who brings two people together this day, and something good grows from it. They might not thank you now, but they will remember who started it. A loyal friend is worth more than an army."
    }
  },
  reversed: {
    keywords: "Scattered energy, tricks, unused talent",
    book: "Physician, Magus, mental disease, disgrace, disquiet.",
    meaning: "When it falls reversed, the tools are there, yet the mind wanders. It may also mean that someone is not quite honest, so beware of honeyed words.",
    impact: {
      day: "Here is what I see. Your attention may scatter today and leave you feeling like nothing got done. One quiet hour in the afternoon could turn it around. Protect that hour. It shall pass, as every storm over my castle has.",
      love: "Someone's words may be lovelier than their intentions. You will sense a small gap between what they say and what they do. Trust the gap. You are worthy of a love that is certain.",
      work: "Someone may take a shortcut today and hope you will not notice, or your own plan might need better footing. Check the details before you put your name to it. Steady hands, my dear. You shall manage it.",
      money: "This much I can tell you. An offer could sound perfect and leave out one important thing. Ask the question that feels awkward. The answer will tell you everything. Let no one hurry your hand.",
      friends: "Unless I am mistaken, you may hear two versions of the same story from two friends. Someone's leaving a part out. Stay kind, stay neutral, and wait for the rest. A true friend will find the way back to you."
    }
  },
  year: "This year may place real power in your hands. An idea you have kept to yourself could become something all may see. Someone may arrive with the very help you need, just as you begin.",
  todo: "Choose one wish and take the first real step toward it."
},
{
  name: "The High Priestess",
  upright: {
    keywords: "Intuition, secrets, quiet knowing",
    book: "Secrets, mystery, the future as yet unrevealed; the woman who interests the Querent, if male; the Querent herself, if female; silence, tenacity; mystery, wisdom, science.",
    meaning: "The High Priestess sits between two pillars and guards what is not said aloud. She asks you to trust what you feel, and to listen more than you speak.",
    impact: {
      day: "You might sense something before it happens this day, like who is calling or how a talk will end. Follow that feeling. By night you may find out why it was there.",
      love: "The cards tell me that someone may be hiding how much they feel. You will notice it in what they avoid saying. Do not press them, because they are close to telling you on their own.",
      work: "Mark my words. Information may reach you quietly today, something you were not meant to hear yet. Keep it to yourself. It gives you time to prepare.",
      money: "Something about a payment or an offer may feel off, even if you cannot explain it. Give it a day. A detail could surface that changes your mind.",
      friends: "A friend may trust you with something they have told no one else. The way you hold it could deepen this friendship for years."
    }
  },
  reversed: {
    keywords: "Ignored gut feelings, surface-level answers",
    book: "Passion, moral or physical ardor, conceit, surface knowledge.",
    meaning: "When she falls reversed, you are drowning out your own instincts, or accepting too shallow a story. Be still, and look again.",
    impact: {
      day: "I see that you may talk yourself out of a feeling that turns out to be right. If the same thought returns three times today, take it seriously.",
      love: "Listen well. A truth that has been under the surface may start to show. It might come through a slip of the tongue or an old message. Stay calm and let them explain.",
      work: "You could be missing part of the picture today. Someone knows more than they have said. One direct question may save you a great deal of work.",
      money: "Here is what I see. There may be a cost you have not been told about. Look again at something you agreed to a while ago. It will be easier to fix now than next month.",
      friends: "Something you said in confidence might travel further than you wanted. It will settle, but you will see clearly who is safe to tell."
    }
  },
  year: "This may be a quieter year, and a deep one. Something hidden could be revealed to you slowly, through dreams, through timing, through small signs. You may come to trust your own heart as you never have before.",
  todo: "Sit in silence for five minutes and notice the first thought that comes."
},
{
  name: "The Empress",
  upright: {
    keywords: "Care, comfort, growth, beauty",
    book: "Fruitfulness, action, initiative, length of days; the unknown, clandestine; also difficulty, doubt, ignorance.",
    meaning: "The Empress is abundance itself: a full table, a soft bed, a garden in bloom. She speaks of tender care, and that includes the care you owe yourself.",
    impact: {
      day: "This much I can tell you. Today may feel softer than you expected. Something beautiful could stop you for a moment, and you will realize you have been rushing past your own life. Slow down when it happens. Greet it as you would an honored guest.",
      love: "I suspect that someone may take care of you today in a small way that means more than they know. If you are single, warmth could come from a person you have only seen as a friend. Be brave, my dear. Love so often asks it of us.",
      work: "Something you have worked on patiently could show its first real growth. It might be praise, a result, or just the feeling that it is finally coming together. Carry on just as you are.",
      money: "Mark my words. Comfort may flow your way, perhaps a gift, a treat or a little of extra coming in. Enjoy it without guilt. More tends to follow when you do not clutch it. May your purse and your heart both stay open.",
      friends: "A friend could need your warmth today, and they may not ask directly. A short visit or call from you might change their whole week. Laugh loudly, for my sake."
    }
  },
  reversed: {
    keywords: "Running on empty, untangling, indecision",
    book: "Light, truth, the unravelling of involved matters, public rejoicings; according to another reading, vacillation.",
    meaning: "When she falls reversed, my old book is surprisingly kind: tangled things come loose. The readers of today add a warning about caring for everyone except yourself.",
    impact: {
      day: "Be ready, for you may feel drained by midday and not know why. It is everything you have carried for other people. Something could be cancelled, and it will come as a relief. Take heart. Tomorrow is another page.",
      love: "Listen well. You might notice you are giving more than you are getting. A quiet moment today could make that very clear. Say it softly before it turns into distance. Whatever comes, you are not less for it.",
      work: "A tangled problem may loosen today, almost by itself. Someone gives you the missing piece without realizing it. Be ready to write it down. Your worth is not measured by one hard day.",
      money: "I would not be surprised if you were to be asked to cover something for someone again. Before you say yes, check how it leaves you. A kind no could change the pattern. Gold comes and goes. You remain.",
      friends: "There is someone who may lean on you harder than usual. You can love them and still step back. When you do, they might find strength they did not know they had. Do not let pride stand guard at the door."
    }
  },
  year: "All that you have tended may begin to bloom this year. Love, creation, or a new beginning at home could each be part of it. You may be astonished by how much comes to you once you cease to chase it.",
  todo: "Do one gentle thing for yourself, slowly."
},
{
  name: "The Emperor",
  upright: {
    keywords: "Structure, boundaries, being in charge",
    book: "Stability, power, protection, realization; a great person; aid, reason, conviction; also authority and will.",
    meaning: "The Emperor sits upon a solid throne because he built it with his own hands. This card speaks of order, of rules that protect you, and of bearing responsibility well.",
    impact: {
      day: "Something tells me you may be asked to take charge of something today, and people will follow more easily than you expect. One firm decision could settle what has been unsettled for weeks. You are readier than you know.",
      love: "Here is what I see. Someone steady may show you they are serious, through something practical and not through sweet words. Notice who turns up when they said they would. I would give much to see your face when it happens.",
      work: "A person with authority may be watching how you handle things today. Stay composed. It could come back to you as more trust, or a bigger role. Good work has a way of being seen.",
      money: "This much I can tell you. A money matter that has been hanging could finally get settled. You may feel the ground firm up under you. It is a good day to set a rule you will keep. Prudence suits you well.",
      friends: "Your friends may look to you when a plan starts falling apart. Your calm could be what saves the day, and someone will quietly admire you for it. You are dearer to them than you know."
    }
  },
  reversed: {
    keywords: "Control issues, immaturity, softening up",
    book: "Benevolence, compassion, credit; also confusion to enemies, obstruction, immaturity.",
    meaning: "When he falls reversed, his grip slips or grows too tight. The better part of it is mercy: to lead without needing to win every battle. I know something of that.",
    impact: {
      day: "Mark my words. Something may refuse to go your way today no matter how hard you push. By evening you may see that the other way was better. Let your grip loosen. You need not carry it alone.",
      love: "A small power struggle could surface over something minor. It is not truly about that thing. The one who softens first will probably end up closer. Do not beg for what should be freely given.",
      work: "Listen well. Someone above you might be difficult this day. Their mood has little to do with you. Keep your work clean and it will blow over sooner than you think. Rest tonight, and return to it with clear eyes.",
      money: "A plan you made for your money may crack under real life. Do not drop it. A small adjustment today could make it something you can live with. Read twice, and sign once.",
      friends: "I foresee that a friend may push back when you try to help. Give them room. They could return in a few days and tell you that you were right. You will always have a friend in me."
    }
  },
  year: "This could be the year you build something that endures. You may take a greater role, set firmer limits, and find that others rely upon your word. By its end, the ground beneath you may feel far more solid.",
  todo: "Make one decision you have been postponing, and stand by it."
},
{
  name: "The Hierophant",
  upright: {
    keywords: "Tradition, teachers, learning the rules",
    book: "Marriage, alliance, captivity, servitude; by another account, mercy and goodness; inspiration; the man to whom the Querent has recourse.",
    meaning: "The Hierophant holds the keys to knowledge handed down through the ages. He points you towards teachers, rituals, and those who have walked the road before you.",
    impact: {
      day: "Here is what I see. Advice may find you today from somewhere unexpected, like an older person, a page you open at random, or something you overhear. It will fit your situation a little too well. I should like to hear of it when evening comes.",
      love: "Something may shift toward commitment. It could be a serious talk, a meeting with someone important to them, or a sudden certainty in you. A sincere heart is worth more than any crown.",
      work: "This much I can tell you. A mentor could step into the picture. It may begin as one conversation, but this person could open a door you did not know was there. Take pride in it. You have earned it.",
      money: "An older, wiser voice may steer you right about money this day. It will not sound exciting. A year from now you may be very glad you listened. Let it serve you, and never rule you.",
      friends: "Mark my words. A gathering or an old tradition could bring you back to people you have missed. Something said there might stay with you for a long time. Tell them so while you can."
    }
  },
  reversed: {
    keywords: "Breaking the mold, being too nice",
    book: "Society, good understanding, concord, over-kindness, weakness.",
    meaning: "When he falls reversed, the old rules may not suit you. He also warns of too much kindness, when you agree only to keep the peace.",
    impact: {
      day: "You may feel that a rule you have lived by no longer fits. A moment today could show you why. You do not have to break it yet, just notice. Go softly, and all will be well.",
      love: "Other people's expectations might press on your heart this day. Someone could ask a question you are not ready for. You are allowed to leave it unanswered. Be patient with your own heart, too.",
      work: "As I read it, you may see a better way than the one you have been taught. The first reaction could be silence. Give it a day and someone may come around. Do not let it shake your faith in yourself.",
      money: "Unless I am mistaken, someone may count on your kindness when it comes to money. If your stomach tightens when they ask, that is your answer. A calm mind is worth more than gold.",
      friends: "Listen well. You could find yourself agreeing just to keep the peace. A small honest sentence may surprise everyone, and they will respect you more for it. Give it time, and leave the door unbarred."
    }
  },
  year: "A teacher, a vow or a tradition may shape this year. Someone wiser could turn your path with only a few words. You may also make a promise, and it may mean a great deal to you.",
  todo: "Ask someone you respect for their advice, and truly listen."
},
{
  name: "The Lovers",
  upright: {
    keywords: "Connection, choices, honesty",
    book: "Attraction, love, beauty, trials overcome.",
    meaning: "The Lovers speak of true connection, and also of choice. They ask whether what you are choosing is worthy of what you hold dear.",
    impact: {
      day: "Two paths may open in front of you today, and both could look good. Your body will know first. Notice which one makes you breathe easier.",
      love: "Here is what I see. Something real may pass between you and someone today. It could be a confession, a look, or a silence that says enough. If you have been waiting for a sign, this could be it.",
      work: "A partnership may click into place. Someone's strengths fit exactly where yours stop, and together you might finish something neither could alone.",
      money: "This much I can tell you. A choice about money may turn into a choice about what matters to you. The option that feels right might cost a little more now and give back later.",
      friends: "A friend might say something that shows how deeply they value you. It may catch you off guard. Let yourself take it in."
    }
  },
  reversed: {
    keywords: "Mismatch, mixed feelings, shaky choices",
    book: "Failure, foolish designs. Another account speaks of marriage frustrated and contrarieties of all kinds.",
    meaning: "When they fall reversed, something is out of tune: two hearts that want different things, or a choice that betrays what you believe.",
    impact: {
      day: "The signs are clear to me. You may feel pulled in two directions, and someone might press you to decide. You do not have to this day. Clarity could come tomorrow morning.",
      love: "Mark my words. A misunderstanding could open a small distance between you and someone you care about. One honest message before night may close it again.",
      work: "You and someone you work with may want different things from the same project. It surfaces today. Better now than later, when it would cost more.",
      money: "I have a feeling that you may be tempted to spend to fill a feeling. Wait until the feeling passes, because it likely will by evening, and you will be glad.",
      friends: "Hear me, my dear. You may sense a friend drifting. Something is going on in their life that they have not told you. Reach out without asking for an explanation."
    }
  },
  year: "Your heart may lead you this year, and I would let it. A great love or friendship could begin, deepen, or ask you for the truth. You may have to choose between two paths, and the choice will show you who you have become.",
  todo: "Tell someone what they mean to you."
},
{
  name: "The Chariot",
  upright: {
    keywords: "Drive, willpower, moving forward",
    book: "Succor, providence; also war, triumph, presumption, vengeance, trouble.",
    meaning: "The Chariot charges ahead because its driver holds two opposing forces in line. It means victory, won through focus and command of oneself.",
    impact: {
      day: "Listen well. Things could move quickly today. What has been stuck for weeks may shift in one afternoon, and you will have to choose a direction fast. You will choose well. Trust yourself in it.",
      love: "Someone could make a clear move toward you, or you will finally make yours. Either way, the waiting part may be over. Do not hide that smile from the world.",
      work: "It seems to me that you may win something today, like an argument, a yes, or a place you wanted. Hold your focus until the very end, because the last step matters most. Stand tall when the moment comes.",
      money: "Here is what I see. A goal that felt far away might suddenly look close. One disciplined choice today could be the push that gets it there. You have managed more than you think.",
      friends: "A spontaneous trip or outing could come up with friends. Say yes if you can. You may remember a moment from it for years. Raise a cup to them, and to yourself."
    }
  },
  reversed: {
    keywords: "Lost direction, conflict, pushing too hard",
    book: "Riot, quarrel, dispute, litigation, defeat.",
    meaning: "When it falls reversed, the two forces pull apart. You may be pushing hard with no clear road, or fighting battles that only slow you.",
    impact: {
      day: "I foresee that you may keep running into delays today: a late reply, a wrong turn, a closed door. Something could be steering you away from the wrong place. Do not force it. I shall be near, should you need me.",
      love: "This much I can tell you. A disagreement might flare up out of nothing. What you both want is to feel heard. If you pause first, the whole evening may change. A true heart will not make you guess forever.",
      work: "Two people could pull you in opposite directions. Trying to please both will slow you down. Choose one path and tell them plainly. Even the finest knights lose a round.",
      money: "Mark my words. A plan for your money may stall. It is a pause, not an ending. Use it to find the thing that keeps throwing you off course. Patience, my dear. Fortunes do turn.",
      friends: "Tension between friends could rise today, and they may want you on a side. Stay in the middle. It will cool faster than anyone expects. Speak plainly, and speak gently."
    }
  },
  year: "This may be a swift year, with movement, travel, or a victory you have fought for. There could be a season when everything pulls against you. Hold your course, I beg you, for the triumph may come just after.",
  todo: "Pick one direction today and take a clear step."
},
{
  name: "Strength",
  upright: {
    keywords: "Patience, courage, gentle power",
    book: "Power, energy, action, courage, magnanimity; also complete success and honors.",
    meaning: "In the old picture, someone gently closes the jaws of a lion with bare hands. This is the quiet kind of strength: patience, courage, and a calm heart.",
    impact: {
      day: "I see that someone may test your patience this day, and your calm will surprise even you. Later you may learn they were going through something you could not see. The day is yours, my dear. Take it.",
      love: "Listen well. A tender moment could come after something difficult. When you let your guard down, the other person may do the same for the first time. Let your heart answer before your fears do.",
      work: "The cards tell me you may be closer to giving up than anyone knows. Something small will happen today that tells you to keep going. Watch for it. I should trust you with a kingdom.",
      money: "You could resist something you would normally fall for, and feel a quiet kind of power. That strength may carry into bigger choices this month. Be wise with it, and be glad.",
      friends: "A dear friend may be harsh with you when they are truly just afraid. If you stay gentle, the truth might come out before the day ends. Keep such people close. They are rare."
    }
  },
  reversed: {
    keywords: "Self-doubt, short temper, raw nerves",
    book: "Despotism, abuse of power, weakness, discord, sometimes even disgrace.",
    meaning: "When it falls reversed, your confidence or your patience has worn thin. Doubt grows loud, or temper takes the reins. Be merciful to yourself first.",
    impact: {
      day: "You may wake up doubting yourself for no clear reason. By afternoon, someone's words could remind you who you are. Hold on until then. Breathe, my dear, and begin again.",
      love: "Here is what I see. Old insecurity may whisper that you are not enough for them. It is an old voice, and it is not telling you about this day. Ask for reassurance if you need it. Hold your head high, my dear.",
      work: "Someone's comment might land harder than they meant. Take a breath before you answer. You could turn that moment entirely in your favor. Keep your dignity, and the rest will follow.",
      money: "Unless I am mistaken, you may slip on a promise you made yourself about money. It does not undo your progress. Tomorrow could be a stronger start than you think. Keep your purse close, and your wits closer.",
      friends: "This much I can tell you. You might feel left out today over something small. There is probably an innocent reason, and you may hear it soon. Try not to build a story before then. Be kind first. It costs you little."
    }
  },
  year: "You may learn this year how strong you truly are. Something could test you, in patience more than in force. The way you come through it may change how others see you, and how you see yourself.",
  todo: "When something tests you today, pause before you answer."
},
{
  name: "The Hermit",
  upright: {
    keywords: "Alone time, reflection, inner answers",
    book: "Prudence, circumspection; also and especially treason, dissimulation, roguery, corruption.",
    meaning: "The Hermit walks alone with a lantern that lights only the next step. He asks you to withdraw a while, so that you may hear your own thoughts.",
    impact: {
      day: "I see that you may feel a pull to step away from everyone today. Follow it. In the quiet, an answer you have been chasing could simply arrive. Walk through it with your head held high.",
      love: "Be ready, for you may realize something important about what you need from love, and it will come while you are alone. It could change what you say yes to next. Your heart deserves no less.",
      work: "Working alone this day, you might find the thing everyone else has missed. Keep it close until you are sure. Then share it with one person you trust. You were made for more than you know.",
      money: "I would not be surprised if you were to see your money clearly for the first time in a while. Something you thought you needed could lose its shine. That is a kind of freedom. A treasury is filled one coin at a time.",
      friends: "Mark my words. You might want distance from people today, and the right ones will understand. One of them may send you a short message that says exactly that. A loyal friend is worth more than an army."
    }
  },
  reversed: {
    keywords: "Isolation, hiding, too much caution",
    book: "Concealment, disguise, policy, fear, unreasoned caution.",
    meaning: "When he falls reversed, solitude has become a hiding place. Fear may be wearing the cloak of caution, so let someone in.",
    impact: {
      day: "Being alone may start to feel heavy this day. Someone could reach out at just the right moment. Let them in, even if it is only for a few minutes. Be gentle with yourself. I ask it of you.",
      love: "Something tells me you may be holding someone at arm's length without meaning to. They have noticed. A small sign from you today could mean a great deal to them. Guard your heart, but do not lock it away.",
      work: "Listen well. You have been carrying a problem by yourself for too long. If you mention it today, the person who can help may be closer than you think. No crown was ever won in a single day.",
      money: "You might be avoiding something about your money. When you finally look, it will probably be smaller than the fear was. Let no one hurry your hand.",
      friends: "A friend of yours may think you have pulled away on purpose. They could be waiting for you to go first. One line from you may bring everything back. A true friend will find the way back to you."
    }
  },
  year: "This year may draw you inward. You could spend more time alone and find it healing. An answer you have sought in others may come at last from yourself, most likely in the quieter months.",
  todo: "Take a short walk alone and let your mind wander."
},
{
  name: "Wheel of Fortune",
  upright: {
    keywords: "Luck, change, turning points",
    book: "Destiny, fortune, success, elevation, luck, felicity.",
    meaning: "The Wheel is forever turning, so no one remains at the top or the bottom for long. It foretells a change, and seldom one you arranged yourself.",
    impact: {
      day: "Here is what I see. A lucky turn could show up today, and it may look like an accident. A missed bus, a wrong number, a change of seat. Pay attention to what happens right after.",
      love: "Someone may come back into your thoughts, and then into your day. The timing will feel strange. There could be a reason you are crossing paths now.",
      work: "Something may change without warning, like a new person, a new task, or a sudden opening. It could unsettle you at first, then place you somewhere better.",
      money: "This much I can tell you. Your luck with money may be turning. A small amount could return to you, or something might cost less than you feared. Take it as the start of a better stretch.",
      friends: "Someone from an old chapter of your life could reach out this day. It may feel like no time has passed. One of you has something to say that has been waiting."
    }
  },
  reversed: {
    keywords: "Resisting change, delays, too much at once",
    book: "Increase, abundance, superfluity.",
    meaning: "When it falls reversed, my old book is still generous: increase, even excess. Many readers of today see a rough season, or a struggle against a change that is coming all the same.",
    impact: {
      day: "Mark my words. The day may start against you, with one small thing after another. Hold steady. Around evening the feeling could lift, and something kind may close the day.",
      love: "You might be fighting a change that has already begun. Something about the two of you is different now. It could be better, if you let it move.",
      work: "Listen well. Too much could arrive at once this day. One of those things will matter far more than the rest. You will know which one by how it makes you feel.",
      money: "Plenty may be coming in and going out at the same speed. Something could slip through unnoticed today. Take one slow look before night.",
      friends: "Here is what I see. A plan could change several times and leave everyone annoyed. The version you end up with may bring someone unexpected along."
    }
  },
  year: "A turning point may lie waiting in this year. One chance meeting or sudden change could set much in motion. Some of it will be beyond your command, and it may carry you somewhere finer than you had planned.",
  todo: "Follow one coincidence today and see where it leads."
},
{
  name: "Justice",
  upright: {
    keywords: "Fairness, truth, consequences",
    book: "Equity, rightness, probity, executive; triumph of the deserving side in law.",
    meaning: "Justice holds her scales level and looks you in the eye. She speaks of honesty, of fair judgment, and of owning your part.",
    impact: {
      day: "Something you did a while ago may come back to you this day, and if it was kind, you will feel it. The balance you have been waiting for could finally tip your way. I am glad for you already.",
      love: "This much I can tell you. An honest conversation may be close. It could begin with one of you admitting something small. If you both stay fair, you will come out closer. You may tell me all about it afterwards.",
      work: "A decision that affects you may be made today. Things look likely to be fair. If you are asked for your side, tell it simply and leave nothing out. I would have you at my own court.",
      money: "Mark my words. Something owed may finally be settled, whether it is yours to pay or yours to receive. You may feel lighter than the amount explains. May your purse and your heart both stay open.",
      friends: "You could learn the other side of an old story today. It might change how you see a friend, and perhaps how you see your own part in it. Laugh loudly, for my sake."
    }
  },
  reversed: {
    keywords: "Unfairness, bias, dodging the truth",
    book: "Law in all its departments, legal complications, bigotry, bias, excessive severity.",
    meaning: "When she falls reversed, the scales are tipped. Something is unfair, someone is partial, or a truth is being avoided. It may even be by you.",
    impact: {
      day: "You may be judged a little unfairly today. Do not rush to defend yourself. The truth could come out through someone else, and it will weigh more that way. It shall pass, as every storm over my castle has.",
      love: "The cards tell me that someone may avoid admitting something they already know. You will see it in their eyes. Give them one open door, then let them choose. You are worthy of a love that is certain.",
      work: "Listen well. Credit may go to the wrong person today. Stay composed and keep your record. The right people could find out sooner than you think. Steady hands, my dear. You shall manage it.",
      money: "A number may not add up. It might be a mistake and not a trick, but it is yours to catch. Look today, because later it will be harder to fix. Gold comes and goes. You remain.",
      friends: "As I read it, you may be asked to take a side before you know everything. Hold back. A missing piece could reach you within days and change your answer. Do not let pride stand guard at the door."
    }
  },
  year: "Things may be set right this year. A decision, an agreement or an honest talk could settle what has weighed upon you. All that you have given may return to you, almost exactly in measure.",
  todo: "Put one thing right, even if it is small."
},
{
  name: "The Hanged Man",
  upright: {
    keywords: "Pausing, letting go, a new angle",
    book: "Wisdom, circumspection, discernment, trials, sacrifice, intuition, divination, prophecy.",
    meaning: "The Hanged Man hangs upside down by his own choice, and he is perfectly at peace. He asks you to pause, to cease forcing the matter, and to look upon it from another side.",
    impact: {
      day: "Here is what I see. Something may be delayed today, and you will be frustrated until you see what the delay saved you from. Use the pause. You could notice something you would have walked right past. Take heart. Tomorrow is another page.",
      love: "The signs are clear to me. You may suddenly see someone from a new angle. A small thing they do could explain what has confused you for weeks. Whatever comes, you are not less for it.",
      work: "An answer may refuse to come while you are chasing it. The moment you stop, it could appear, perhaps while you are doing something completely different. Your worth is not measured by one hard day.",
      money: "This much I can tell you. Waiting may work in your favor. Something you wanted could become easier to get, or you will realize you never truly wanted it. Read twice, and sign once.",
      friends: "A friend might see you more clearly than you see yourself today. What they say could sting, then stay, then help. You will always have a friend in me."
    }
  },
  reversed: {
    keywords: "Stalling, needless sacrifice, following the crowd",
    book: "Selfishness, the crowd, body politic.",
    meaning: "When he falls reversed, the pause has lasted too long, or you are giving things up for no true reason. Ask whether you are only following the crowd.",
    impact: {
      day: "I have a feeling that you may feel stuck in a place you have already outgrown. Something small could nudge you this day. When it does, move, even if it is only one step. You need not carry it alone.",
      love: "Mark my words. You might be giving something up for someone who does not know it. Today could bring a chance to say so. They may be more understanding than you fear. Do not beg for what should be freely given.",
      work: "You could be waiting for permission no one is going to give. If you start today, help may show up once you are already moving. Rest tonight, and return to it with clear eyes.",
      money: "Hear me, my dear. You may be drawn in by what everyone else is choosing. A quiet doubt will show up. It is probably protecting you. A calm mind is worth more than gold.",
      friends: "Listen well. You might go along with the group and feel strange about it later. Next time you could be the one to say it first, and find you were not alone. Give it time, and leave the door unbarred."
    }
  },
  year: "This year may ask you to wait, and the waiting will have its purpose. Something you long for could be held back until you see it differently. When at last it moves, you may understand why it needed so long.",
  todo: "Leave one question unanswered today and let it rest."
},
{
  name: "Death",
  upright: {
    keywords: "Endings, change, a fresh chapter",
    book: "End, mortality, destruction, corruption; also, for a man, the loss of a benefactor; for a woman, many contrarieties; for a maid, failure of marriage projects.",
    meaning: "Do not be afraid. This card is almost never read as death itself. It is one chapter closing so that another may open, as winter clears the ground for spring.",
    impact: {
      day: "Something may come to a close today, softly or suddenly. You could feel sad and relieved in the same breath. What replaces it may already be on its way.",
      love: "Here is what I see. A chapter in your heart may finally close. You might notice that a name does not hurt the way it used to. That is the space something new needs.",
      work: "A role, a project or a way of doing things may be ending. It could feel like losing ground. Within weeks you may see it as the thing that freed you.",
      money: "It seems to me that you may let go of an expense, a debt or a habit that has followed you for a long time. The change could feel small today and big by next season.",
      friends: "This much I can tell you. A friendship may be changing its shape. You could sense it in a conversation this day. It does not have to be lost, it may just need to become something else."
    }
  },
  reversed: {
    keywords: "Clinging on, stagnation, fear of change",
    book: "Inertia, sleep, lethargy, petrifaction, somnambulism; hope destroyed.",
    meaning: "When it falls reversed, the change is at your door and you are holding the door shut. Matters feel stuck because something old has not yet been released.",
    impact: {
      day: "I foresee that you may be holding on to something that has already gone. A sign of it could appear today, and it will be hard to ignore. Be gentle with yourself when it does. Go softly, and all will be well.",
      love: "You might keep returning to a memory in place of a person. Today something could show you the difference. It may ache, and then it may loosen. Be patient with your own heart, too.",
      work: "Mark my words. A stale situation could show no sign of moving, until you change one thing yourself. Try something different today and watch what follows. Do not let it shake your faith in yourself.",
      money: "The cards tell me you may keep paying for something from an older version of your life. Today you could finally notice it. Letting it go might feel surprisingly good. Patience, my dear. Fortunes do turn.",
      friends: "An old hurt between you and a friend may still be sitting there. A chance to let it go could arrive today, perhaps through an ordinary message. Speak plainly, and speak gently."
    }
  },
  year: "Something may end this year, so that your life can take a new shape. It could be hard to let go at first, and I shall not pretend otherwise. By the last months, you may hardly remember how heavy it once was.",
  todo: "Let go of one thing you no longer need."
},
{
  name: "Temperance",
  upright: {
    keywords: "Balance, patience, the right mix",
    book: "Economy, moderation, frugality, management, accommodation.",
    meaning: "Temperance pours water between two cups and does not spill a drop. She speaks of moderation, of blending things well, and of taking your time.",
    impact: {
      day: "Listen well. The day may find its own rhythm if you do not rush it. Two things that did not fit before could suddenly work together. You will feel calmer than you have in a while. Greet it as you would an honored guest.",
      love: "Something between you and someone may settle into a gentle pace. No big moment, just the feeling that you can breathe around them. That is rarer than it sounds. Be brave, my dear. Love so often asks it of us.",
      work: "Here is what I see. Steady effort may pay off quietly today. Someone might mention that things run better when you are there. You are building more than you can see. Carry on just as you are.",
      money: "Your money may start to feel balanced again. A small, sensible choice today could give you room for something you truly want later. Prudence suits you well.",
      friends: "This much I can tell you. You could be the one who calms a tense situation. Two people may meet in the middle because of how you put things. You are dearer to them than you know."
    }
  },
  reversed: {
    keywords: "Imbalance, excess, clashing interests",
    book: "Things connected with churches, religions, sects, the priesthood, sometimes even the priest who will marry the Querent; also disunion, unfortunate combinations, competing interests.",
    meaning: "When she falls reversed, the balance is lost. There is too much of one thing, or two parts of your life are at war. Change the measure before you throw anything away.",
    impact: {
      day: "Something may be taking too much of you, and today your body or mood could say so. Listen early. One small correction might prevent a crash. I shall be near, should you need me.",
      love: "Mark my words. One of you may want more and the other may need space. It could come up today in a sideways way. Saying it plainly will feel better than guessing. A true heart will not make you guess forever.",
      work: "Your work and your life may compete for the same hours today. Something will have to give. The choice you make could set the tone for the month. Even the finest knights lose a round.",
      money: "You may swing between holding tight and letting everything go. Today could show you what set it off. Once you see it, it gets easier to stop. Keep your purse close, and your wits closer.",
      friends: "Listen well. Two parts of your social world might clash. You do not have to fix it. Spend time with each on their own and it may ease. Be kind first. It costs you little."
    }
  },
  year: "This may be a year of healing. Slowly, the parts of your life that fought one another could make peace. Someone calm may come close to you, and you may find a pace that is truly your own.",
  todo: "Choose the middle way in one thing today."
},
{
  name: "The Devil",
  upright: {
    keywords: "Temptation, habits, what has a hold on you",
    book: "Ravage, violence, vehemence, extraordinary efforts, force, fatality; that which is predestined but is not for this reason evil.",
    meaning: "In the old picture, the chains hang loose enough to slip off. The Devil points to habits and temptations you could walk away from, once you see them.",
    impact: {
      day: "Something tempting may find you today, and it will know your weak spot. You could feel the pull quite strongly. If you wait an hour, it may lose its hold. Breathe, my dear, and begin again.",
      love: "Here is what I see. An intense connection may draw you in. It could feel impossible to resist. Ask yourself how you feel after you see them, because that is where the truth is. Hold your head high, my dear.",
      work: "Unless I am mistaken, you may notice what is truly been keeping you stuck, and it might be a comfort you have grown used to. Seeing it is half the way out. Keep your dignity, and the rest will follow.",
      money: "A want could dress itself up as a need today. If you feel rushed, that is a sign. What is truly yours will still be there tomorrow. Let no one hurry your hand.",
      friends: "This much I can tell you. You might be drawn into talk that feels good in the moment and heavy afterwards. Someone could be waiting to see what you will say. Choose carefully. A true friend will find the way back to you."
    }
  },
  reversed: {
    keywords: "Breaking free, facing a habit, pettiness",
    book: "Evil fatality, weakness, pettiness, blindness.",
    meaning: "When he falls reversed, my old book speaks of weakness and blindness. Many readers of today see the chains loosening: you have seen the habit for what it is, and you can begin to leave it.",
    impact: {
      day: "Something that had a hold on you may start to let go. You might reach for it out of habit and find you do not want it. Remember that feeling. You are readier than you know.",
      love: "I see that you may finally see a pattern for what it is. The person might even reach out today, as if they sensed it. You will have more strength than last time. I would give much to see your face when it happens.",
      work: "Mark my words. A petty tension could tempt you to answer back. If you leave it alone, you may watch it fall apart by itself before the week is over. Good work has a way of being seen.",
      money: "Be ready, for you may break a spending habit today without much of a fight. It could be one small no. It proves to you that you can do the next one. Let it serve you, and never rule you.",
      friends: "You might step away from a circle or a chat that drains you. There could be a strange silence at first, and then real relief. Tell them so while you can."
    }
  },
  year: "This year may bring you face to face with something that has held you too long. A desire, a habit or a person could tempt you more than once. When you walk away at last, you may feel freer than you have in years.",
  todo: "Notice what pulls at you today, and wait an hour before you follow it."
},
{
  name: "The Tower",
  upright: {
    keywords: "Sudden change, truth, rebuilding",
    book: "Misery, distress, indigence, adversity, calamity, disgrace, deception, ruin. It is a card in particular of unforeseen catastrophe.",
    meaning: "Lightning strikes the Tower, and all that was unsteady comes down. It is a sudden change that shows you what was never solid, so that you may build it better.",
    impact: {
      day: "Listen well. Something may shift suddenly today and shake your plans. It could be news, a change, or a truth said out loud. Breathe first. What is still standing afterwards is what you can trust.",
      love: "A hidden truth may come out, and it could change how you see someone. It might hurt. You may also feel oddly free, because now you know.",
      work: "Here is what I see. A plan may collapse without warning. In the middle of the mess you could spot a better way to build it. Keep a copy of anything that matters today.",
      money: "An unexpected expense could appear. It will not break you, but it may show you where you need a cushion. Start a small one as soon as you can.",
      friends: "This much I can tell you. Words that have been held back could come out between friends. It may feel like an ending. It might turn out to be the first honest talk you have had."
    }
  },
  reversed: {
    keywords: "A softer shake-up, delaying the inevitable",
    book: "According to one account, the same in a lesser degree; also oppression, imprisonment, tyranny.",
    meaning: "When it falls reversed, the storm is smaller, or you have been holding it off. Mend the crack now, before you lose the wall.",
    impact: {
      day: "I would not be surprised if you were to feel something is about to give. You still have time to act. A small repair today could spare you a much bigger one. Be gentle with yourself. I ask it of you.",
      love: "You both may be walking around the same unspoken thing. One of you could finally say it today. The fear of it is worse than the talk will be. Guard your heart, but do not lock it away.",
      work: "Mark my words. A warning sign you noticed earlier may appear again. This time, say something. People may be grateful you spoke before it was too late. No crown was ever won in a single day.",
      money: "Money may be slipping out through a crack you have half noticed. Today it could become clear where. Close it and you will feel steadier within weeks. Gold comes and goes. You remain.",
      friends: "Listen well. A strained friendship might be held together by silence. Something small could bring it up today. If you stay soft, it may mend and not break. Do not let pride stand guard at the door."
    }
  },
  year: "A sudden change may come this year and move things you thought were fixed forever. It could unsettle you when it happens. What you build afterwards may be the most honest thing you have ever made.",
  todo: "Look after one weak spot before it becomes a problem."
},
{
  name: "The Star",
  upright: {
    keywords: "Hope, healing, calm after the storm",
    book: "Loss, theft, privation, abandonment; another reading says, hope and bright prospects.",
    meaning: "The Star comes just after the Tower, and there lies her meaning. She is hope, healing, and the quiet certainty that all will be well.",
    impact: {
      day: "A quiet sign may come today that things are turning around. It could be a song, a sentence, or a feeling that arrives out of nowhere. You will know it was meant for you.",
      love: "Here is what I see. Your heart may feel lighter than it has in months. Someone gentle could be moving closer, slowly, so as not to scare you. Let them.",
      work: "Something you had almost stopped hoping for may stir again. A reply, a chance, a small yes. Say your real dream out loud and someone may offer to help.",
      money: "This much I can tell you. The hard stretch may be starting to ease. A bit of good news could reach you, not huge, but enough to let you plan again.",
      friends: "Something tells me you may find out that you have been someone's comfort without knowing it. What they tell you could stay with you for a long time."
    }
  },
  reversed: {
    keywords: "Low hope, doubt, burnout",
    book: "Arrogance, haughtiness, impotence.",
    meaning: "When she falls reversed, her light is still there, yet you struggle to see it. Sorrow or pride may stand in the way. Rest, and look up again.",
    impact: {
      day: "You may feel far from your own hope today. It is tiredness, and it will pass. Something kind could reach you before you sleep. It shall pass, as every storm over my castle has.",
      love: "As I read it, you may doubt that love is coming, right as something is quietly shifting. Do not close the door out of one bad evening. You are worthy of a love that is certain.",
      work: "What you love doing might feel empty today. Step back for a little while. A small moment, perhaps seeing someone else's joy in it, could bring it back. Steady hands, my dear. You shall manage it.",
      money: "Mark my words. Progress may feel too slow to matter. When you look back over a few months, you might be surprised. You are further along than it seems today. Read twice, and sign once.",
      friends: "Someone's perfect-looking life may leave you feeling behind. A conversation could show you what is under it, and you may end up comforting them. You will always have a friend in me."
    }
  },
  year: "Hope may return to you this year, quietly, and then all at once. Old wounds could close. A wish you ceased to speak of may come back to you, with kind hands ready to help it along.",
  todo: "Write down one wish and keep it somewhere close."
},
{
  name: "The Moon",
  upright: {
    keywords: "Confusion, dreams, overthinking",
    book: "Hidden enemies, danger, calumny, darkness, terror, deception, occult forces, error.",
    meaning: "By moonlight, everything looks a little strange. The Moon says that matters are not yet clear, and that your fears may be painting what you cannot see.",
    impact: {
      day: "Listen well. Not everything will be clear today. You may get a strange dream, a half-finished message, or a feeling you cannot place. Wait for daylight before you decide what it means. Take heart. Tomorrow is another page.",
      love: "I suspect that someone may be sending mixed signals because they are confused themselves. You could learn more by watching for a few days than by asking tonight. Whatever comes, you are not less for it.",
      work: "The signs are clear to me. You may be given unclear instructions, or half the story. Something is not being said. Write things down and ask once more before you go ahead. Your worth is not measured by one hard day.",
      money: "Something about an offer may be hidden in plain sight. If the details feel blurry, they probably are. The full picture could come within days. A calm mind is worth more than gold.",
      friends: "I have a feeling that you may think a friend is upset with you. It is more likely something they are facing alone. A gentle check-in could bring the truth out. Give it time, and leave the door unbarred."
    }
  },
  reversed: {
    keywords: "Fog lifting, truth surfacing, mixed signals fading",
    book: "Instability, inconstancy, silence, lesser degrees of deception and error.",
    meaning: "When it falls reversed, the mist begins to lift. Something hidden may come into view, and fears look smaller by daylight.",
    impact: {
      day: "Here is what I see. A worry that has followed you may shrink this day. Something you find out could show you it was never as big as it looked at night. I should like to hear of it when evening comes.",
      love: "The confusion between you and someone may start to clear. They might finally say what they mean. Whatever it is, you will sleep better knowing. A sincere heart is worth more than any crown.",
      work: "This much I can tell you. A muddle that has been slowing you down may suddenly make sense. It could be one missing detail. After that, things should move quickly. Take pride in it. You have earned it.",
      money: "Hear me, my dear. You may discover where something went wrong with your money. It might be a small error or a forgotten charge. Fixing it could bring real relief. You have managed more than you think.",
      friends: "A misunderstanding may come to light, and you will both see how it began. There could be an apology. Accept it, and the warmth may come back quickly. Raise a cup to them, and to yourself."
    }
  },
  year: "This may be a year of mystery. Not all will be as it seems, and you could learn a secret that explains a great deal. Your dreams and instincts may be unusually strong, so heed whatever returns to you again and again.",
  todo: "Before you react today, ask what you know for certain."
},
{
  name: "The Sun",
  upright: {
    keywords: "Joy, success, good energy",
    book: "Material happiness, fortunate marriage, contentment.",
    meaning: "The Sun is the happiest card in all the deck. It is warmth, triumph, and the joy of being wholly yourself with nothing to hide.",
    impact: {
      day: "Mark my words. Something bright may be waiting for you today. It could be good news, a warm welcome, or a moment when everything feels exactly right. Let yourself be happy without looking for the catch. Trust yourself in it.",
      love: "There is someone who may be completely open about how they feel. You could see it on their face before they say it. If you are single, you may be noticed more than usual. Do not hide that smile from the world.",
      work: "Your work may be recognized today, perhaps in front of others. It could lead to something bigger. Stand there and let it be yours. Stand tall when the moment comes.",
      money: "Listen well. Good news about money may be near. It could be something approved, received, or finally going your way. Mark it with something small. Be wise with it, and be glad.",
      friends: "An ordinary day with friends could turn into one you all talk about for years. Someone may say something that makes you realize how lucky you are. Keep such people close. They are rare."
    }
  },
  reversed: {
    keywords: "Joy on a dimmer, small wins",
    book: "The same in a lesser sense.",
    meaning: "When it falls reversed, it is a happy card still, only a little dimmer. The joy is there, though you may have to look for it.",
    impact: {
      day: "Here is what I see. Joy may come quietly today and be easy to miss. Look for it in something small. By night you may realize it was a better day than it seemed.",
      love: "Things may be warm between you, only less loud than before. A simple moment could remind you why you chose each other, or what you are waiting for.",
      work: "It seems to me that you may do something well and hear nothing about it. Someone did notice. It might come back to you in a way you do not expect.",
      money: "This much I can tell you. A small gain could come your way, less than you hoped but right on time. Take it as a sign you are on the right path.",
      friends: "A big plan may shrink into something smaller, and that could be the better version. You might get a real talk you would not have had in a crowd."
    }
  },
  year: "This could be one of your golden years. Triumph, warmth and love may come more easily, and people could be drawn to your light. There may be one day in particular that you will treasure for the rest of your life.",
  todo: "Spend a few minutes in the sunlight and let yourself enjoy it."
},
{
  name: "Judgement",
  upright: {
    keywords: "Wake-up calls, second chances, honesty",
    book: "Change of position, renewal, outcome. Another account specifies total loss through lawsuit.",
    meaning: "A trumpet sounds, and everyone rises. Judgement calls you to wake: look back honestly, forgive yourself, and answer what is calling you.",
    impact: {
      day: "I foresee that you may feel called to something this day, as if a voice inside has grown louder. A chance to begin again could come with it. Answer before you talk yourself out of it. The day is yours, my dear. Take it.",
      love: "Unless I am mistaken, someone may return with a second chance, or you may give one to yourself. Look honestly at what is changed. You will feel whether it is truly different. Let your heart answer before your fears do.",
      work: "Mark my words. A result or a verdict may arrive. It could confirm what you already felt about where you belong. Let it guide your next step. I should trust you with a kingdom.",
      money: "The cards tell me you may look back at your choices and finally understand them. Something could close this day, and it leaves you free to start clean. A treasury is filled one coin at a time.",
      friends: "An apology may come, or you may be the one to give it. Something that has been heavy for a long time could become light in a few minutes. A loyal friend is worth more than an army."
    }
  },
  reversed: {
    keywords: "Self-criticism, putting off a decision",
    book: "Weakness, pusillanimity, simplicity; also deliberation, decision, sentence.",
    meaning: "When it falls reversed, you hear the call and turn away from it. You may be judging yourself too harshly. Be gentler, and then decide.",
    impact: {
      day: "You may be hard on yourself about something others have long forgotten. Someone could say a kind thing today that shows you how they truly see you. You need not carry it alone.",
      love: "Unless I am mistaken, you may keep putting off a decision about someone, hoping it will make itself. Something today could make your real answer obvious. Do not beg for what should be freely given.",
      work: "I see that you may already know what to do and still be waiting. A small deadline or a direct question could push you. Your first answer may be the right one. Rest tonight, and return to it with clear eyes.",
      money: "Listen well. Guilt about an old choice with money might surface. You have already learned from it. What you do this week could matter much more. Patience, my dear. Fortunes do turn.",
      friends: "Be ready, for you may think about someone you owe a few words to. If they cross your mind this day, take it as the moment. They could be thinking of you too. Speak plainly, and speak gently."
    }
  },
  year: "Something may call to you this year, and you will find it hard to ignore. A second chance could appear, in love, in work, or within yourself. You may forgive something old, and feel the whole year change after it.",
  todo: "Answer the thought that keeps coming back to you."
},
{
  name: "The World",
  upright: {
    keywords: "Completion, celebration, coming full circle",
    book: "Assured success, recompense, voyage, route, emigration, flight, change of place.",
    meaning: "The World is the last card of the great journey. Something is complete, you have grown, and you have earned your celebration before the next road begins.",
    impact: {
      day: "Something you have carried for a long time may finally come full circle today. You could feel it in a quiet moment, like a door closing gently behind you. Another is already open.",
      love: "I would not be surprised if you were to feel complete just as you are, and someone could be drawn to exactly that. If you are together, you might reach a milestone without even planning it.",
      work: "Here is what I see. A long effort may reach its finish. You could get the final yes or the last piece. Rest before you accept what comes next, because something will.",
      money: "A goal may be met, or you will be close enough to touch it. News connected with travel or a new place could follow.",
      friends: "This much I can tell you. People from different parts of your life may come together. Look around when it happens. You could feel, very clearly, that you belong."
    }
  },
  reversed: {
    keywords: "Nearly there, loose ends, feeling stuck",
    book: "Inertia, fixity, stagnation, permanence.",
    meaning: "When it falls reversed, you are nearly at the gate, yet something holds you back. Tie the last loose thread, so that you may truly move on.",
    impact: {
      day: "Something tells me you may be one step from finishing something, and find yourself hesitating. Something about ending it scares you. Take the step and you will feel the shift. Go softly, and all will be well.",
      love: "Something unfinished may still sit between you and a person from before. A chance for closure could appear. After that, you will be free to look ahead. Be patient with your own heart, too.",
      work: "Mark my words. A final detail may hold things up today. It will be vexing and small. Handle it yourself and it could be done by night. Do not let it shake your faith in yourself.",
      money: "You may be so close to a goal that you are tempted to relax. Hold on a little longer. The last stretch could go faster than you expect. Keep your purse close, and your wits closer.",
      friends: "A friendship may have a loose thread, something never said. The right moment could come today. It might take only a sentence. Be kind first. It costs you little."
    }
  },
  year: "A long journey may reach its end this year. Something you have worked and waited for could be complete at last, and travel or a new home may be part of it. You may stand there one day and think: so this is what it was all for.",
  todo: "Finish one thing completely, then take a moment to feel it."
}
];
