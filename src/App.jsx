import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// ============ SHARED HELPERS ============
// Morning: 5:00-5:15 = wake, hydrate, dutchie potty, cat TUBE feed, litter, water change #1
// Midday: ~12:45 = cat CANNED food before walk, skills drills folded into walk
// Evening: ~5:00 = cat PROTEIN meal (chicken/tuna/salmon), water change #2, dutchie dinner
// Bedtime: steam shower 10 min → night routine → bed
// ONE shower per day after morning workout

// ============ MONDAY ============ Muay Thai 70 min + S&C PM
const MONDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Big glass water. Dutchie potty. Cat TUBE feed. Scoop litter. Fresh water all bowls (change #1).", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1 (all bowls)\n🐕 Dutchie potty + water" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Workout (30)", desc: "HIIT: flirt pole / fetch / hill sprints with Sit-Down drills between reps", icon: "🔥", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed (working meal)", desc: "Hand-fed during command practice or puzzle toy", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:10 AM", label: "Jump Rope", desc: "Activation & conditioning", icon: "⚡", category: "training" },
  { time: "6:10 AM", end: "6:20 AM", label: "Shadowboxing", desc: "Movement primer", icon: "🥊", category: "training" },
  { time: "6:20 AM", end: "6:25 AM", label: "Dynamic Stretch", desc: "Hips, shoulders, thoracic", icon: "🧘", category: "training" },
  { time: "6:25 AM", end: "7:10 AM", label: "Muay Thai (45)", desc: "Week A: solo drilling / Week B: coach pads & combinations", icon: "🦵", category: "combat", reminder: "🩹 Wrap hands\n💧 Electrolytes" },
  { time: "7:10 AM", end: "7:55 AM", label: "Shower + Eat + Get Ready", desc: "Only shower of the day. Big recovery breakfast — protein + carbs.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2\n🥩 Protein 0.8-1g/lb" },
  { time: "7:55 AM", end: "8:10 AM", label: "Dutchie Crate / Commute", desc: "Dog to down-time (crate or Place)", icon: "🏠", category: "dutchie" },
  { time: "8:10 AM", end: "10:30 AM", label: "Deep Office Work (EXTENDED)", desc: "Bonus 50 min since workout ended early. Phone on DND.", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND\n🎯 Top priority first" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Quick break walk. Grab a snack — counts as work time.", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "Meetings, emails, CEO tasks. Snack at desk around 11:30.", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4, 5 & 6\n🍎 Snack 11:30" },
  { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed + Prep Walk", desc: "🐱 Cats: canned food. Grab Dutchie gear for walk.", icon: "🐱", category: "home" },
  { time: "1:00 PM", end: "2:00 PM", label: "Dutchie Power Walk (1 hr)", desc: "20 sniff / 15 skills drills (trainer homework) / 25 precision heel", icon: "🚶", category: "dutchie", reminder: "🎓 15 min skills drills built into walk" },
  { time: "2:00 PM", end: "5:00 PM", label: "Production / CEO Work", desc: "Afternoon block. Snack at desk around 3:30.", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Afternoon snack" },
  { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Dutchie Evening Feed", desc: "Your main meal. 🐱 Cats: protein loin (chicken/tuna/salmon). 🐕 Dutchie working meal. 💧 Water change #2 all bowls.", icon: "🍽️", category: "health", reminder: "💊 Evening supplements\n🐱 Cats: protein meal\n🦴 Dutchie dinner\n💧 Water change #2" },
  { time: "5:30 PM", end: "5:45 PM", label: "Dutchie Walk", desc: "Post-dinner walk", icon: "🐕", category: "dutchie" },
  { time: "5:45 PM", end: "8:00 PM", label: "Work (final block)", desc: "Wrap-up, admin, CEO review, plan tomorrow's top 3", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8\n📝 Top 3 tomorrow" },
  { time: "8:00 PM", end: "9:00 PM", label: "Night: S&C + Neck + Yoga (60)", desc: "40 min S&C + 10 min neck protocol + 10 min yoga (hip/ankle)", icon: "🏋️", category: "training", reminder: "💪 Massage gun: quads, calves, hips, shoulders" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Short decompression walk, dog to crate for sleep", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Hot steam — relax muscles, clear sinuses, wind down", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Screens off. Bed.", icon: "🌙", category: "home", reminder: "📵 No screens\n😴 7.5 hrs → 5 AM" },
];

// ============ TUESDAY ============ Sambo 110 min + Recovery Yoga PM
const TUESDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Workout (30)", desc: "HIIT with Sit-Down drills", icon: "🔥", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:10 AM", label: "Jump Rope", desc: "Activation", icon: "⚡", category: "training" },
  { time: "6:10 AM", end: "6:20 AM", label: "Sambo Prep Drills", desc: "Shrimping, granby rolls, sprawls, grip warm-up", icon: "🤼", category: "training" },
  { time: "6:20 AM", end: "7:20 AM", label: "Combat Sambo w/ Coach (60)", desc: "✅ Coached every week — entries, takedowns, ground control", icon: "🥋", category: "combat", reminder: "🩹 Wrap hands & wrists\n💧 Electrolytes" },
  { time: "7:20 AM", end: "7:50 AM", label: "Yoga (30)", desc: "Hip flexors, shoulders, deep recovery flow", icon: "🧘", category: "training" },
  { time: "7:50 AM", end: "8:35 AM", label: "Shower + Eat + Get Ready", desc: "Only shower of the day. Recovery meal.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "8:35 AM", end: "8:50 AM", label: "Dutchie Crate / Commute", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "8:50 AM", end: "10:30 AM", label: "Deep Office Work", desc: "Strategic work", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk + desk snack", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "Meetings, calls. Snack at 11:30.", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4, 5 & 6\n🍎 Snack 11:30" },
  { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed + Prep Walk", desc: "🐱 Cats: canned food. Grab Dutchie gear.", icon: "🐱", category: "home" },
  { time: "1:00 PM", end: "2:00 PM", label: "Dutchie Power Walk (1 hr)", desc: "20 sniff / 15 skills drills / 25 heel", icon: "🚶", category: "dutchie", reminder: "🎓 15 min skills drills" },
  { time: "2:00 PM", end: "5:00 PM", label: "Production / CEO Work", desc: "Afternoon block. Snack at 3:30.", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Afternoon snack" },
  { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Dutchie Evening Feed", desc: "Your meal. 🐱 Cats: protein loin. 🐕 Dutchie dinner. 💧 Water change #2.", icon: "🍽️", category: "health", reminder: "💊 Supplements\n🐱 Protein meal\n🦴 Dutchie\n💧 Water #2" },
  { time: "5:30 PM", end: "5:45 PM", label: "Dutchie Walk", desc: "Post-dinner walk", icon: "🐕", category: "dutchie" },
  { time: "5:45 PM", end: "8:00 PM", label: "Work (final block)", desc: "Wrap-up, admin", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8\n📝 Top 3" },
  { time: "8:00 PM", end: "9:00 PM", label: "Night: Recovery Yoga (60)", desc: "Deep yin yoga — long holds. Cortisol drop.", icon: "🧘", category: "training", reminder: "🧘 Long holds 3–5 min" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Decompression walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Hot steam — wind down", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Screens off", icon: "🌙", category: "home", reminder: "😴 7.5 hrs → 5 AM" },
];

// ============ WEDNESDAY ============ Muay Thai 70 min + Bite Night (bed optimized 9:30)
const WEDNESDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie LIGHT Workout", desc: "⚠️ Keep dog FRESH — bite night tonight. Light fetch only.", icon: "🐕", category: "dutchie", reminder: "⚠️ Save energy for evening" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:10 AM", label: "Jump Rope", desc: "Activation", icon: "⚡", category: "training" },
  { time: "6:10 AM", end: "6:20 AM", label: "Shadowboxing", desc: "Movement primer", icon: "🥊", category: "training" },
  { time: "6:20 AM", end: "6:25 AM", label: "Dynamic Stretch", desc: "Hips, shoulders, thoracic", icon: "🧘", category: "training" },
  { time: "6:25 AM", end: "7:10 AM", label: "Muay Thai (45)", desc: "Week A: solo / Week B: coach pads", icon: "🦵", category: "combat", reminder: "🩹 Wrap hands\n💧 Electrolytes" },
  { time: "7:10 AM", end: "7:55 AM", label: "Shower + Eat + Get Ready", desc: "Only shower of the day. Recovery breakfast.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "7:55 AM", end: "8:10 AM", label: "Dutchie Crate / Commute", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "8:10 AM", end: "10:30 AM", label: "Deep Office Work (EXTENDED)", desc: "Bonus 50 min strategic work", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk + snack", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "Meetings, calls. Snack at 11:30.", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4, 5 & 6\n🍎 Snack 11:30" },
  { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed + Prep Walk", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "1:00 PM", end: "2:00 PM", label: "Dutchie PURE Decompression (1 hr)", desc: "⚠️ NO training today. Just sniff. Fresh dog for bite night.", icon: "🚶", category: "dutchie", reminder: "🐾 No skills — fresh dog" },
  { time: "2:00 PM", end: "4:30 PM", label: "Production / CEO Work", desc: "Compressed — bite night prep coming. Snack at desk.", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Afternoon snack" },
  { time: "4:30 PM", end: "5:00 PM", label: "Dutchie HALF Dinner + Cat + Water", desc: "⚠️ Dutchie half portion (bloat risk). 🐱 Cats: protein loin. 💧 Water change #2.", icon: "🦴", category: "home", reminder: "⚠️ Half portion dog\n🐱 Cats: protein meal\n💧 Water #2" },
  { time: "5:00 PM", end: "5:30 PM", label: "Your Dinner (early)", desc: "Earlier than usual — bite night at 6:30", icon: "🍽️", category: "health", reminder: "💊 Supplements" },
  { time: "5:30 PM", end: "6:00 PM", label: "CEO Wrap-Up + Gear Prep", desc: "Close the day, pack bite gear", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8\n🎒 Bite sleeve, tug, water, GPS" },
  { time: "6:00 PM", end: "6:30 PM", label: "Travel to Bite Night", desc: "Head to training — less rushed than before", icon: "🚗", category: "home" },
  { time: "6:30 PM", end: "8:30 PM", label: "🐺 Bite Night (2 hrs)", desc: "Protection sport training — bite work, decoy, obedience", icon: "🦮", category: "dog_sport", reminder: "🦷 Bite equipment\n🩹 Post: check dog" },
  { time: "8:30 PM", end: "8:40 PM", label: "Post-Bite Cool-Down Walk", desc: "Slow walk before car ride", icon: "🐕", category: "dutchie" },
  { time: "8:40 PM", end: "9:10 PM", label: "Travel Home + Quick Dog Care", desc: "Cool down, water, paws check, settle Dutchie", icon: "🏠", category: "home" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Quick steam — relax post-bite night", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Dutchie Lights Out + Bed", desc: "Dog to crate. Straight to sleep.", icon: "🌙", category: "home", reminder: "💊 Supplements quick\n📵 Straight to bed\n😴 ~7.5 hrs → 5 AM ✅" },
];

// ============ THURSDAY ============ Sambo 80 min + S&C PM
const THURSDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Workout (30)", desc: "HIIT with Sit-Down drills", icon: "🔥", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:10 AM", label: "Jump Rope", desc: "Activation", icon: "⚡", category: "training" },
  { time: "6:10 AM", end: "6:20 AM", label: "Shadowboxing", desc: "Movement primer", icon: "🥊", category: "training" },
  { time: "6:20 AM", end: "7:20 AM", label: "Combat Sambo w/ Coach (60)", desc: "✅ Coached every week — full session", icon: "🥋", category: "combat", reminder: "🩹 Wrap hands & wrists\n💧 Electrolytes" },
  { time: "7:20 AM", end: "8:05 AM", label: "Shower + Eat + Get Ready", desc: "Only shower. Recovery breakfast.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "8:05 AM", end: "8:20 AM", label: "Dutchie Crate / Commute", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "8:20 AM", end: "10:30 AM", label: "Deep Office Work (EXTENDED)", desc: "Bonus 40 min strategic work", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk + snack", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "Meetings, calls. Snack at 11:30.", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4, 5 & 6\n🍎 Snack 11:30" },
  { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed + Prep Walk", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "1:00 PM", end: "2:00 PM", label: "Dutchie Power Walk (1 hr)", desc: "20 sniff / 15 skills drills / 25 heel", icon: "🚶", category: "dutchie", reminder: "🎓 15 min skills drills" },
  { time: "2:00 PM", end: "5:00 PM", label: "Production / CEO Work", desc: "Afternoon block. Snack at 3:30.", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Afternoon snack" },
  { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Dutchie Evening Feed", desc: "Your meal. 🐱 Cats: protein loin. 🐕 Dutchie dinner. 💧 Water change #2.", icon: "🍽️", category: "health", reminder: "💊 Supplements\n🐱 Protein meal\n🦴 Dutchie\n💧 Water #2" },
  { time: "5:30 PM", end: "5:45 PM", label: "Dutchie Walk", desc: "Post-dinner walk", icon: "🐕", category: "dutchie" },
  { time: "5:45 PM", end: "8:00 PM", label: "Work (final block)", desc: "Wrap-up, admin", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8\n📝 Top 3" },
  { time: "8:00 PM", end: "9:00 PM", label: "Night: S&C + Neck + Yoga (60)", desc: "40 min S&C + 10 min neck protocol + 10 min yoga", icon: "🏋️", category: "training", reminder: "💪 Massage gun: lats, traps, forearms, glutes" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Decompression walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Hot steam — wind down", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Screens off", icon: "🌙", category: "home", reminder: "😴 7.5 hrs → 5 AM" },
];

// ============ FRIDAY ============ Boxing 125 min + Yoga PM
const FRIDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Workout (30)", desc: "HIIT with Sit-Down drills", icon: "🔥", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:10 AM", label: "Jump Rope + Dynamic", desc: "Warm-up", icon: "⚡", category: "training" },
  { time: "6:10 AM", end: "6:15 AM", label: "Vision Drills", desc: "Tennis ball drops / focus tracking", icon: "👁️", category: "training" },
  { time: "6:15 AM", end: "7:03 AM", label: "Main Rounds (12 x 3/1)", desc: "Week A: coach pads / Week B: solo 12 rounds", icon: "🥊", category: "combat", reminder: "🩹 Wrap hands tight\n💧 Electrolytes" },
  { time: "7:03 AM", end: "7:15 AM", label: "Speed Bag", desc: "Rhythm, timing, hand speed", icon: "💨", category: "training" },
  { time: "7:15 AM", end: "7:27 AM", label: "Double-End Bag", desc: "Accuracy, reaction", icon: "🎯", category: "training" },
  { time: "7:27 AM", end: "7:39 AM", label: "Reflex / Slip Bag", desc: "Defensive reflexes, counters", icon: "🔄", category: "training" },
  { time: "7:39 AM", end: "7:49 AM", label: "Cool-Down", desc: "Light shadow + static stretch", icon: "🧘", category: "training" },
  { time: "7:49 AM", end: "7:54 AM", label: "Contrast Shower", desc: "Cold/hot 30 sec × 5 — this IS today's shower", icon: "🚿", category: "training" },
  { time: "7:54 AM", end: "8:25 AM", label: "Get Dressed + Eat + Get Ready", desc: "Big recovery breakfast. Already showered via contrast.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2\n🥩 Big protein hit" },
  { time: "8:25 AM", end: "8:40 AM", label: "Dutchie Crate / Commute", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "8:40 AM", end: "10:30 AM", label: "Deep Office Work", desc: "Strategic work", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "End-of-week meetings, emails", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4, 5 & 6\n🍎 Snack 11:30" },
  { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed + Prep Walk", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "1:00 PM", end: "2:00 PM", label: "Dutchie Power Walk (1 hr)", desc: "20 sniff / 15 skills / 25 heel", icon: "🚶", category: "dutchie", reminder: "🎓 15 min skills drills" },
  { time: "2:00 PM", end: "5:00 PM", label: "Production / CEO Work", desc: "Friday wrap. Snack at desk.", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Afternoon snack" },
  { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Dutchie Evening Feed", desc: "Your meal. 🐱 Cats: protein loin. 🐕 Dutchie dinner. 💧 Water change #2.", icon: "🍽️", category: "health", reminder: "💊 Supplements\n🐱 Protein meal\n🦴 Dutchie\n💧 Water #2" },
  { time: "5:30 PM", end: "5:45 PM", label: "Dutchie Walk", desc: "Post-dinner walk", icon: "🐕", category: "dutchie" },
  { time: "5:45 PM", end: "8:00 PM", label: "CEO Weekly Wrap-Up", desc: "Close the week, Monday prep", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8\n📝 Week done" },
  { time: "8:00 PM", end: "9:00 PM", label: "Night: Yoga (45) + Massage Gun (15)", desc: "Full body yoga + massage gun", icon: "🧘", category: "training" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Decompression walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "End the week right — hot steam", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Earned it", icon: "🌙", category: "home", reminder: "😴 7.5 hrs → 5 AM" },
];

// ============ SATURDAY ============ 5 hrs work + Dog training + Grooming reminder
const SATURDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1\n✂️ Bi-weekly: is this a grooming week?" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Workout (light)", desc: "Active play — not heavy. Dog training later.", icon: "🐕", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:30 AM", label: "Light Walk / Cycling", desc: "Active recovery — easy pace", icon: "🚶", category: "recovery" },
  { time: "6:30 AM", end: "6:45 AM", label: "Foam Rolling", desc: "Full body", icon: "🎯", category: "recovery" },
  { time: "6:45 AM", end: "7:05 AM", label: "Massage Gun", desc: "Full body pass", icon: "💪", category: "recovery" },
  { time: "7:05 AM", end: "7:15 AM", label: "Contrast Shower", desc: "5 min cold/hot — this IS today's shower", icon: "🚿", category: "recovery" },
  { time: "7:15 AM", end: "7:55 AM", label: "Get Dressed + Eat + Get Ready", desc: "Balanced breakfast. Already showered.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "7:55 AM", end: "8:45 AM", label: "Yin Yoga / Stretch (50)", desc: "Deep release", icon: "🧘", category: "recovery" },
  { time: "8:45 AM", end: "9:00 AM", label: "Dutchie Crate / Transition", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "9:00 AM", end: "10:30 AM", label: "CEO Weekly Review", desc: "KPIs, financials, metrics, Monday issues", icon: "📊", category: "ceo", work: true, reminder: "💧 Glass 3" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:30 PM", label: "Admin & Financial Review", desc: "Bookkeeping, invoices, CRA, compliance", icon: "💼", category: "ceo", work: true, reminder: "💧 Glass 4 & 5\n🍎 Snack" },
  { time: "12:30 PM", end: "12:45 PM", label: "Cat Midday Feed", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "12:45 PM", end: "1:45 PM", label: "Dutchie Midday Walk + Your Lunch", desc: "Walk first, eat after", icon: "🚶", category: "dutchie", reminder: "💧 Glass 6" },
  { time: "1:45 PM", end: "3:45 PM", label: "CEO Strategic Work", desc: "Partnerships, pitch decks, Monday prep", icon: "♟️", category: "ceo", work: true, reminder: "💧 Glass 7\n📝 Week plan" },
  { time: "3:45 PM", end: "5:00 PM", label: "Personal Time / Family", desc: "Break before dog training", icon: "📖", category: "rest" },
  { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Water + Gear Prep", desc: "Your meal. 🐱 Cats: protein loin. 💧 Water change #2. Pack training gear.", icon: "🍽️", category: "health", reminder: "💊 Supplements\n🐱 Protein meal\n💧 Water #2\n🎒 Training bag" },
  { time: "5:30 PM", end: "7:15 PM", label: "🐺 Dutch Shepherd Training", desc: "Weekly trainer session — obedience, handler audit", icon: "🦮", category: "dog_sport", reminder: "🏆 Training notes\n✂️ Bi-weekly grooming — book if needed" },
  { time: "7:15 PM", end: "7:45 PM", label: "Post-Training Dog Care", desc: "Cool down Dutchie, water, paws check", icon: "🐾", category: "home" },
  { time: "7:45 PM", end: "9:00 PM", label: "Personal Time + Family", desc: "Recharge", icon: "📖", category: "rest" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Final walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Wind down", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Bed", icon: "🌙", category: "home", reminder: "😴 7.5 hrs → 5 AM" },
];

// ============ SUNDAY ============ 3 hr hike + 2 hrs work + relax + family
const SUNDAY = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Light Pre-Hike", desc: "Short warm-up walk — save energy for hike", icon: "🐕", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed (light)", desc: "Smaller portion — big hike ahead", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:30 AM", label: "Your Breakfast + Hike Prep", desc: "Fuel up. Pack gear.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2\n🎒 GPS, 1.5L+ water, snacks" },
  { time: "6:30 AM", end: "9:30 AM", label: "🐕‍🦺 Long Hike with Dutchie (3 hrs)", desc: "Endurance day — steady movement. Bond, build base.", icon: "🐕‍🦺", category: "dutchie", reminder: "💧 Hydrate throughout\n📍 GPS on dog" },
  { time: "9:30 AM", end: "10:30 AM", label: "Post-Hike Recovery + Brunch", desc: "Big recovery meal, stretch, Dutchie cool-down", icon: "🍲", category: "health", reminder: "💧 Glass 3 & 4" },
  { time: "10:30 AM", end: "11:30 AM", label: "Worship / Spiritual Time", desc: "Church, prayer, meditation", icon: "⛪", category: "rest" },
  { time: "11:30 AM", end: "1:30 PM", label: "📊 Sunday Work Block (2 hrs)", desc: "Low-friction strategic planning, week-ahead prep", icon: "💼", category: "ceo", work: true, reminder: "💧 Glass 5 & 6" },
  { time: "1:30 PM", end: "1:45 PM", label: "Cat Midday Feed", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "1:45 PM", end: "2:15 PM", label: "Dutchie Midday Walk", desc: "Easy walk — dog is tired from hike", icon: "🐕", category: "dutchie" },
  { time: "2:15 PM", end: "5:00 PM", label: "Relax + Personal Time", desc: "Full decompression — nap, read, hobbies, nothing", icon: "🛋️", category: "rest", reminder: "💧 Glass 7" },
  { time: "5:00 PM", end: "5:15 PM", label: "Cat Evening Feed + Water Change", desc: "🐱 Cats: protein loin. 💧 Water change #2.", icon: "🐱", category: "home", reminder: "🐱 Protein meal\n💧 Water #2" },
  { time: "5:15 PM", end: "6:00 PM", label: "Meal Prep for the Week", desc: "Batch cook — you'll thank yourself Wednesday", icon: "🍲", category: "health" },
  { time: "6:00 PM", end: "7:30 PM", label: "👨‍👩‍👧‍👦 Family Dinner", desc: "Home-cooked meal together — no phones, full presence", icon: "🍽️", category: "rest", reminder: "💧 Glass 8\n💊 Supplements" },
  { time: "7:30 PM", end: "9:00 PM", label: "🎬 Movie / Family Time", desc: "Movie night — wind down together", icon: "🎬", category: "rest" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Final walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Wind down for Monday", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Monday incoming", icon: "🌙", category: "home", reminder: "📵 Screens off\n😴 7.5 hrs → 5 AM Mon" },
];

// ============ RECOVERY WEEK ============
const makeRecoveryDay = (extras) => {
  const base = [
    { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
    { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Long Walk + Scent Work", desc: "Replace HIIT with longer decompression + brain work", icon: "🐕", category: "dutchie" },
    { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal — obedience polish", icon: "🦴", category: "dutchie" },
    ...(extras.morning || []),
    { time: extras.showerTime || "7:00 AM", end: extras.showerEnd || "7:45 AM", label: "Shower + Eat + Get Ready", desc: "Leisurely recovery breakfast", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
    { time: extras.crateTime || "7:45 AM", end: extras.crateEnd || "8:00 AM", label: "Dutchie Crate / Commute", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
    { time: extras.workStart || "8:00 AM", end: "10:30 AM", label: "Deep Office Work", desc: "Sharp — rested brain works better", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND" },
    { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk", icon: "🐕", category: "dutchie" },
    { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "Normal work block", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4-6\n🍎 Snack" },
    { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
    { time: "1:00 PM", end: "2:00 PM", label: "Dutchie Midday Walk (1 hr)", desc: "Structured walk — 15 min skills drills included", icon: "🚶", category: "dutchie", reminder: "🎓 Skills drills" },
    { time: "2:00 PM", end: "5:00 PM", label: "Production / CEO Work", desc: "Afternoon block", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Snack" },
    { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Dutchie + Water", desc: "Your meal. 🐱 Cats: protein loin. 🐕 Dutchie dinner. 💧 Water change #2.", icon: "🍽️", category: "health", reminder: "💊 Supplements\n🐱 Protein\n🦴 Dutchie\n💧 Water #2" },
    { time: "5:30 PM", end: "5:45 PM", label: "Dutchie Walk", desc: "Post-dinner walk", icon: "🐕", category: "dutchie" },
    { time: "5:45 PM", end: "8:00 PM", label: "Work (final block)", desc: "Wrap-up", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8" },
    { time: "8:00 PM", end: "9:00 PM", label: "✨ Easy Yoga / Stretch (60)", desc: "No intensity. Long holds. Light only.", icon: "🧘", category: "recovery" },
    { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Final walk, dog to crate", icon: "🌙", category: "dutchie" },
    { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Wind down", icon: "♨️", category: "home" },
    { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Target 7.5+ hrs sleep", icon: "🌙", category: "home", reminder: "😴 7.5+ hrs → 5 AM" },
  ];
  return base;
};

const REC_MON = makeRecoveryDay({ morning: [
  { time: "6:00 AM", end: "7:00 AM", label: "Easy Yoga / Mobility (60)", desc: "No combat. Gentle movement. Let adaptation happen.", icon: "🧘", category: "recovery" },
]});

const REC_TUE = makeRecoveryDay({ morning: [
  { time: "6:00 AM", end: "7:00 AM", label: "✨ MASSAGE THERAPY (60 min)", desc: "Professional deep tissue. Book 1 week ahead.", icon: "💆", category: "recovery", reminder: "📞 Book 1 week out\n💪 Focus: shoulders, neck, lower back, legs" },
]});

const REC_WED_BASE = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Walk (light)", desc: "Keep fresh for bite night", icon: "🐕", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "7:00 AM", label: "Easy Yoga / Walk (60)", desc: "No combat. Light only.", icon: "🧘", category: "recovery" },
  { time: "7:00 AM", end: "7:45 AM", label: "Shower + Eat + Get Ready", desc: "Leisurely breakfast", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "7:45 AM", end: "8:00 AM", label: "Dutchie Crate / Commute", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "8:00 AM", end: "10:30 AM", label: "Deep Office Work (EXTENDED)", desc: "Bonus time", icon: "🧠", category: "work", work: true, reminder: "💧 Glass 3\n🔕 DND" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:45 PM", label: "Office Work", desc: "Meetings, calls", icon: "📞", category: "work", work: true, reminder: "💧 Glass 4-6\n🍎 Snack" },
  { time: "12:45 PM", end: "1:00 PM", label: "Cat Midday Feed", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "1:00 PM", end: "2:00 PM", label: "Dutchie PURE Decompression (1 hr)", desc: "Fresh dog for bite night", icon: "🚶", category: "dutchie" },
  { time: "2:00 PM", end: "4:30 PM", label: "Production / CEO Work", desc: "Afternoon block", icon: "🏭", category: "production", work: true, reminder: "💧 Glass 7\n🍎 Snack" },
  { time: "4:30 PM", end: "5:00 PM", label: "Dutchie HALF Dinner + Cat + Water", desc: "⚠️ Half portion dog. 🐱 Cats: protein loin. 💧 Water change #2.", icon: "🦴", category: "home", reminder: "⚠️ Half dog\n🐱 Protein\n💧 Water #2" },
  { time: "5:00 PM", end: "5:30 PM", label: "Your Dinner (early)", desc: "Eat before bite night", icon: "🍽️", category: "health", reminder: "💊 Supplements" },
  { time: "5:30 PM", end: "6:00 PM", label: "CEO Wrap-Up + Gear Prep", desc: "Close day, pack gear", icon: "📋", category: "ceo", work: true, reminder: "💧 Glass 8\n🎒 Gear" },
  { time: "6:00 PM", end: "6:30 PM", label: "Travel to Bite Night", desc: "Head out", icon: "🚗", category: "home" },
  { time: "6:30 PM", end: "8:30 PM", label: "🐺 Bite Night (2 hrs)", desc: "Dog still needs this — not skipped on recovery week", icon: "🦮", category: "dog_sport" },
  { time: "8:30 PM", end: "8:40 PM", label: "Post-Bite Cool-Down", desc: "Slow walk", icon: "🐕", category: "dutchie" },
  { time: "8:40 PM", end: "9:10 PM", label: "Travel Home + Dog Care", desc: "Cool down, water, paws", icon: "🏠", category: "home" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Wind down", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Dutchie Lights Out + Bed", desc: "Straight to sleep", icon: "🌙", category: "home", reminder: "😴 ~7.5 hrs" },
];

const REC_THU = makeRecoveryDay({ morning: [
  { time: "6:00 AM", end: "7:00 AM", label: "Easy Yoga / Mobility (60)", desc: "Gentle. Let the body restore.", icon: "🧘", category: "recovery" },
]});

const REC_FRI = makeRecoveryDay({ morning: [
  { time: "6:00 AM", end: "7:00 AM", label: "✨ Optional Second Massage (60)", desc: "Pro massage OR self-care: massage gun 20 min + yoga 40 min", icon: "💆", category: "recovery", reminder: "💆 Pro massage OR self-care" },
]});

const REC_SAT = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube feed\n💧 Water change #1\n✂️ Grooming week?" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Easy Walk", desc: "Dog training later — keep easy", icon: "🐕", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:30 AM", label: "Light Walk / Cycling", desc: "Very easy", icon: "🚶", category: "recovery" },
  { time: "6:30 AM", end: "7:00 AM", label: "Foam Roll + Massage Gun", desc: "Full body", icon: "💪", category: "recovery" },
  { time: "7:00 AM", end: "7:45 AM", label: "Shower + Eat + Get Ready", desc: "Leisurely breakfast", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "7:45 AM", end: "8:30 AM", label: "Yin Yoga (45)", desc: "Deep release", icon: "🧘", category: "recovery" },
  { time: "8:30 AM", end: "8:45 AM", label: "Dutchie Crate / Transition", desc: "Dog down-time", icon: "🏠", category: "dutchie" },
  { time: "8:45 AM", end: "10:30 AM", label: "CEO Weekly Review", desc: "Light review — recovery week", icon: "📊", category: "ceo", work: true, reminder: "💧 Glass 3" },
  { time: "10:30 AM", end: "10:45 AM", label: "Dutchie Walk + Snack", desc: "Break walk", icon: "🐕", category: "dutchie" },
  { time: "10:45 AM", end: "12:30 PM", label: "Admin & Financial", desc: "Bookkeeping, compliance", icon: "💼", category: "ceo", work: true, reminder: "💧 Glass 4 & 5\n🍎 Snack" },
  { time: "12:30 PM", end: "12:45 PM", label: "Cat Midday Feed", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "12:45 PM", end: "1:45 PM", label: "Dutchie Walk + Lunch", desc: "Walk first, eat after", icon: "🚶", category: "dutchie", reminder: "💧 Glass 6" },
  { time: "1:45 PM", end: "3:30 PM", label: "CEO Strategic Work", desc: "Light strategic thinking", icon: "♟️", category: "ceo", work: true, reminder: "💧 Glass 7" },
  { time: "3:30 PM", end: "5:00 PM", label: "Personal Time / Family", desc: "Break before dog training", icon: "📖", category: "rest" },
  { time: "5:00 PM", end: "5:30 PM", label: "Dinner + Cat + Water + Gear", desc: "Your meal. 🐱 Protein loin. 💧 Water #2. Pack gear.", icon: "🍽️", category: "health", reminder: "💊 Supplements\n🐱 Protein\n💧 Water #2\n🎒 Bag\n✂️ Grooming" },
  { time: "5:30 PM", end: "7:15 PM", label: "🐺 Dutch Shepherd Training", desc: "Weekly trainer session — dog keeps training", icon: "🦮", category: "dog_sport" },
  { time: "7:15 PM", end: "7:45 PM", label: "Post-Training Dog Care", desc: "Cool down, paws check", icon: "🐾", category: "home" },
  { time: "7:45 PM", end: "9:00 PM", label: "Personal Time + Family", desc: "Recharge", icon: "📖", category: "rest" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Final walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Wind down", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Bed", icon: "🌙", category: "home", reminder: "😴 7.5+ hrs" },
];

const REC_SUN = [
  { time: "5:00 AM", end: "5:15 AM", label: "Wake + Hydrate + Animals", desc: "Water. Dutchie potty. Cat TUBE feed. Litter. Water change #1.", icon: "💧", category: "home", reminder: "🧹 Scoop litter\n🐱 Cats: tube\n💧 Water #1" },
  { time: "5:15 AM", end: "5:45 AM", label: "Dutchie Morning Walk", desc: "Shorter today", icon: "🐕", category: "dutchie" },
  { time: "5:45 AM", end: "6:00 AM", label: "Dutchie Feed", desc: "Working meal", icon: "🦴", category: "dutchie" },
  { time: "6:00 AM", end: "6:45 AM", label: "Shower + Eat + Get Ready", desc: "No rush. Leisurely.", icon: "🍳", category: "health", reminder: "💊 Vitamins + creatine\n💧 Glass 1 & 2" },
  { time: "6:45 AM", end: "8:45 AM", label: "🐕‍🦺 Moderate Hike (2 hrs)", desc: "Shorter hike — easier terrain. Recovery doesn't mean zero movement.", icon: "🐕‍🦺", category: "dutchie", reminder: "💧 Water\n📍 GPS" },
  { time: "8:45 AM", end: "9:30 AM", label: "Post-Hike Brunch", desc: "Big recovery meal", icon: "🍲", category: "health", reminder: "💧 Glass 3 & 4" },
  { time: "9:30 AM", end: "10:30 AM", label: "Worship / Spiritual Time", desc: "Church, prayer, meditation", icon: "⛪", category: "rest" },
  { time: "10:30 AM", end: "12:30 PM", label: "Family Time + Personal", desc: "No work on recovery Sunday — take the full day", icon: "👨‍👩‍👧‍👦", category: "rest", reminder: "💧 Glass 5" },
  { time: "12:30 PM", end: "12:45 PM", label: "Cat Midday Feed", desc: "🐱 Cats: canned food.", icon: "🐱", category: "home" },
  { time: "12:45 PM", end: "1:30 PM", label: "Dutchie Walk + Light Lunch", desc: "Easy walk", icon: "🐕", category: "dutchie", reminder: "💧 Glass 6" },
  { time: "1:30 PM", end: "5:00 PM", label: "FULL REST + Meal Prep", desc: "Big decompression. Batch cook. Read. Sleep.", icon: "🛋️", category: "rest", reminder: "💧 Glass 7" },
  { time: "5:00 PM", end: "5:15 PM", label: "Cat Evening Feed + Water", desc: "🐱 Cats: protein loin. 💧 Water change #2.", icon: "🐱", category: "home", reminder: "🐱 Protein\n💧 Water #2" },
  { time: "5:15 PM", end: "6:00 PM", label: "Meal Prep Continue", desc: "Finish cooking for the week", icon: "🍲", category: "health" },
  { time: "6:00 PM", end: "7:30 PM", label: "👨‍👩‍👧‍👦 Family Dinner", desc: "Home-cooked meal together", icon: "🍽️", category: "rest", reminder: "💧 Glass 8\n💊 Supplements" },
  { time: "7:30 PM", end: "9:00 PM", label: "🎬 Movie / Family Time", desc: "Movie night", icon: "🎬", category: "rest" },
  { time: "9:00 PM", end: "9:10 PM", label: "Dutchie Sniffari + Lights Out", desc: "Final walk, dog to crate", icon: "🌙", category: "dutchie" },
  { time: "9:10 PM", end: "9:20 PM", label: "Steam Shower (10 min)", desc: "Ready for new training cycle", icon: "♨️", category: "home" },
  { time: "9:20 PM", end: "9:30 PM", label: "Night Routine + Bed", desc: "Monday resumes training", icon: "🌙", category: "home", reminder: "😴 Ready for Week 1 again" },
];

const CATEGORIES = {
  home: { label: "Home", accent: "#8B7355" },
  health: { label: "Meals", accent: "#5B8A4F" },
  work: { label: "Office", accent: "#4F6B8A" },
  production: { label: "Production", accent: "#8A6B4F" },
  ceo: { label: "CEO", accent: "#6B4F8A" },
  training: { label: "Training", accent: "#D4A037" },
  combat: { label: "Combat", accent: "#C44536" },
  dog_sport: { label: "Dog Sport", accent: "#A65B3A" },
  dutchie: { label: "Dutchie", accent: "#3A8F9C" },
  recovery: { label: "Recovery", accent: "#4A9A8A" },
  rest: { label: "Rest", accent: "#5B7A6F" },
};

const NORMAL = [MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, SUNDAY];
const RECOVERY = [REC_MON, REC_TUE, REC_WED_BASE, REC_THU, REC_FRI, REC_SAT, REC_SUN];
const WATER_GOALS = [1, 2, 3, 4, 5, 6, 7, 8];

function parseTime(t) {
  if (!t) return 0;
  const [time, period] = t.split(" ");
  let [h, m] = time.split(":").map(Number);
  if (period === "PM" && h !== 12) h += 12;
  if (period === "AM" && h === 12) h = 0;
  return h + m / 60;
}
function calcWorkHours(s) {
  let t = 0; s.forEach(b => { if (b.work && b.time && b.end) t += parseTime(b.end) - parseTime(b.time); }); return t;
}

export default function App() {
  const [day, setDay] = useState(0);
  const [expanded, setExpanded] = useState(null);
  const [water, setWater] = useState(0);
  const [checked, setChecked] = useState({});
  const [showHrs, setShowHrs] = useState(false);
  const [weekA, setWeekA] = useState(true);
  const [recWeek, setRecWeek] = useState(false);

  const SCH = recWeek ? RECOVERY : NORMAL;
  const wkTotal = SCH.reduce((s, d) => s + calcWorkHours(d), 0);
  const sched = SCH[day];
  const dH = calcWorkHours(sched);
  const done = Object.values(checked).filter(Boolean).length;
  const pct = sched.length > 0 ? Math.round((done / sched.length) * 100) : 0;
  const sw = (i) => { setDay(i); setChecked({}); setExpanded(null); setWater(0); };
  const mono = "'JetBrains Mono', monospace";

  return (
    <div style={{ fontFamily: "'Crimson Pro','Georgia',serif", minHeight: "100vh", background: recWeek ? "linear-gradient(175deg,#142020 0%,#1d2a28 40%,#17221f 100%)" : "linear-gradient(175deg,#1a1814 0%,#2a2520 40%,#1e1b17 100%)", color: "#E8E0D4", padding: "24px 16px", maxWidth: 720, margin: "0 auto" }}>
      <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

      <div style={{ textAlign: "center", marginBottom: 16 }}>
        <div style={{ fontFamily: mono, fontSize: 10, letterSpacing: 4, color: recWeek ? "#4A9A8A" : "#8B7355", textTransform: "uppercase", marginBottom: 6 }}>6Phene · Protector Program</div>
        <h1 style={{ fontSize: 28, fontWeight: 300, margin: 0, letterSpacing: 1, color: "#E8D5B7" }}>{recWeek ? "Recovery Week" : "Weekly Schedule"}</h1>
        <div style={{ fontSize: 11, color: "#7A7060", marginTop: 4, fontFamily: mono }}>5 AM → 9:30 PM · 6 weeks on / 1 week off</div>
      </div>

      {/* Recovery toggle */}
      <div style={{ background: recWeek ? "rgba(74,154,138,0.15)" : "rgba(74,154,138,0.05)", borderRadius: 10, padding: 12, marginBottom: 14, border: `1px solid ${recWeek ? "rgba(74,154,138,0.4)" : "rgba(74,154,138,0.15)"}` }}>
        <div style={{ fontFamily: mono, fontSize: 9, color: "#4A9A8A", letterSpacing: 2, textTransform: "uppercase", textAlign: "center", marginBottom: 8 }}>Training Cycle</div>
        <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
          <button onClick={() => setRecWeek(false)} style={{ background: !recWeek ? "#8B7355" : "rgba(139,115,85,0.12)", color: !recWeek ? "#1a1814" : "#8B7355", border: `1px solid ${!recWeek ? "transparent" : "rgba(139,115,85,0.3)"}`, borderRadius: 8, padding: "8px 14px", fontFamily: mono, fontSize: 10, fontWeight: !recWeek ? 600 : 400, cursor: "pointer" }}>💪 TRAINING</button>
          <button onClick={() => setRecWeek(true)} style={{ background: recWeek ? "#4A9A8A" : "rgba(74,154,138,0.12)", color: recWeek ? "#1a1814" : "#4A9A8A", border: `1px solid ${recWeek ? "transparent" : "rgba(74,154,138,0.3)"}`, borderRadius: 8, padding: "8px 14px", fontFamily: mono, fontSize: 10, fontWeight: recWeek ? 600 : 400, cursor: "pointer" }}>✨ RECOVERY</button>
        </div>
      </div>

      {/* Coach rotation — training only */}
      {!recWeek && (
        <div style={{ background: "rgba(196,69,54,0.08)", borderRadius: 10, padding: 12, marginBottom: 14, border: "1px solid rgba(196,69,54,0.2)" }}>
          <div style={{ fontFamily: mono, fontSize: 9, color: "#C44536", letterSpacing: 2, textTransform: "uppercase", textAlign: "center", marginBottom: 8 }}>Coach Rotation · Sambo always coached</div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            <button onClick={() => setWeekA(true)} style={{ background: weekA ? "#C44536" : "rgba(196,69,54,0.12)", color: weekA ? "#1a1814" : "#C44536", border: `1px solid ${weekA ? "transparent" : "rgba(196,69,54,0.3)"}`, borderRadius: 8, padding: "8px 14px", fontFamily: mono, fontSize: 11, fontWeight: weekA ? 600 : 400, cursor: "pointer", lineHeight: 1.3, textAlign: "center" }}>WEEK A<br /><span style={{ fontSize: 9, opacity: 0.8 }}>🥊 BOXING FRI</span></button>
            <button onClick={() => setWeekA(false)} style={{ background: !weekA ? "#6B4F8A" : "rgba(107,79,138,0.12)", color: !weekA ? "#1a1814" : "#D5B9DD", border: `1px solid ${!weekA ? "transparent" : "rgba(107,79,138,0.3)"}`, borderRadius: 8, padding: "8px 14px", fontFamily: mono, fontSize: 11, fontWeight: !weekA ? 600 : 400, cursor: "pointer", lineHeight: 1.3, textAlign: "center" }}>WEEK B<br /><span style={{ fontSize: 9, opacity: 0.8 }}>🦵 MT MON/WED</span></button>
          </div>
        </div>
      )}

      {recWeek && (
        <div style={{ background: "rgba(74,154,138,0.08)", borderRadius: 10, padding: 14, marginBottom: 14, border: "1px solid rgba(74,154,138,0.25)" }}>
          <div style={{ fontFamily: mono, fontSize: 10, color: "#4A9A8A", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>✨ Recovery Week</div>
          <div style={{ fontSize: 12, color: "#A8C4BF", lineHeight: 1.7 }}>Zero combat. Light yoga & walks. Pro massage Tuesday. Dog bite night + Sat training continue. Sleep 7.5+ hrs.</div>
        </div>
      )}

      {/* Days */}
      <div style={{ display: "flex", gap: 5, justifyContent: "center", marginBottom: 8, flexWrap: "wrap" }}>
        {DAYS.map((d, i) => {
          const a = day === i;
          const ds = [2, 5].includes(i);
          const c = i === 6 ? "#5B7A6F" : ds ? "#A65B3A" : [0,1,3,4].includes(i) ? (recWeek ? "#4A9A8A" : "#C44536") : "#8B7355";
          const coach = !recWeek && ((i===1||i===3)||(weekA&&i===4)||(!weekA&&(i===0||i===2)));
          return <button key={d} onClick={() => sw(i)} style={{ background: a ? c : "rgba(139,115,85,0.12)", color: a ? "#1a1814" : "#8B7355", border: `1px solid ${a?"transparent":"rgba(139,115,85,0.25)"}`, borderRadius: 8, padding: "8px 12px", fontFamily: mono, fontSize: 12, fontWeight: a ? 600 : 400, cursor: "pointer", position: "relative" }}>
            {d}
            {ds && <span style={{ position: "absolute", top: -4, right: -4, fontSize: 9 }}>🐺</span>}
            {coach && <span style={{ position: "absolute", bottom: -2, left: "50%", transform: "translateX(-50%)", fontSize: 8, color: a ? "#1a1814" : "#C44536", fontWeight: 700 }}>●</span>}
          </button>;
        })}
      </div>

      <div style={{ textAlign: "center", marginBottom: 14, fontFamily: mono, fontSize: 10, color: "#7A7060" }}>{dH.toFixed(1)} WORK HRS · <span style={{ color: "#5B8A4F" }}>~7.5 HRS SLEEP</span></div>

      {/* Weekly totals */}
      <div onClick={() => setShowHrs(!showHrs)} style={{ background: "rgba(107,79,138,0.1)", borderRadius: 10, padding: 12, marginBottom: 12, border: "1px solid rgba(107,79,138,0.2)", cursor: "pointer" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: mono, fontSize: 10, color: "#6B4F8A", letterSpacing: 2, textTransform: "uppercase" }}>📈 Weekly</span>
          <span style={{ fontFamily: mono, fontSize: 12, color: "#D5B9DD", fontWeight: 600 }}>{wkTotal.toFixed(1)} work hrs</span>
        </div>
        {showHrs && <div style={{ marginTop: 10, fontFamily: mono, fontSize: 10, color: "#A89A88", lineHeight: 1.9 }}>{DAYS.map((d,i) => <div key={d} style={{ display: "flex", justifyContent: "space-between" }}><span>{d}</span><span>{calcWorkHours(SCH[i]).toFixed(1)} hrs</span></div>)}</div>}
      </div>

      {/* Water */}
      <div style={{ background: "rgba(79,107,138,0.1)", borderRadius: 10, padding: 12, marginBottom: 14, border: "1px solid rgba(79,107,138,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: mono, fontSize: 10, color: "#4F6B8A", letterSpacing: 2, textTransform: "uppercase" }}>💧 Water</span>
          <span style={{ fontFamily: mono, fontSize: 11, color: "#B9D4DD", fontWeight: 600 }}>{water}/8</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>{WATER_GOALS.map((g,i) => <button key={i} onClick={() => setWater(i<water?i:i+1)} style={{ width: 30, height: 30, borderRadius: 6, border: "1px solid rgba(79,107,138,0.3)", background: i<water?"rgba(79,107,138,0.35)":"rgba(79,107,138,0.08)", color: i<water?"#B9D4DD":"#4F6B8A", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono }}>{i<water?"💧":<span style={{ fontSize: 9 }}>{g}</span>}</button>)}</div>
      </div>

      {/* Progress */}
      <div style={{ background: "rgba(139,115,85,0.1)", borderRadius: 10, padding: 12, marginBottom: 14, border: "1px solid rgba(139,115,85,0.15)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontFamily: mono, fontSize: 10, color: "#8B7355", letterSpacing: 2, textTransform: "uppercase" }}>Progress</span>
          <span style={{ fontFamily: mono, fontSize: 11, color: "#E8D5B7", fontWeight: 600 }}>{done}/{sched.length}</span>
        </div>
        <div style={{ height: 4, background: "rgba(139,115,85,0.15)", borderRadius: 3, overflow: "hidden" }}><div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#8B7355,#C4A76C)", borderRadius: 3 }} /></div>
      </div>

      {/* Blocks */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {sched.map((b, i) => {
          const cat = CATEGORIES[b.category] || CATEGORIES.home;
          const ex = expanded === i;
          const ck = checked[i];
          const cm = b.category === "combat";
          const dt = b.category === "dutchie";
          const rc = b.category === "recovery";
          return (
            <div key={i} style={{ background: ex ? (cm?"rgba(196,69,54,0.12)":dt?"rgba(58,143,156,0.1)":rc?"rgba(74,154,138,0.12)":"rgba(139,115,85,0.1)") : "rgba(255,255,255,0.02)", borderRadius: 10, border: `1px solid ${ex?cat.accent+"55":"rgba(255,255,255,0.04)"}`, overflow: "hidden", transition: "all 0.2s", opacity: ck ? 0.5 : 1 }}>
              <div onClick={() => setExpanded(ex?null:i)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", cursor: "pointer" }}>
                <div onClick={e => { e.stopPropagation(); setChecked(p => ({...p,[i]:!p[i]})); }} style={{ width: 17, height: 17, borderRadius: 4, border: `2px solid ${ck?cat.accent:"rgba(139,115,85,0.3)"}`, background: ck?cat.accent:"transparent", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>{ck && <span style={{ color: "#1a1814", fontSize: 10, fontWeight: 700 }}>✓</span>}</div>
                <div style={{ width: 3, height: 28, borderRadius: 2, background: cat.accent, flexShrink: 0 }} />
                <div style={{ fontFamily: mono, fontSize: 10, color: "#7A7060", width: 60, flexShrink: 0, lineHeight: 1.3 }}>{b.time}</div>
                <span style={{ fontSize: 15, flexShrink: 0 }}>{b.icon}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: ck?"#7A7060":cm?"#E8B0A5":dt?"#9AD4DE":rc?"#A8C4BF":"#E8D5B7", textDecoration: ck?"line-through":"none", lineHeight: 1.3 }}>{b.label}</div>
                  {b.work && <span style={{ fontFamily: mono, fontSize: 8, color: cat.accent, letterSpacing: 1, textTransform: "uppercase" }}>work</span>}
                </div>
                <span style={{ color: "#7A7060", fontSize: 9, transform: ex?"rotate(180deg)":"rotate(0deg)", transition: "transform 0.2s" }}>▼</span>
              </div>
              {ex && (
                <div style={{ padding: "0 12px 12px", marginLeft: 40, borderTop: `1px solid ${cat.accent}33`, paddingTop: 10 }}>
                  <div style={{ fontSize: 11, color: "#A89A88", marginBottom: b.reminder?8:0, lineHeight: 1.6 }}>
                    {b.time && <span style={{ fontFamily: mono, fontSize: 9, color: "#7A7060", background: "rgba(139,115,85,0.1)", padding: "2px 6px", borderRadius: 4, marginRight: 8 }}>{b.time} — {b.end}</span>}
                    {b.desc}
                  </div>
                  {b.reminder && <div style={{ background: cat.accent+"1A", border: `1px solid ${cat.accent}40`, borderRadius: 6, padding: "8px 10px", fontSize: 10, fontFamily: mono, color: cat.accent, whiteSpace: "pre-line", lineHeight: 1.7 }}>{b.reminder}</div>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: "center", marginTop: 20, paddingTop: 12, borderTop: "1px solid rgba(139,115,85,0.1)", fontFamily: mono, fontSize: 9, color: "#4A4238", letterSpacing: 1, lineHeight: 1.9 }}>
        {wkTotal.toFixed(1)} WORK HRS · 6 ON / 1 OFF · 🐱 FED 3× · 💧 CHANGED 2× · ♨️ STEAM NIGHTLY<br />
        ● = COACHED · 🐺 = DOG SPORT · ✂️ = BI-WEEKLY GROOMING
      </div>
    </div>
  );
}
