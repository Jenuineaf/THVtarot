// The words for all 22 major arcana cards. Edit any text here, save, and refresh the page.
// "book" is the wording in A. E. Waite's Key to the Tarot (public domain, Project Gutenberg eBook 43548).
// "meaning" is the same idea in plain words. "impact" is what might happen, for each topic.
const CARDS = [
{
  name: "The Fool",
  upright: {
    keywords: "New starts, leaps of faith, zero plan",
    book: "Folly, mania, extravagance, intoxication, delirium, frenzy, bewrayment.",
    meaning: "The Fool is the very first card: someone happily stepping off a cliff with one tiny bag. It's about beginning before you feel ready, and trusting you'll learn on the way.",
    impact: {
      day: "An invitation or idea may reach you out of nowhere today, and it could pull you somewhere you didn't plan to go. You'll feel a little nervous. Go anyway, that's where the good part starts.",
      love: "Someone could catch your attention in a completely ordinary moment. It may feel light, almost like nothing, but you'll think about it again tonight. Let it unfold without naming it yet.",
      work: "You may be handed something you've never done before. It'll feel too big for the first hour, then it starts to make sense. Someone will notice how fast you pick it up.",
      money: "A new way to earn could cross your path, maybe through a passing comment. It won't look serious at first. Listen, ask questions, and don't put money in today.",
      friends: "You might meet someone today who feels strangely easy to talk to. What starts as small talk could turn into a real friendship over the next few months."
    }
  },
  reversed: {
    keywords: "Carelessness, bad timing, holding back",
    book: "Negligence, absence, distribution, carelessness, apathy, nullity, vanity.",
    meaning: "Flipped over, the leap is either reckless or never happens. Check what you're rushing into, or what you're too scared to begin.",
    impact: {
      day: "A sudden urge may push you to act fast today, and you'd likely regret the speed more than the choice. Something you've overlooked shows itself by evening. Wait for it.",
      love: "Feelings could rush ahead of the facts. Someone may seem very keen, then go quiet. Keep your footing until their actions catch up with their words.",
      work: "A small detail could slip past you today and come back later. If something feels too easy, look at it once more before you hand it over.",
      money: "You may be tempted by something on impulse, and the excitement will probably fade by tomorrow. An unexpected cost could follow, so keep a little aside.",
      friends: "A plan with a friend might fall apart at the last minute. It isn't about you. The evening that replaces it could turn out to be the one you needed."
    }
  },
  year: "This could be the year you begin again. A new place, new people or a new path may open sooner than you expect, and you won't feel ready. Around the middle of the year you may look back and realize the scariest yes was the right one.",
  todo: "Say yes to one thing that makes you a little nervous."
},
{
  name: "The Magician",
  upright: {
    keywords: "Skill, focus, making it happen",
    book: "Skill, diplomacy, address, subtlety; sickness, pain, loss, disaster, snares of enemies; self-confidence, will; the Querent, if male.",
    meaning: "The Magician has every tool laid out on the table already. This card says you have what you need, and the magic part is actually using it.",
    impact: {
      day: "Things may start answering to you today. You think of someone and they appear, you ask and the door opens. Decide early what you want, because the day seems to be listening.",
      love: "Someone may be more drawn to you today than they let on. Watch for a look that lasts a second too long. If you speak first, you'll likely get a real answer.",
      work: "A skill you take for granted could put you in the spotlight. Someone may ask how you did it, and that conversation could lead further than you expect.",
      money: "An idea you've been carrying could show its first sign of being worth something. Someone might ask for exactly what you can do. Name a fair price and don't shrink it.",
      friends: "You may be the one who brings two people together today, and something good grows from it. They might not thank you now, but they'll remember who started it."
    }
  },
  reversed: {
    keywords: "Scattered energy, tricks, unused talent",
    book: "Physician, Magus, mental disease, disgrace, disquiet.",
    meaning: "Reversed, the tools are there but the focus isn't. It can also mean someone's being slippery, so watch for smooth talk.",
    impact: {
      day: "Your attention may scatter today and leave you feeling like nothing got done. One quiet hour in the afternoon could turn it around. Protect that hour.",
      love: "Someone's words may be lovelier than their intentions. You'll sense a small gap between what they say and what they do. Trust the gap.",
      work: "Someone may take a shortcut today and hope you won't notice, or your own plan might need better footing. Check the details before you put your name to it.",
      money: "An offer could sound perfect and leave out one important thing. Ask the question that feels awkward. The answer will tell you everything.",
      friends: "You may hear two versions of the same story from two friends. Someone's leaving a part out. Stay kind, stay neutral, and wait for the rest."
    }
  },
  year: "This year may put real power in your hands. An idea you've kept to yourself could become something others can see. Someone may arrive with the exact help you need, right when you start.",
  todo: "Choose one wish and take the first real step toward it."
},
{
  name: "The High Priestess",
  upright: {
    keywords: "Intuition, secrets, quiet knowing",
    book: "Secrets, mystery, the future as yet unrevealed; the woman who interests the Querent, if male; the Querent herself, if female; silence, tenacity; mystery, wisdom, science.",
    meaning: "The High Priestess sits between two pillars guarding what isn't being said out loud. She means trust your gut, and listen more than you talk.",
    impact: {
      day: "You might sense something before it happens today, like who's calling or how a talk will end. Follow that feeling. By night you may find out why it was there.",
      love: "Someone may be hiding how much they feel. You'll notice it in what they avoid saying. Don't press them, because they're close to telling you on their own.",
      work: "Information may reach you quietly today, something you weren't meant to hear yet. Keep it to yourself. It gives you time to prepare.",
      money: "Something about a payment or an offer may feel off, even if you can't explain it. Give it a day. A detail could surface that changes your mind.",
      friends: "A friend may trust you with something they've told no one else. The way you hold it could deepen this friendship for years."
    }
  },
  reversed: {
    keywords: "Ignored gut feelings, surface-level answers",
    book: "Passion, moral or physical ardor, conceit, surface knowledge.",
    meaning: "Reversed, you're drowning out your own instincts or settling for the shallow version of the story. Get quiet and look again.",
    impact: {
      day: "You may talk yourself out of a feeling that turns out to be right. If the same thought returns three times today, take it seriously.",
      love: "A truth that's been under the surface may start to show. It might come through a slip of the tongue or an old message. Stay calm and let them explain.",
      work: "You could be missing part of the picture today. Someone knows more than they've said. One direct question may save you a lot of work.",
      money: "There may be a cost you haven't been told about. Look again at something you agreed to a while ago. It'll be easier to fix now than next month.",
      friends: "Something you said in confidence might travel further than you wanted. It'll settle, but you'll see clearly who's safe to tell."
    }
  },
  year: "This may be a quieter year, and a deep one. Something hidden could be revealed to you, slowly, through dreams, timing and small signs. You may come to trust your instincts in a way you never have.",
  todo: "Sit in silence for five minutes and notice the first thought that comes."
},
{
  name: "The Empress",
  upright: {
    keywords: "Care, comfort, growth, beauty",
    book: "Fruitfulness, action, initiative, length of days; the unknown, clandestine; also difficulty, doubt, ignorance.",
    meaning: "The Empress is abundance in human form: good food, soft blankets, things growing. She's about nurturing, and that includes nurturing yourself.",
    impact: {
      day: "Today may feel softer than you expected. Something beautiful could stop you for a moment, and you'll realize you've been rushing past your own life. Slow down when it happens.",
      love: "Someone may take care of you today in a small way that means more than they know. If you're single, warmth could come from a person you've only seen as a friend.",
      work: "Something you've worked on patiently could show its first real growth. It might be praise, a result, or just the feeling that it's finally coming together.",
      money: "Comfort may flow your way, perhaps a gift, a treat or a bit of extra coming in. Enjoy it without guilt. More tends to follow when you don't clutch it.",
      friends: "A friend could need your warmth today, and they may not ask directly. A short visit or call from you might change their whole week."
    }
  },
  reversed: {
    keywords: "Running on empty, untangling, indecision",
    book: "Light, truth, the unravelling of involved matters, public rejoicings; according to another reading, vacillation.",
    meaning: "Waite's reversal is surprisingly sunny: tangled things come loose. Many modern readers add a warning about caring for everyone except yourself.",
    impact: {
      day: "You may feel drained by midday and not know why. It's everything you've carried for other people. Something could be cancelled, and it'll come as a relief.",
      love: "You might notice you're giving more than you're getting. A quiet moment today could make that very clear. Say it softly before it turns into distance.",
      work: "A tangled problem may loosen today, almost by itself. Someone gives you the missing piece without realizing it. Be ready to write it down.",
      money: "You may be asked to cover something for someone again. Before you say yes, check how it leaves you. A kind no could change the pattern.",
      friends: "Someone may lean on you harder than usual. You can love them and still step back. When you do, they might find strength they didn't know they had."
    }
  },
  year: "Things you've cared for may start to bloom this year. Love, creativity or a new beginning at home could all be part of it. You may be surprised by how much comes to you once you stop chasing.",
  todo: "Do one gentle thing for yourself, slowly."
},
{
  name: "The Emperor",
  upright: {
    keywords: "Structure, boundaries, being in charge",
    book: "Stability, power, protection, realization; a great person; aid, reason, conviction; also authority and will.",
    meaning: "The Emperor sits on a solid throne because he built it. This card is about order, rules that protect you, and taking responsibility.",
    impact: {
      day: "You may be asked to take charge of something today, and people will follow more easily than you expect. One firm decision could settle what's been unsettled for weeks.",
      love: "Someone steady may show you they're serious, through something practical and not through sweet words. Notice who turns up when they said they would.",
      work: "A person with authority may be watching how you handle things today. Stay composed. It could come back to you as more trust, or a bigger role.",
      money: "A money matter that's been hanging could finally get settled. You may feel the ground firm up under you. It's a good day to set a rule you'll keep.",
      friends: "Your friends may look to you when a plan starts falling apart. Your calm could be what saves the day, and someone will quietly admire you for it."
    }
  },
  reversed: {
    keywords: "Control issues, immaturity, softening up",
    book: "Benevolence, compassion, credit; also confusion to enemies, obstruction, immaturity.",
    meaning: "Reversed, control slips or gets too tight. The better side of it is kindness: leading without having to win everything.",
    impact: {
      day: "Something may refuse to go your way today no matter how hard you push. By evening you may see that the other way was better. Let your grip loosen.",
      love: "A small power struggle could surface over something minor. It isn't really about that thing. The one who softens first will probably end up closer.",
      work: "Someone above you might be difficult today. Their mood has little to do with you. Keep your work clean and it'll blow over sooner than you think.",
      money: "A plan you made for your money may crack under real life. Don't drop it. A small adjustment today could make it something you can live with.",
      friends: "A friend may push back when you try to help. Give them room. They could return in a few days and tell you that you were right."
    }
  },
  year: "This could be the year you build something that lasts. You may step into a bigger role, set firmer limits, and find people relying on your word. By the end, life may feel far more solid under your feet.",
  todo: "Make one decision you've been postponing, and stand by it."
},
{
  name: "The Hierophant",
  upright: {
    keywords: "Tradition, teachers, learning the rules",
    book: "Marriage, alliance, captivity, servitude; by another account, mercy and goodness; inspiration; the man to whom the Querent has recourse.",
    meaning: "The Hierophant holds the keys to knowledge that's been handed down. He points to mentors, rituals, and learning from people who've done it before.",
    impact: {
      day: "Advice may find you today from somewhere unexpected, like an older person, a page you open at random, or something you overhear. It'll fit your situation a little too well.",
      love: "Something may shift toward commitment. It could be a serious talk, a meeting with someone important to them, or a sudden certainty in you.",
      work: "A mentor could step into the picture. It may begin as one conversation, but this person could open a door you didn't know was there.",
      money: "An older, wiser voice may steer you right about money today. It won't sound exciting. A year from now you may be very glad you listened.",
      friends: "A gathering or an old tradition could bring you back to people you've missed. Something said there might stay with you for a long time."
    }
  },
  reversed: {
    keywords: "Breaking the mold, being too nice",
    book: "Society, good understanding, concord, over-kindness, weakness.",
    meaning: "Reversed, the usual rules may not fit you. It also warns about over-kindness, when you go along just to keep the peace.",
    impact: {
      day: "You may feel that a rule you've lived by no longer fits. A moment today could show you why. You don't have to break it yet, just notice.",
      love: "Other people's expectations might press on your heart today. Someone could ask a question you're not ready for. You're allowed to leave it unanswered.",
      work: "You may see a better way than the one you've been taught. The first reaction could be silence. Give it a day and someone may come around.",
      money: "Someone may count on your kindness when it comes to money. If your stomach tightens when they ask, that's your answer.",
      friends: "You could find yourself agreeing just to keep the peace. A small honest sentence may surprise everyone, and they'll respect you more for it."
    }
  },
  year: "A teacher, a commitment or a tradition may shape this year. Someone older or wiser could change your direction with a few words. You may also make a promise that means a great deal to you.",
  todo: "Ask someone you respect for their advice, and really listen."
},
{
  name: "The Lovers",
  upright: {
    keywords: "Connection, choices, honesty",
    book: "Attraction, love, beauty, trials overcome.",
    meaning: "The Lovers is about real connection, and also about choosing. It asks whether what you're picking matches what you actually value.",
    impact: {
      day: "Two paths may open in front of you today, and both could look good. Your body will know first. Notice which one makes you breathe easier.",
      love: "Something real may pass between you and someone today. It could be a confession, a look, or a silence that says enough. If you've been waiting for a sign, this could be it.",
      work: "A partnership may click into place. Someone's strengths fit exactly where yours stop, and together you might finish something neither could alone.",
      money: "A choice about money may turn into a choice about what matters to you. The option that feels right might cost a bit more now and give back later.",
      friends: "A friend might say something that shows how deeply they value you. It may catch you off guard. Let yourself take it in."
    }
  },
  reversed: {
    keywords: "Mismatch, mixed feelings, shaky choices",
    book: "Failure, foolish designs. Another account speaks of marriage frustrated and contrarieties of all kinds.",
    meaning: "Reversed, something's out of tune: two people wanting different things, or a choice that doesn't match your values.",
    impact: {
      day: "You may feel pulled in two directions, and someone might press you to decide. You don't have to today. Clarity could come tomorrow morning.",
      love: "A misunderstanding could open a small distance between you and someone you care about. One honest message before night may close it again.",
      work: "You and someone you work with may want different things from the same project. It surfaces today. Better now than later, when it would cost more.",
      money: "You may be tempted to spend to fill a feeling. Wait until the feeling passes, because it likely will by evening, and you'll be glad.",
      friends: "You may sense a friend drifting. Something's going on in their life that they haven't told you. Reach out without asking for an explanation."
    }
  },
  year: "Your heart may lead this year. An important relationship could begin, deepen or ask you for the truth. At some point you may have to choose between two paths, and the choice will show you who you've become.",
  todo: "Tell someone what they mean to you."
},
{
  name: "The Chariot",
  upright: {
    keywords: "Drive, willpower, moving forward",
    book: "Succor, providence; also war, triumph, presumption, vengeance, trouble.",
    meaning: "The Chariot charges ahead because the driver holds two opposite forces in line. It means victory through focus and self-control.",
    impact: {
      day: "Things could move quickly today. What's been stuck for weeks may shift in one afternoon, and you'll have to choose a direction fast. You'll choose well.",
      love: "Someone could make a clear move toward you, or you'll finally make yours. Either way, the waiting part may be over.",
      work: "You may win something today, like an argument, a yes, or a place you wanted. Hold your focus until the very end, because the last step matters most.",
      money: "A goal that felt far away might suddenly look close. One disciplined choice today could be the push that gets it there.",
      friends: "A spontaneous trip or outing could come up with friends. Say yes if you can. You may remember a moment from it for years."
    }
  },
  reversed: {
    keywords: "Lost direction, conflict, pushing too hard",
    book: "Riot, quarrel, dispute, litigation, defeat.",
    meaning: "Reversed, the two forces are pulling apart. You may be pushing hard in no clear direction, or picking fights that slow you down.",
    impact: {
      day: "You may keep running into delays today: a late reply, a wrong turn, a closed door. Something could be steering you away from the wrong place. Don't force it.",
      love: "A disagreement might flare up out of nothing. What you both want is to feel heard. If you pause first, the whole evening may change.",
      work: "Two people could pull you in opposite directions. Trying to please both will slow you down. Choose one path and tell them plainly.",
      money: "A plan for your money may stall. It's a pause, not an ending. Use it to find the thing that keeps throwing you off course.",
      friends: "Tension between friends could rise today, and they may want you on a side. Stay in the middle. It'll cool faster than anyone expects."
    }
  },
  year: "This may be a fast year, with movement, travel or a victory you've fought for. There could be a stretch when everything pulls in different directions. Hold your course through it, because the breakthrough may come right after.",
  todo: "Pick one direction today and take a clear step."
},
{
  name: "Strength",
  upright: {
    keywords: "Patience, courage, gentle power",
    book: "Power, energy, action, courage, magnanimity; also complete success and honors.",
    meaning: "In the classic picture, someone calmly closes a lion's mouth with bare hands. Strength is the quiet kind: patience, courage, keeping your cool.",
    impact: {
      day: "Someone may test your patience today, and your calm will surprise even you. Later you may learn they were going through something you couldn't see.",
      love: "A tender moment could come after something difficult. When you let your guard down, the other person may do the same for the first time.",
      work: "You may be closer to giving up than anyone knows. Something small will happen today that tells you to keep going. Watch for it.",
      money: "You could resist something you'd normally fall for, and feel a quiet kind of power. That strength may carry into bigger choices this month.",
      friends: "A friend may be harsh with you when they're really just afraid. If you stay gentle, the truth might come out before the day ends."
    }
  },
  reversed: {
    keywords: "Self-doubt, short temper, raw nerves",
    book: "Despotism, abuse of power, weakness, discord, sometimes even disgrace.",
    meaning: "Reversed, your confidence or your patience is thin. Self-doubt gets loud, or temper takes over. Be kind to yourself first.",
    impact: {
      day: "You may wake up doubting yourself for no clear reason. By afternoon, someone's words could remind you who you are. Hold on until then.",
      love: "Old insecurity may whisper that you're not enough for them. It's an old voice, and it isn't telling you about today. Ask for reassurance if you need it.",
      work: "Someone's comment might land harder than they meant. Take a breath before you answer. You could turn that moment entirely in your favor.",
      money: "You may slip on a promise you made yourself about money. It doesn't undo your progress. Tomorrow could be a stronger start than you think.",
      friends: "You might feel left out today over something small. There's probably an innocent reason, and you may hear it soon. Try not to build a story before then."
    }
  },
  year: "You may discover this year how strong you really are. Something could test you, more in patience than in force. The way you come through it might change how others see you, and how you see yourself.",
  todo: "When something tests you today, pause before you answer."
},
{
  name: "The Hermit",
  upright: {
    keywords: "Alone time, reflection, inner answers",
    book: "Prudence, circumspection; also and especially treason, dissimulation, roguery, corruption.",
    meaning: "The Hermit walks alone with a lantern, lighting only the next step. This card is about stepping back so you can hear yourself think.",
    impact: {
      day: "You may feel a pull to step away from everyone today. Follow it. In the quiet, an answer you've been chasing could simply arrive.",
      love: "You may realize something important about what you need from love, and it'll come while you're alone. It could change what you say yes to next.",
      work: "Working alone today, you might find the thing everyone else has missed. Keep it close until you're sure. Then share it with one person you trust.",
      money: "You may see your money clearly for the first time in a while. Something you thought you needed could lose its shine. That's a kind of freedom.",
      friends: "You might want distance from people today, and the right ones will understand. One of them may send you a short message that says exactly that."
    }
  },
  reversed: {
    keywords: "Isolation, hiding, too much caution",
    book: "Concealment, disguise, policy, fear, unreasoned caution.",
    meaning: "Reversed, alone time has turned into hiding. Fear may be dressed up as being careful, so let someone in.",
    impact: {
      day: "Being alone may start to feel heavy today. Someone could reach out at just the right moment. Let them in, even if it's only for a few minutes.",
      love: "You may be holding someone at arm's length without meaning to. They've noticed. A small sign from you today could mean a lot to them.",
      work: "You've been carrying a problem by yourself for too long. If you mention it today, the person who can help may be closer than you think.",
      money: "You might be avoiding something about your money. When you finally look, it'll probably be smaller than the fear was.",
      friends: "A friend may think you've pulled away on purpose. They could be waiting for you to go first. One line from you may bring everything back."
    }
  },
  year: "This year may draw you inward. You could spend more time alone and find it healing. An answer you've searched for in other people may finally come from you, probably in the quieter months.",
  todo: "Take a short walk alone and let your mind wander."
},
{
  name: "Wheel of Fortune",
  upright: {
    keywords: "Luck, change, turning points",
    book: "Destiny, fortune, success, elevation, luck, felicity.",
    meaning: "The Wheel keeps spinning, so nobody stays at the top or the bottom forever. It signals a shift, and usually one you didn't schedule.",
    impact: {
      day: "A lucky turn could show up today, and it may look like an accident. A missed bus, a wrong number, a change of seat. Pay attention to what happens right after.",
      love: "Someone may come back into your thoughts, and then into your day. The timing will feel strange. There could be a reason you're crossing paths now.",
      work: "Something may change without warning, like a new person, a new task, or a sudden opening. It could unsettle you at first, then place you somewhere better.",
      money: "Your luck with money may be turning. A small amount could return to you, or something might cost less than you feared. Take it as the start of a better stretch.",
      friends: "Someone from an old chapter of your life could reach out today. It may feel like no time has passed. One of you has something to say that's been waiting."
    }
  },
  reversed: {
    keywords: "Resisting change, delays, too much at once",
    book: "Increase, abundance, superfluity.",
    meaning: "Waite's reversal is still generous: increase, even excess. Many modern readers see it as a rough patch, or fighting a change that's coming anyway.",
    impact: {
      day: "The day may start against you, with one small thing after another. Hold steady. Around evening the feeling could lift, and something kind may close the day.",
      love: "You might be fighting a change that has already begun. Something about the two of you is different now. It could be better, if you let it move.",
      work: "Too much could arrive at once today. One of those things will matter far more than the rest. You'll know which one by how it makes you feel.",
      money: "Plenty may be coming in and going out at the same speed. Something could slip through unnoticed today. Take one slow look before night.",
      friends: "A plan could change several times and leave everyone annoyed. The version you end up with may bring someone unexpected along."
    }
  },
  year: "A turning point may be waiting in this year. One chance meeting or sudden change could set off a whole chain of events. Some of it will be out of your hands, and it may carry you somewhere better than you'd planned.",
  todo: "Follow one coincidence today and see where it leads."
},
{
  name: "Justice",
  upright: {
    keywords: "Fairness, truth, consequences",
    book: "Equity, rightness, probity, executive; triumph of the deserving side in law.",
    meaning: "Justice holds the scales level and looks straight at you. It's about honesty, fair decisions, and owning your part.",
    impact: {
      day: "Something you did a while ago may come back to you today, and if it was kind, you'll feel it. The balance you've been waiting for could finally tip your way.",
      love: "An honest conversation may be close. It could begin with one of you admitting something small. If you both stay fair, you'll come out closer.",
      work: "A decision that affects you may be made today. Things look likely to be fair. If you're asked for your side, tell it simply and leave nothing out.",
      money: "Something owed may finally be settled, whether it's yours to pay or yours to receive. You may feel lighter than the amount explains.",
      friends: "You could learn the other side of an old story today. It might change how you see a friend, and maybe how you see your own part in it."
    }
  },
  reversed: {
    keywords: "Unfairness, bias, dodging the truth",
    book: "Law in all its departments, legal complications, bigotry, bias, excessive severity.",
    meaning: "Reversed, the scales are tipped. Something's unfair, someone's biased, or there's a truth being avoided, possibly by you.",
    impact: {
      day: "You may be judged a little unfairly today. Don't rush to defend yourself. The truth could come out through someone else, and it'll weigh more that way.",
      love: "Someone may avoid admitting something they already know. You'll see it in their eyes. Give them one open door, then let them choose.",
      work: "Credit may go to the wrong person today. Stay composed and keep your record. The right people could find out sooner than you think.",
      money: "A number may not add up. It might be a mistake and not a trick, but it's yours to catch. Look today, because later it'll be harder to fix.",
      friends: "You may be asked to take a side before you know everything. Hold back. A missing piece could reach you within days and change your answer."
    }
  },
  year: "Things may be set right this year. A decision, an agreement or an honest conversation could settle something that's weighed on you. What you've given may come back to you, almost exactly in measure.",
  todo: "Put one thing right, even if it's small."
},
{
  name: "The Hanged Man",
  upright: {
    keywords: "Pausing, letting go, a new angle",
    book: "Wisdom, circumspection, discernment, trials, sacrifice, intuition, divination, prophecy.",
    meaning: "The Hanged Man is upside down on purpose, and he's totally calm. The card means pause, stop forcing it, and look at things from another angle.",
    impact: {
      day: "Something may be delayed today, and you'll be frustrated until you see what the delay saved you from. Use the pause. You could notice something you'd have walked right past.",
      love: "You may suddenly see someone from a new angle. A small thing they do could explain what's confused you for weeks.",
      work: "An answer may refuse to come while you're chasing it. The moment you stop, it could appear, perhaps while you're doing something completely different.",
      money: "Waiting may work in your favor. Something you wanted could become easier to get, or you'll realize you never really wanted it.",
      friends: "A friend might see you more clearly than you see yourself today. What they say could sting, then stay, then help."
    }
  },
  reversed: {
    keywords: "Stalling, needless sacrifice, following the crowd",
    book: "Selfishness, the crowd, body politic.",
    meaning: "Reversed, the pause has gone on too long, or you're giving things up for no real reason. Check whether you're just following the crowd.",
    impact: {
      day: "You may feel stuck in a place you've already outgrown. Something small could nudge you today. When it does, move, even if it's only one step.",
      love: "You might be giving something up for someone who doesn't know it. Today could bring a chance to say so. They may be more understanding than you fear.",
      work: "You could be waiting for permission nobody's going to give. If you start today, help may show up once you're already moving.",
      money: "You may be drawn in by what everyone else is choosing. A quiet doubt will show up. It's probably protecting you.",
      friends: "You might go along with the group and feel strange about it later. Next time you could be the one to say it first, and find you weren't alone."
    }
  },
  year: "This year may ask you to wait, and the waiting will have a purpose. Something you want could be held back until you see it differently. When it finally moves, you may understand why it had to take so long.",
  todo: "Leave one question unanswered today and let it rest."
},
{
  name: "Death",
  upright: {
    keywords: "Endings, change, a fresh chapter",
    book: "End, mortality, destruction, corruption; also, for a man, the loss of a benefactor; for a woman, many contrarieties; for a maid, failure of marriage projects.",
    meaning: "Relax, it's almost never read as actual death. This card is one thing ending so the next can start, like clearing out a closet so there's room again.",
    impact: {
      day: "Something may come to a close today, softly or suddenly. You could feel sad and relieved in the same breath. What replaces it may already be on its way.",
      love: "A chapter in your heart may finally close. You might notice that a name doesn't hurt the way it used to. That's the space something new needs.",
      work: "A role, a project or a way of doing things may be ending. It could feel like losing ground. Within weeks you may see it as the thing that freed you.",
      money: "You may let go of an expense, a debt or a habit that's followed you for a long time. The change could feel small today and big by next season.",
      friends: "A friendship may be changing its shape. You could sense it in a conversation today. It doesn't have to be lost, it may just need to become something else."
    }
  },
  reversed: {
    keywords: "Clinging on, stagnation, fear of change",
    book: "Inertia, sleep, lethargy, petrifaction, somnambulism; hope destroyed.",
    meaning: "Reversed, the change is ready and you're holding the door shut. Things feel stuck because something old hasn't been let go yet.",
    impact: {
      day: "You may be holding on to something that's already gone. A sign of it could appear today, and it'll be hard to ignore. Be gentle with yourself when it does.",
      love: "You might keep returning to a memory in place of a person. Today something could show you the difference. It may ache, and then it may loosen.",
      work: "A stale situation could show no sign of moving, until you change one thing yourself. Try something different today and watch what follows.",
      money: "You may keep paying for something from an older version of your life. Today you could finally notice it. Letting it go might feel surprisingly good.",
      friends: "An old hurt between you and a friend may still be sitting there. A chance to let it go could arrive today, maybe through an ordinary message."
    }
  },
  year: "Something may end this year so that your life can change shape. It could be hard to let go at first. By the last months, you may barely recognize how heavy things used to be.",
  todo: "Let go of one thing you no longer need."
},
{
  name: "Temperance",
  upright: {
    keywords: "Balance, patience, the right mix",
    book: "Economy, moderation, frugality, management, accommodation.",
    meaning: "Temperance pours water between two cups without spilling. It's about moderation, blending things well, and taking your time.",
    impact: {
      day: "The day may find its own rhythm if you don't rush it. Two things that didn't fit before could suddenly work together. You'll feel calmer than you have in a while.",
      love: "Something between you and someone may settle into a gentle pace. No big moment, just the feeling that you can breathe around them. That's rarer than it sounds.",
      work: "Steady effort may pay off quietly today. Someone might mention that things run better when you're there. You're building more than you can see.",
      money: "Your money may start to feel balanced again. A small, sensible choice today could give you room for something you truly want later.",
      friends: "You could be the one who calms a tense situation. Two people may meet in the middle because of how you put things."
    }
  },
  reversed: {
    keywords: "Imbalance, excess, clashing interests",
    book: "Things connected with churches, religions, sects, the priesthood, sometimes even the priest who will marry the Querent; also disunion, unfortunate combinations, competing interests.",
    meaning: "Reversed, the mix is off. Too much of one thing, or two parts of life competing. Adjust the amounts before you throw anything out.",
    impact: {
      day: "Something may be taking too much of you, and today your body or mood could say so. Listen early. One small correction might prevent a crash.",
      love: "One of you may want more and the other may need space. It could come up today in a sideways way. Saying it plainly will feel better than guessing.",
      work: "Your work and your life may compete for the same hours today. Something will have to give. The choice you make could set the tone for the month.",
      money: "You may swing between holding tight and letting everything go. Today could show you what set it off. Once you see it, it gets easier to stop.",
      friends: "Two parts of your social world might clash. You don't have to fix it. Spend time with each on their own and it may ease."
    }
  },
  year: "This may be a healing year. Slowly, the parts of your life that fought each other could begin to agree. Someone calm may come close to you, and you may find a pace that finally feels like yours.",
  todo: "Choose the middle way in one thing today."
},
{
  name: "The Devil",
  upright: {
    keywords: "Temptation, habits, what has a hold on you",
    book: "Ravage, violence, vehemence, extraordinary efforts, force, fatality; that which is predestined but is not for this reason evil.",
    meaning: "In the classic picture, the chains are loose enough to slip off. The Devil points to habits and temptations you could walk away from once you notice them.",
    impact: {
      day: "Something tempting may find you today, and it'll know your weak spot. You could feel the pull quite strongly. If you wait an hour, it may lose its hold.",
      love: "An intense connection may draw you in. It could feel impossible to resist. Ask yourself how you feel after you see them, because that's where the truth is.",
      work: "You may notice what's really been keeping you stuck, and it might be a comfort you've grown used to. Seeing it is half the way out.",
      money: "A want could dress itself up as a need today. If you feel rushed, that's a sign. What's truly yours will still be there tomorrow.",
      friends: "You might be drawn into talk that feels good in the moment and heavy afterwards. Someone could be waiting to see what you'll say. Choose carefully."
    }
  },
  reversed: {
    keywords: "Breaking free, facing a habit, pettiness",
    book: "Evil fatality, weakness, pettiness, blindness.",
    meaning: "Waite reads the reversal as weakness and blindness. Many modern readers see chains loosening: you've spotted the habit and can start to leave it.",
    impact: {
      day: "Something that had a hold on you may start to let go. You might reach for it out of habit and find you don't want it. Remember that feeling.",
      love: "You may finally see a pattern for what it is. The person might even reach out today, as if they sensed it. You'll have more strength than last time.",
      work: "A petty tension could tempt you to answer back. If you leave it alone, you may watch it fall apart by itself before the week is over.",
      money: "You may break a spending habit today without much of a fight. It could be one small no. It proves to you that you can do the next one.",
      friends: "You might step away from a circle or a chat that drains you. There could be a strange silence at first, and then real relief."
    }
  },
  year: "This year may bring you face to face with something that's had a hold on you. A desire, a habit or a person could test you more than once. When you finally walk away, you may feel freer than you have in years.",
  todo: "Notice what pulls at you today, and wait an hour before you follow it."
},
{
  name: "The Tower",
  upright: {
    keywords: "Sudden change, truth, rebuilding",
    book: "Misery, distress, indigence, adversity, calamity, disgrace, deception, ruin. It is a card in particular of unforeseen catastrophe.",
    meaning: "Lightning hits the Tower and the shaky bits come down. It's sudden change that shows you what wasn't solid, so you can rebuild it better.",
    impact: {
      day: "Something may shift suddenly today and shake your plans. It could be news, a change, or a truth said out loud. Breathe first. What's still standing afterwards is what you can trust.",
      love: "A hidden truth may come out, and it could change how you see someone. It might hurt. You may also feel oddly free, because now you know.",
      work: "A plan may collapse without warning. In the middle of the mess you could spot a better way to build it. Keep a copy of anything that matters today.",
      money: "An unexpected expense could appear. It won't break you, but it may show you where you need a cushion. Start a small one as soon as you can.",
      friends: "Words that have been held back could come out between friends. It may feel like an ending. It might turn out to be the first honest talk you've had."
    }
  },
  reversed: {
    keywords: "A softer shake-up, delaying the inevitable",
    book: "According to one account, the same in a lesser degree; also oppression, imprisonment, tyranny.",
    meaning: "Reversed, it's a smaller shake-up, or one you've been putting off. Dealing with the crack now beats waiting for the wall.",
    impact: {
      day: "You may feel something is about to give. You still have time to act. A small repair today could spare you a much bigger one.",
      love: "You both may be walking around the same unspoken thing. One of you could finally say it today. The fear of it is worse than the talk will be.",
      work: "A warning sign you noticed earlier may appear again. This time, say something. People may be grateful you spoke before it was too late.",
      money: "Money may be slipping out through a crack you've half noticed. Today it could become clear where. Close it and you'll feel steadier within weeks.",
      friends: "A strained friendship might be held together by silence. Something small could bring it up today. If you stay soft, it may mend and not break."
    }
  },
  year: "A sudden change may come this year and rearrange things you thought were fixed. It could be unsettling when it happens. What you build afterwards may be the most honest thing you've ever made.",
  todo: "Look after one weak spot before it becomes a problem."
},
{
  name: "The Star",
  upright: {
    keywords: "Hope, healing, calm after the storm",
    book: "Loss, theft, privation, abandonment; another reading says, hope and bright prospects.",
    meaning: "The Star comes right after the Tower, and that's the point. It's hope, healing, and the feeling that things are going to be okay.",
    impact: {
      day: "A quiet sign may come today that things are turning around. It could be a song, a sentence, or a feeling that arrives out of nowhere. You'll know it was meant for you.",
      love: "Your heart may feel lighter than it has in months. Someone gentle could be moving closer, slowly, so as not to scare you. Let them.",
      work: "Something you'd almost stopped hoping for may stir again. A reply, a chance, a small yes. Say your real dream out loud and someone may offer to help.",
      money: "The hard stretch may be starting to ease. A bit of good news could reach you, not huge, but enough to let you plan again.",
      friends: "You may find out that you've been someone's comfort without knowing it. What they tell you could stay with you for a long time."
    }
  },
  reversed: {
    keywords: "Low hope, doubt, burnout",
    book: "Arrogance, haughtiness, impotence.",
    meaning: "Reversed, the light's still there but you're having trouble seeing it. Discouragement or pride may be in the way, so rest and reconnect.",
    impact: {
      day: "You may feel far from your own hope today. It's tiredness, and it will pass. Something kind could reach you before you sleep.",
      love: "You may doubt that love is coming, right as something is quietly shifting. Don't close the door out of one bad evening.",
      work: "What you love doing might feel empty today. Step back for a little while. A small moment, maybe seeing someone else's joy in it, could bring it back.",
      money: "Progress may feel too slow to matter. When you look back over a few months, you might be surprised. You're further along than it seems today.",
      friends: "Someone's perfect-looking life may leave you feeling behind. A conversation could show you what's under it, and you may end up comforting them."
    }
  },
  year: "Hope may return this year, quietly and then all at once. Old wounds could close. A wish you stopped talking about may come back to you, with people ready to help it along.",
  todo: "Write down one wish and keep it somewhere close."
},
{
  name: "The Moon",
  upright: {
    keywords: "Confusion, dreams, overthinking",
    book: "Hidden enemies, danger, calumny, darkness, terror, deception, occult forces, error.",
    meaning: "Under moonlight everything looks a little strange. The Moon means things aren't clear yet, and your fears may be filling in the blanks.",
    impact: {
      day: "Not everything will be clear today. You may get a strange dream, a half-finished message, or a feeling you can't place. Wait for daylight before you decide what it means.",
      love: "Someone may be sending mixed signals because they're confused themselves. You could learn more by watching for a few days than by asking tonight.",
      work: "You may be given unclear instructions, or half the story. Something isn't being said. Write things down and ask once more before you go ahead.",
      money: "Something about an offer may be hidden in plain sight. If the details feel blurry, they probably are. The full picture could come within days.",
      friends: "You may think a friend is upset with you. It's more likely something they're facing alone. A gentle check-in could bring the truth out."
    }
  },
  reversed: {
    keywords: "Fog lifting, truth surfacing, mixed signals fading",
    book: "Instability, inconstancy, silence, lesser degrees of deception and error.",
    meaning: "Reversed, the confusion is smaller and starting to clear. Something hidden may come into view, and fears look less huge in daylight.",
    impact: {
      day: "A worry that's followed you may shrink today. Something you find out could show you it was never as big as it looked at night.",
      love: "The confusion between you and someone may start to clear. They might finally say what they mean. Whatever it is, you'll sleep better knowing.",
      work: "A muddle that's been slowing you down may suddenly make sense. It could be one missing detail. After that, things should move quickly.",
      money: "You may discover where something went wrong with your money. It might be a small error or a forgotten charge. Fixing it could bring real relief.",
      friends: "A misunderstanding may come to light, and you'll both see how it began. There could be an apology. Accept it, and the warmth may come back quickly."
    }
  },
  year: "This may be a year of mystery. Not everything will be what it seems, and you could learn a secret that explains a lot. Your dreams and instincts may be unusually strong, so pay attention to what keeps repeating.",
  todo: "Before you react today, ask what you know for certain."
},
{
  name: "The Sun",
  upright: {
    keywords: "Joy, success, good energy",
    book: "Material happiness, fortunate marriage, contentment.",
    meaning: "The Sun is the happiest card in the deck. It's warmth, success, and being fully yourself with nothing to hide.",
    impact: {
      day: "Something bright may be waiting for you today. It could be good news, a warm welcome, or a moment when everything feels exactly right. Let yourself be happy without looking for the catch.",
      love: "Someone may be completely open about how they feel. You could see it on their face before they say it. If you're single, you may be noticed more than usual.",
      work: "Your work may be recognized today, perhaps in front of others. It could lead to something bigger. Stand there and let it be yours.",
      money: "Good news about money may be near. It could be something approved, received, or finally going your way. Mark it with something small.",
      friends: "An ordinary day with friends could turn into one you all talk about for years. Someone may say something that makes you realize how lucky you are."
    }
  },
  reversed: {
    keywords: "Joy on a dimmer, small wins",
    book: "The same in a lesser sense.",
    meaning: "Reversed, it's still a happy card, just turned down a little. The good stuff's there, and you might have to look for it.",
    impact: {
      day: "Joy may come quietly today and be easy to miss. Look for it in something small. By night you may realize it was a better day than it seemed.",
      love: "Things may be warm between you, only less loud than before. A simple moment could remind you why you chose each other, or what you're waiting for.",
      work: "You may do something well and hear nothing about it. Someone did notice. It might come back to you in a way you don't expect.",
      money: "A small gain could come your way, less than you hoped but right on time. Take it as a sign you're on the right path.",
      friends: "A big plan may shrink into something smaller, and that could be the better version. You might get a real talk you wouldn't have had in a crowd."
    }
  },
  year: "This could be one of your bright years. Success, warmth and love may come more easily, and people could be drawn to you. There may be one day in particular that you'll keep for the rest of your life.",
  todo: "Spend a few minutes in the sunlight and let yourself enjoy it."
},
{
  name: "Judgement",
  upright: {
    keywords: "Wake-up calls, second chances, honesty",
    book: "Change of position, renewal, outcome. Another account specifies total loss through lawsuit.",
    meaning: "A trumpet sounds and everyone gets up. Judgement is a wake-up call: look back honestly, forgive yourself, and answer what's calling you.",
    impact: {
      day: "You may feel called to something today, as if a voice inside has grown louder. A chance to begin again could come with it. Answer before you talk yourself out of it.",
      love: "Someone may return with a second chance, or you may give one to yourself. Look honestly at what's changed. You'll feel whether it's truly different.",
      work: "A result or a verdict may arrive. It could confirm what you already felt about where you belong. Let it guide your next step.",
      money: "You may look back at your choices and finally understand them. Something could close today, and it leaves you free to start clean.",
      friends: "An apology may come, or you may be the one to give it. Something that's been heavy for a long time could become light in a few minutes."
    }
  },
  reversed: {
    keywords: "Self-criticism, putting off a decision",
    book: "Weakness, pusillanimity, simplicity; also deliberation, decision, sentence.",
    meaning: "Reversed, you hear the call and keep hitting snooze. Harsh self-judgment may be what's stopping you, so go easier and decide.",
    impact: {
      day: "You may be hard on yourself about something others have long forgotten. Someone could say a kind thing today that shows you how they really see you.",
      love: "You may keep putting off a decision about someone, hoping it'll make itself. Something today could make your real answer obvious.",
      work: "You may already know what to do and still be waiting. A small deadline or a direct question could push you. Your first answer may be the right one.",
      money: "Guilt about an old choice with money might surface. You've already learned from it. What you do this week could matter much more.",
      friends: "You may think about someone you owe a few words to. If they cross your mind today, take it as the moment. They could be thinking of you too."
    }
  },
  year: "Something may call you this year, and you'll find it hard to ignore. A second chance could appear, in love, work or within yourself. You may forgive something old and feel the whole year change after it.",
  todo: "Answer the thought that keeps coming back to you."
},
{
  name: "The World",
  upright: {
    keywords: "Completion, celebration, coming full circle",
    book: "Assured success, recompense, voyage, route, emigration, flight, change of place.",
    meaning: "The World is the last card of the big journey. Something's complete, you've grown, and you get to celebrate before the next lap.",
    impact: {
      day: "Something you've carried for a long time may finally come full circle today. You could feel it in a quiet moment, like a door closing gently behind you. Another is already open.",
      love: "You may feel complete just as you are, and someone could be drawn to exactly that. If you're together, you might reach a milestone without even planning it.",
      work: "A long effort may reach its finish. You could get the final yes or the last piece. Rest before you accept what comes next, because something will.",
      money: "A goal may be met, or you'll be close enough to touch it. News connected with travel or a new place could follow.",
      friends: "People from different parts of your life may come together. Look around when it happens. You could feel, very clearly, that you belong."
    }
  },
  reversed: {
    keywords: "Nearly there, loose ends, feeling stuck",
    book: "Inertia, fixity, stagnation, permanence.",
    meaning: "Reversed, you're close to finished but something's dragging. Tie up the last loose end so you can actually move on.",
    impact: {
      day: "You may be one step from finishing something, and find yourself hesitating. Something about ending it scares you. Take the step and you'll feel the shift.",
      love: "Something unfinished may still sit between you and a person from before. A chance for closure could appear. After that, you'll be free to look ahead.",
      work: "A final detail may hold things up today. It'll be annoying and small. Handle it yourself and it could be done by night.",
      money: "You may be so close to a goal that you're tempted to relax. Hold on a bit longer. The last stretch could go faster than you expect.",
      friends: "A friendship may have a loose thread, something never said. The right moment could come today. It might take only a sentence."
    }
  },
  year: "A long journey may reach its end this year. Something you've worked and waited for could finally be complete, and travel or a new home may be part of it. You may stand there one day and think, so this is what it was all for.",
  todo: "Finish one thing completely, then take a moment to feel it."
}
];
