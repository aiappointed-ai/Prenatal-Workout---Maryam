import { useState } from "react";

const workoutPlan = {
  week1: {
    label: "Week 1 — Build the Foundation",
    theme: "Establish breathing, posture & gentle activation",
    days: [
      {
        day: "Day 1", title: "Core Breathwork + Lower Body",
        duration: "30 min", sweat: "💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "March in Place", reps: "2 min", note: "" },
              { name: "Hip Circles", reps: "1 min each side", note: "Hands on hips, draw big slow circles" },
              { name: "Cat-Cow Stretch", reps: "1 min", note: "On hands and knees — inhale to drop belly, exhale to round spine" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Diaphragmatic Breathing", reps: "10 breaths", note: "Sit tall or stand. Inhale through nose — let belly expand outward. Exhale slowly through mouth — gently draw navel in. Do not force or crunch." },
              { name: "Sumo Squat", reps: "12 reps × 3 sets", note: "Wide stance, toes pointed out at 45°. Lower until thighs are parallel. Keep chest tall, heels on the floor." },
              { name: "Glute Bridge", reps: "15 reps × 3 sets", note: "Lie on back (only in first trimester). Feet flat, hip-width. Drive through heels to lift hips. Squeeze glutes at the top, lower slowly." },
              { name: "Side-Lying Clamshell", reps: "15 reps each side × 2 sets", note: "Lie on your side, knees bent at 90°. Keep feet stacked and pelvis still. Lift top knee as high as possible without rolling hips back." },
              { name: "Bird Dog", reps: "10 reps each side × 2 sets", note: "Start on hands and knees, wrists under shoulders, knees under hips. Extend opposite arm and leg at the same time, keeping back flat and hips level. Hold 2 sec, return slowly." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Deep Squat Hold", reps: "30 sec", note: "Hold a door frame or sturdy surface. Let hips sink below knees — great for hip and pelvic mobility." },
              { name: "Figure-4 Stretch (Seated or Standing)", reps: "1 min each side", note: "Cross one ankle over the opposite knee. Sit back as if into a chair or hold a wall for balance. Feel the stretch in the outer glute." },
              { name: "Standing Hip Flexor Stretch", reps: "45 sec each side", note: "Step one foot forward into a lunge stance, back leg extended. Shift weight forward gently until you feel a stretch in the front of the back hip." },
            ]
          }
        ]
      },
      {
        day: "Day 2", title: "Upper Body + Posture",
        duration: "30 min", sweat: "💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Arm Circles", reps: "1 min forward, 1 min backward", note: "" },
              { name: "Chest Opener Stretch", reps: "1 min", note: "Clasp hands behind back, open chest upward" },
              { name: "Neck Rolls", reps: "30 sec each direction", note: "Slow and controlled — never force range" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Wall or Elevated Push-Up", reps: "15 reps × 3 sets", note: "Place hands on wall (easier) or on a counter/sturdy table (harder). Body forms a straight line from head to heels. Lower chest toward surface, push back up. Keep core gently engaged." },
              { name: "Resistance Band Row (or Towel Row)", reps: "12 reps × 3 sets", note: "Anchor a band at chest height or hold both ends of a towel looped around a door handle. Pull elbows back, squeezing shoulder blades together at the end." },
              { name: "Lateral Arm Raises", reps: "12 reps × 3 sets", note: "Hold light dumbbells or water bottles at your sides. Raise arms out to shoulder height, lower slowly. Don't shrug." },
              { name: "Bicep Curl", reps: "12 reps × 3 sets", note: "Palms forward, elbows at your sides. Curl slowly up, lower for 3 counts." },
              { name: "Seated Band Pull-Apart", reps: "15 reps × 3 sets", note: "Sit tall with a long spine against a high-back chair or sit upright on a bench. Hold a light resistance band at chest height with arms extended. Pull band apart by squeezing shoulder blades together. Focus on posture — this exercise is as much about opening the chest as it is about pulling." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Thread the Needle Stretch", reps: "1 min each side", note: "On hands and knees, slide one arm under your body along the floor. Feel the stretch through the upper back and shoulder." },
              { name: "Doorway or Wall Chest Stretch", reps: "1 min", note: "Place forearms on a doorframe at 90°. Lean forward gently until you feel a stretch across the chest." },
              { name: "Seated Thoracic Rotation", reps: "30 sec each side", note: "Sit on the edge of a chair, feet flat. Place one hand behind your head. Rotate your upper body to that side — hips stay forward." },
              { name: "Standing Shoulder Crossover", reps: "45 sec each side", note: "Pull one arm across your chest and hold with the opposite hand. Keep shoulder down, breathe steadily." },
            ]
          }
        ]
      },
      {
        day: "Day 3", title: "Active Recovery + Stretch",
        duration: "30 min", sweat: "💧",
        sections: [
          {
            label: "Active Movement", icon: "🚶",
            items: [
              { name: "Brisk Walk", reps: "15–20 min at moderate pace", note: "Conversational pace — you should be able to speak in full sentences." },
            ]
          },
          {
            label: "Supplemental Work", icon: "💪",
            items: [
              { name: "Standing Calf Raises", reps: "15 reps × 2 sets", note: "Supports circulation and reduces ankle swelling. Hold a wall for balance. Rise up on toes, lower slowly." },
              { name: "Seated Core Breathing", reps: "10 deep cycles × 2 sets", note: "Sit tall. Inhale — feel your ribcage expand in all directions (front, sides, back). Exhale — gently draw navel in without crunching. This is your deepest core muscle activating safely." },
              { name: "Hip Hinge Practice", reps: "10 reps × 2 sets", note: "Stand with feet hip-width. Push hips back as if closing a drawer, keeping back flat and chest up. Return to standing. This teaches proper deadlift mechanics and protects the low back." },
            ]
          },
          {
            label: "Stretching", icon: "🧊",
            items: [
              { name: "Standing Quad Stretch", reps: "1 min each side", note: "Hold a wall, bend one knee and hold ankle behind you. Keep knees together. Gentle front-of-thigh release." },
              { name: "Seated Butterfly Stretch", reps: "2 min", note: "Sit on the floor, bring soles of feet together, let knees fall out to the sides. Sit tall, breathe deeply. Don't push knees down." },
              { name: "Seated Hamstring Stretch", reps: "45 sec each side", note: "Extend one leg, bend the other. Sit tall and lean forward from the hips — not the waist. You should feel a gentle pull behind the extended leg." },
              { name: "Chest-Open Side Stretch", reps: "45 sec each side", note: "Stand with feet hip-width. Reach one arm overhead and lean gently to the opposite side. Keep hips square, breathe into the stretch." },
              { name: "Standing Figure-4 Stretch", reps: "1 min each side", note: "Cross ankle over opposite knee, sit back into a slight squat position while holding a wall. Opens outer hip and glute." },
            ]
          }
        ]
      },
      {
        day: "Day 4", title: "Full Body Circuit",
        duration: "35 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "March in Place + Arm Swings", reps: "2 min", note: "" },
              { name: "Lateral Side Steps", reps: "1 min", note: "Step side to side in a wide stance" },
              { name: "Hip Hinge Practice", reps: "1 min", note: "Slow and deliberate — prep for deadlift movements" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Goblet Squat (bodyweight or light DB)", reps: "12 reps × 3 sets", note: "Hold weight at chest height, elbows pointing down. Squat with chest tall, heels on the floor, and knees tracking over toes." },
              { name: "Incline Push-Up (on counter)", reps: "12 reps × 3 sets", note: "Counter height keeps chest supported as bump grows. Body in a straight line — squeeze glutes and keep hips from sagging." },
              { name: "Reverse Lunge", reps: "10 reps each leg × 3 sets", note: "Step one foot back and lower the back knee toward the floor. Front knee tracks over toes. Push through the front heel to return." },
              { name: "Bent Over Row (both arms)", reps: "12 reps × 3 sets", note: "Hinge at hips until chest is slightly forward, back flat. Pull dumbbells to ribcage, squeezing shoulder blades. Lower with control." },
              { name: "Pallof Press (band or isometric hold)", reps: "10 reps × 3 sets each side", note: "Anchor a band at chest height to your side. Stand sideways to the anchor, feet shoulder-width. Hold band at chest. Press hands straight out in front, then return. The goal is to resist rotation — your core works without any crunching motion." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Figure-4 Stretch", reps: "1 min each side", note: "Cross ankle over opposite knee, lean back into a gentle squat. Hold wall for balance." },
              { name: "Hip Flexor Stretch (Split Stance)", reps: "1 min each side", note: "Step one foot forward into a lunge. Keep back leg extended, shift weight gently forward." },
              { name: "Chest and Shoulder Opener", reps: "1 min", note: "Clasp hands behind back, open chest forward and upward. Breathe deeply." },
              { name: "Deep Breathing", reps: "2 min", note: "Stand or sit tall. Inhale 4 counts, exhale 6 counts. Let your nervous system reset." },
            ]
          }
        ]
      },
      {
        day: "Day 5", title: "Light Active Recovery",
        duration: "25 min", sweat: "💧",
        restDay: false,
        sections: [
          {
            label: "Light Movement", icon: "🚶",
            items: [
              { name: "Easy Walk (outdoor or indoor)", reps: "10–15 min", note: "Gentle pace — this is recovery, not a workout. Focus on breathing and posture." },
            ]
          },
          {
            label: "Mobility & Stretching", icon: "💪",
            items: [
              { name: "Standing Hip Circles", reps: "1 min each direction", note: "Hands on hips, draw large slow circles. Keep feet planted." },
              { name: "Wall Calf Stretch", reps: "1 min each side", note: "Press hands against wall, step one foot back with heel on the floor. Lean forward to stretch the calf." },
              { name: "Seated Inner Thigh Stretch (Butterfly)", reps: "2 min", note: "Soles together, sit tall. Breathe into the inner thighs — no bouncing." },
              { name: "Upper Back Stretch (Rounded Arms)", reps: "45 sec", note: "Interlace fingers in front of you, round the upper back forward and reach arms away from chest. Feel the stretch between the shoulder blades." },
              { name: "Standing Chest Opener", reps: "1 min", note: "Clasp hands behind back, gently squeeze shoulder blades and open chest forward. Hold and breathe." },
              { name: "Deep Belly Breathing", reps: "10 slow cycles", note: "Seated or standing. Inhale — belly expands. Exhale — gently draw navel in. This is also your core reset." },
            ]
          }
        ]
      },
    ]
  },
  week2: {
    label: "Week 2 — Build Strength",
    theme: "Add load and intensity with pregnancy-safe progressions",
    days: [
      {
        day: "Day 1", title: "Lower Body Power",
        duration: "35 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "March in Place + High Knees", reps: "2 min", note: "" },
              { name: "Hip Circles", reps: "1 min each direction", note: "" },
              { name: "Leg Swings (front to back)", reps: "30 sec each leg", note: "Hold a wall, swing leg forward and back in a controlled arc" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Sumo Deadlift (DB or KB)", reps: "10 reps × 3 sets", note: "Wide stance, toes pointed out. Hold weight between legs. Hinge at hips, keeping back flat and chest lifted. Press the floor away to stand up. Do not round the lower back." },
              { name: "Lateral Band Walk", reps: "15 steps each direction × 3 sets", note: "Place band just above knees. Sit into a slight squat. Step side to side maintaining tension — don't let feet come together completely." },
              { name: "Single Leg Glute Bridge", reps: "12 reps each side × 3 sets", note: "Lie on back, one knee bent, one leg extended. Drive through the planted heel. Keep hips level — don't let the lifted-leg side drop." },
              { name: "Reverse Lunge to Knee Drive", reps: "10 reps each leg × 3 sets", note: "Step back into a lunge, then as you return, drive the back knee up to hip height. Slow and controlled — hold a wall if needed for balance." },
              { name: "Standing Calf Raise", reps: "20 reps × 3 sets", note: "Hold wall. Rise onto toes, pause, lower slowly for 3 counts. Supports circulation." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Figure-4 Stretch", reps: "90 sec each side", note: "Cross ankle over knee, sit back with support. Hold wall." },
              { name: "Standing Quad Stretch", reps: "1 min each side", note: "Hold wall, pull ankle to glute gently." },
              { name: "Deep Belly Breathing", reps: "2 min", note: "Inhale 4, exhale 6. Reset your core and nervous system." },
            ]
          }
        ]
      },
      {
        day: "Day 2", title: "Upper Body + Core",
        duration: "35 min", sweat: "💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Arm Swings + Shoulder Rolls", reps: "2 min", note: "" },
              { name: "Thoracic Rotation (Seated or Standing)", reps: "1 min each side", note: "Keep hips square, rotate upper back only" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Incline Push-Up", reps: "15 reps × 3 sets", note: "Progressing from wall push-up — use a slightly lower surface than Week 1 (e.g. sturdy table instead of counter). Maintain a straight body line throughout." },
              { name: "Overhead Press (DB)", reps: "12 reps × 3 sets", note: "Stand or sit tall. Press dumbbells from shoulder height to overhead, exhale on the lift. Do not hold your breath or arch your low back." },
              { name: "Single Arm Row", reps: "12 reps each side × 3 sets", note: "Hinge forward with one hand on knee or table for support. Pull dumbbell to ribcage, elbow brushing your side. Lower slowly." },
              { name: "Modified Dead Bug", reps: "8 reps × 3 sets", note: "Lie on back (first trimester only). Arms reach to ceiling. Slowly lower one arm overhead while keeping the opposite leg extended low — do not let back arch off the floor. Return and switch. No crunching involved — this is deep core control." },
              { name: "Seated Band Pull-Apart", reps: "15 reps × 3 sets", note: "Sit tall against a high-back chair or upright on a bench. Hold band at chest height, arms extended. Pull band apart by driving elbows back and squeezing between shoulder blades. Posture is everything here — stay lifted." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Chest Opener on Chair", reps: "1 min", note: "Sit on edge of chair, clasp hands behind back, open chest and breathe deeply." },
              { name: "Thread the Needle", reps: "1 min each side", note: "On hands and knees — slide one arm along the floor under your body." },
              { name: "Seated Thoracic Rotation", reps: "30 sec each side", note: "Sit upright, rotate upper body, keep hips square." },
            ]
          }
        ]
      },
      {
        day: "Day 3", title: "Active Recovery + Full Body Mobility",
        duration: "35 min", sweat: "💧",
        sections: [
          {
            label: "Cardio", icon: "🚶",
            items: [
              { name: "Brisk Walk", reps: "15 min", note: "Moderate pace — slight elevation in breathing is good." },
            ]
          },
          {
            label: "Supplemental Work", icon: "💪",
            items: [
              { name: "Standing Calf Raises", reps: "20 reps × 2 sets", note: "Supports circulation. Slow and controlled." },
              { name: "Seated Core Breathing — Advanced", reps: "10 deep cycles × 3 sets", note: "Sit tall. On every exhale, draw the navel in AND lift the pelvic floor gently upward (imagine lifting a blueberry internally). Hold the exhale for 3 counts. Fully release on every inhale — the release is just as important as the contraction." },
              { name: "Hip Hinge + Reach", reps: "10 reps × 2 sets", note: "Stand, hinge at hips keeping back flat. As you hinge, reach one arm forward and the opposite arm back slightly for spinal extension awareness. Return to standing." },
              { name: "Lateral Step Touch", reps: "45 sec × 3 rounds", note: "Low impact cardio burst. Step side to side with a tap — add arm swings overhead for extra heart rate." },
              { name: "Incline Push-Up Hold (Isometric)", reps: "20 sec hold × 3 sets", note: "Hold the top position of an incline push-up. Squeeze everything — glutes, core, shoulders. Breathe steadily." },
              { name: "Reverse Lunge (bodyweight)", reps: "10 each leg × 2 sets", note: "Keep it controlled. This is a recovery day — focus on form, not load." },
            ]
          },
          {
            label: "Stretching", icon: "🧊",
            items: [
              { name: "Hip Flexor Stretch (Split Stance)", reps: "1 min each side", note: "" },
              { name: "Seated Butterfly", reps: "2 min", note: "Feet together, let knees fall. Sit tall — don't round forward." },
              { name: "Standing Side Stretch", reps: "45 sec each side", note: "Reach one arm overhead, lean to opposite side. Breathe into the ribcage." },
            ]
          }
        ]
      },
      {
        day: "Day 4", title: "Full Body Low-Impact Circuit",
        duration: "35 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Squat to Overhead Reach", reps: "1 min", note: "Lower into squat, reach arms up as you stand" },
              { name: "Step Touches", reps: "1 min", note: "Side to side — warm up the hips and heart rate" },
              { name: "Thoracic Opener", reps: "1 min", note: "Hands behind head, gently arch upper back over them" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Squat to Overhead Press", reps: "12 reps × 3 sets", note: "Hold DBs at shoulders. Lower into squat, then press overhead as you stand. Exhale on the press." },
              { name: "Step Touch Side to Side", reps: "45 sec × 3 rounds", note: "Low impact cardio burst between strength sets." },
              { name: "Reverse Lunge + Curl", reps: "10 reps each leg × 3 sets", note: "Step back into lunge. As you lunge down, curl dumbbells up. Return to standing, lower the weights." },
              { name: "Seated Inner Thigh Squeeze", reps: "15 reps × 3 sets", note: "Sit on a chair, place a pillow or folded towel between knees. Squeeze for 3 counts, release fully. Works adductors and supports pelvic stability." },
              { name: "Standing Pallof Hold", reps: "30 sec each side × 3 sets", note: "Band anchored at chest height to your side. Hold band at chest, arms pressed forward. Resist the band pulling you into rotation. Breathe steadily — don't hold breath." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Figure-4 Stretch", reps: "1 min each side", note: "" },
              { name: "Hip Flexor Stretch", reps: "1 min each side", note: "" },
              { name: "Chest + Shoulder Opener", reps: "1 min", note: "Hands clasped behind back, open chest. Breathe deeply." },
            ]
          }
        ]
      },
      {
        day: "Day 5", title: "Light Active Recovery",
        duration: "25 min", sweat: "💧",
        sections: [
          {
            label: "Movement", icon: "🚶",
            items: [
              { name: "Easy Walk", reps: "15 min", note: "Gentle pace, focus on upright posture and breathing." },
            ]
          },
          {
            label: "Mobility", icon: "💪",
            items: [
              { name: "Hip Circles", reps: "1 min each direction", note: "" },
              { name: "Calf Raises (slow)", reps: "15 × 2 sets", note: "Circulation support — hold wall." },
              { name: "Seated Core Breathing", reps: "10 cycles", note: "Inhale wide, exhale and gently draw navel in." },
            ]
          },
          {
            label: "Stretching", icon: "🧊",
            items: [
              { name: "Butterfly Stretch", reps: "2 min", note: "" },
              { name: "Chest Opener", reps: "1 min", note: "Hands behind back, open chest." },
              { name: "Standing Side Stretch", reps: "45 sec each side", note: "" },
            ]
          }
        ]
      },
    ]
  },
  week3: {
    label: "Week 3 — Intensity Up",
    theme: "Increase reps, add challenge, maintain form",
    days: [
      {
        day: "Day 1", title: "Lower Body Burnout",
        duration: "40 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Walk in Place + Butt Kicks", reps: "2 min", note: "" },
              { name: "Dynamic Hip Circles", reps: "1 min each direction", note: "" },
              { name: "Lateral Leg Swings", reps: "1 min each leg", note: "Hold wall, swing leg side to side in a controlled arc" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Goblet Squat", reps: "15 reps × 4 sets", note: "Increase weight from Week 2. Chest proud, heels down, elbows inside knees at the bottom." },
              { name: "Romanian Deadlift (DB)", reps: "12 reps × 3 sets", note: "Stand hip-width. Push hips back and lower DBs along the front of legs, keeping back flat. Stop when you feel hamstring tension, then drive hips forward to stand." },
              { name: "Sumo Squat Pulse", reps: "30 sec × 3 sets", note: "Stay in the bottom half of the squat and pulse with small controlled movements. Feel the inner thighs and glutes working." },
              { name: "Glute Bridge March", reps: "10 reps each leg × 3 sets", note: "Get into a glute bridge position with hips lifted. Slowly lift one foot off the floor, lower it, then lift the other. Hips must stay completely level throughout." },
              { name: "Calf Raise + Hold", reps: "15 reps + 10 sec hold × 3 sets", note: "After 15 raises, hold at the top for 10 seconds. Slow eccentric on the way down." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Figure-4 Stretch", reps: "2 min each side", note: "" },
              { name: "Seated Hamstring Stretch", reps: "1 min each side", note: "Extend leg, lean from hips — not the waist." },
              { name: "Standing Side Stretch", reps: "45 sec each side", note: "" },
              { name: "Deep Breathing Reset", reps: "2 min", note: "Inhale 4, exhale 6. Let the body slow down." },
            ]
          }
        ]
      },
      {
        day: "Day 2", title: "Push/Pull Upper Body",
        duration: "35 min", sweat: "💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Arm Crossovers", reps: "1 min", note: "Swing arms across body, alternating which is on top" },
              { name: "Band Pull-Apart Warmup", reps: "15 reps", note: "Light band, slow and controlled — open chest" },
              { name: "Shoulder Circles", reps: "1 min each direction", note: "" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Incline Push-Up (lower surface)", reps: "15 reps × 4 sets", note: "Progress surface closer to floor — e.g. a low bench or coffee table edge. Body stays rigid throughout." },
              { name: "Bent Over Row (both arms)", reps: "15 reps × 3 sets", note: "Heavier than Week 2. Hinge at hips, keep back neutral, pull both DBs to ribcage simultaneously." },
              { name: "Arnold Press", reps: "12 reps × 3 sets", note: "Hold DBs in front of shoulders, palms facing you. As you press up, rotate palms forward to finish with arms overhead. Reverse on the way down. Rotates through the shoulder safely." },
              { name: "Hammer Curl", reps: "12 reps × 3 sets", note: "Palms face each other (neutral grip). Curl up, exhale at the top, lower for 3 counts." },
              { name: "Tricep Kickback", reps: "12 reps × 3 sets", note: "Hinge slightly forward, upper arm parallel to floor. Extend forearm straight back, squeeze at the top. Lower slowly." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Cross-Body Shoulder Stretch", reps: "1 min each side", note: "Pull arm across chest. Keep shoulder down." },
              { name: "Doorway Chest Stretch", reps: "1 min", note: "Forearms on frame at 90°, lean forward gently." },
              { name: "Deep Breathing", reps: "2 min", note: "" },
            ]
          }
        ]
      },
      {
        day: "Day 3", title: "Cardio + Core Focus",
        duration: "35 min", sweat: "💧💧",
        sections: [
          {
            label: "Cardio", icon: "🚶",
            items: [
              { name: "Brisk Walk with Intervals", reps: "20 min", note: "Alternate 2 min moderate pace + 1 min brisk. Can you hold a conversation? That's your intensity guide." },
            ]
          },
          {
            label: "Core Circuit", icon: "💪",
            items: [
              { name: "Seated Core Breathing — Advanced Hold", reps: "10 cycles × 3 sets", note: "On exhale, draw navel in and hold for 5 full seconds before releasing. Inhale fully between reps. This works the transverse abdominis — your deepest abdominal layer." },
              { name: "Standing Pallof Press", reps: "12 reps each side × 3 sets", note: "Band anchored at chest height. Stand sideways, press arms straight out and in. Resist all rotation. This is anti-rotation core training — safe and effective throughout pregnancy." },
              { name: "Dead Bug (Modified — First Trimester)", reps: "8 reps × 3 sets", note: "Lie on back. Lower one arm overhead + opposite leg low, keeping low back pressed to floor. Return, switch sides. If second trimester or beyond, skip the floor portion and perform seated leg extensions instead." },
              { name: "Seated Leg Extension (Core Focus)", reps: "10 reps each leg × 3 sets", note: "Sit on edge of chair, sit tall, hands on thighs. Slowly extend one leg straight, hold 2 sec, lower. The goal is keeping the pelvis completely still while the leg moves — this is deep core stabilization." },
              { name: "Hip Hinge + Opposite Arm Reach", reps: "10 reps × 3 sets", note: "Hinge at hips, back flat. Extend one arm straight forward, hold 3 sec, return. Alternate sides. Builds posterior chain strength and spinal stability." },
              { name: "Side-Lying Hip Abduction", reps: "15 reps each side × 2 sets", note: "Lie on side, body straight. Lift top leg to hip height (not higher), lower slowly. Works outer glute — supports pelvis and low back." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Hip Flexor Stretch", reps: "1 min each side", note: "" },
              { name: "Deep Squat Hold", reps: "2 min (with support)", note: "Hold doorframe. Let hips open and pelvic floor release." },
              { name: "Standing Calf Stretch", reps: "1 min each side", note: "Hands on wall, heel flat on floor." },
            ]
          }
        ]
      },
      {
        day: "Day 4", title: "Full Body Circuit (4 Rounds)",
        duration: "40 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Squat + Overhead Reach", reps: "1 min", note: "" },
              { name: "Step Touches", reps: "1 min", note: "" },
              { name: "Hip Hinge Practice", reps: "1 min", note: "Slow and deliberate" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Reverse Lunge + Overhead Press", reps: "10 each leg × 4 rounds", note: "Step back into a lunge while pressing DBs overhead. Return to standing, lower the weights. Coordinate the movement — press as you lunge down." },
              { name: "Wide Squat + Lateral Arm Raise", reps: "12 reps × 4 rounds", note: "As you lower into sumo squat, raise arms out to shoulder height. Lower arms as you stand. Controlled — no swinging." },
              { name: "Single Arm Row", reps: "12 each side × 4 rounds", note: "Heavier load than last week. Elbow drives back past the ribcage." },
              { name: "Step-Up (on stair or sturdy chair)", reps: "12 each leg × 3 rounds", note: "Place full foot on step, drive through heel to stand up. Hold wall for balance if needed. Step down with control." },
              {
                name: "Standing Core Rotation (light DB)", reps: "10 each side × 3 rounds",
                note: "Stand with feet shoulder-width, slight bend in knees. Hold one light DB with both hands at chest. Keeping hips square and facing forward, rotate your upper body slowly to one side — only go as far as the torso allows without the hips moving. Return to center, then rotate to the other side. This is a thoracic rotation, not a full twist — the power comes from the upper back, not the lower back or hips."
              },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Figure-4 Stretch", reps: "1 min each side", note: "" },
              { name: "Hip Flexor Stretch", reps: "1 min each side", note: "" },
              { name: "Upper Back Rounded Stretch", reps: "1 min", note: "Interlace fingers, round arms forward away from chest. Feel stretch between shoulder blades." },
              { name: "Standing Side Stretch", reps: "45 sec each side", note: "" },
              { name: "Deep Breathing", reps: "2 min", note: "Inhale 4, exhale 6. Let the heart rate settle." },
            ]
          }
        ]
      },
      {
        day: "Day 5", title: "Rest + Full Body Mobility",
        duration: "20 min", sweat: "✨",
        restDay: true,
        sections: [
          {
            label: "Mobility & Recovery", icon: "💪",
            items: [
              { name: "Deep Squat Hold (with door frame support)", reps: "3 min", note: "Let hips open naturally. This is pelvic and hip preparation — breathe into the stretch." },
              { name: "Seated Figure-4 Stretch", reps: "2 min each side", note: "" },
              { name: "Side-Lying Thoracic Rotation", reps: "10 reps each side", note: "Lie on side, knees bent. Keep lower body still and rotate just the upper back, opening the top arm back toward the floor." },
              { name: "Chest Opener + Arm Circles", reps: "1 min", note: "Clasp hands behind, open chest. Then release and do slow backward arm circles." },
              { name: "Seated Butterfly + Forward Lean", reps: "2 min", note: "Feet together. Gently hinge forward from hips — don't round the back. Hold at a comfortable end range." },
            ]
          }
        ]
      },
    ]
  },
  week4: {
    label: "Week 4 — Peak & Consolidate",
    theme: "Push your best effort, then honour the body",
    days: [
      {
        day: "Day 1", title: "Lower Body Max Effort",
        duration: "40 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Brisk March", reps: "2 min", note: "" },
              { name: "Hip Circles", reps: "1 min each direction", note: "" },
              { name: "Leg Pendulum Swings", reps: "1 min each leg", note: "Hold wall, swing leg forward and back in a relaxed arc" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Goblet Squat (heaviest weight)", reps: "12 reps × 4 sets", note: "Full depth, chest proud. This is your max effort — make it count." },
              { name: "Sumo Deadlift", reps: "10 reps × 4 sets", note: "Drive hips through fully at the top. Lower slowly and controlled." },
              { name: "Reverse Lunge (weighted)", reps: "12 each leg × 3 sets", note: "" },
              { name: "Glute Bridge with Band", reps: "20 reps × 3 sets", note: "Band above knees. Squeeze knees outward against the band as you drive hips up." },
              { name: "Wall Sit", reps: "45 sec × 3 sets", note: "Back flat against wall, thighs parallel to floor. Strong legs support your body and your labor." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Figure-4 Stretch", reps: "2 min each side", note: "" },
              { name: "Seated Butterfly", reps: "2 min", note: "" },
              { name: "Deep Squat Hold", reps: "3 min with support", note: "Breathe into the hips. Let everything release." },
            ]
          }
        ]
      },
      {
        day: "Day 2", title: "Upper Body Peak",
        duration: "35 min", sweat: "💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Band Pull-Aparts", reps: "20 reps", note: "Light band, slow — open chest and warm up rotator cuff" },
              { name: "Shoulder Circles", reps: "1 min each direction", note: "" },
              { name: "Chest Opener Stretch", reps: "1 min", note: "" },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Incline Push-Up (low surface) — Max Reps", reps: "Max reps × 4 sets", note: "Goal: 15–20 quality reps. Maintain body alignment throughout — no sagging hips." },
              { name: "Bent Row (heaviest)", reps: "12 reps × 4 sets", note: "Heavier than any previous week. Full range — lower fully, pull fully." },
              { name: "Lateral + Front Raise Combo", reps: "10 each × 3 sets", note: "Raise arms out to the side (lateral) then lower and raise straight in front (front raise). That is 1 rep. Slow tempo — resist gravity on the way down." },
              { name: "Curl to Press", reps: "12 reps × 3 sets", note: "Curl DBs up, then transition directly into an overhead press. Exhale on the press. Two movements, one fluid motion." },
              { name: "Seated Band Pull-Apart", reps: "15 reps × 3 sets", note: "Sit tall with a long spine against a high-back chair. Pull band apart at chest height with elbows slightly soft. Hold the end position for 2 sec and squeeze between shoulder blades. Posture is the exercise." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Doorway Chest Stretch", reps: "1 min", note: "" },
              { name: "Cross-Body Shoulder Stretch", reps: "1 min each side", note: "" },
              { name: "Upper Back Rounded Stretch", reps: "1 min", note: "Arms forward, round between shoulder blades." },
              { name: "Deep Breathing", reps: "3 min", note: "Inhale 4, exhale 6. Long, slow exhales." },
            ]
          }
        ]
      },
      {
        day: "Day 3", title: "Cardio + Birth Prep",
        duration: "35 min", sweat: "💧💧",
        sections: [
          {
            label: "Cardio", icon: "🚶",
            items: [
              { name: "Steady-State Walk", reps: "20 min", note: "Focus on long exhales. Inhale for 3 steps, exhale for 4–5. This trains breath control that will serve you well in labor." },
            ]
          },
          {
            label: "Birth Prep Work", icon: "💪",
            items: [
              { name: "Supported Deep Squat Hold", reps: "5 min total — broken into holds", note: "Hold a doorframe or TRX strap. Lower into a deep squat and hold 30–60 sec at a time. This opens the pelvis and encourages optimal baby positioning. Breathe slowly throughout — this is active birth preparation." },
              { name: "Pelvic Floor Full Protocol", reps: "3 rounds", note: "QUICK FLICKS: Contract and immediately release the pelvic floor muscles rapidly — 10 reps. Think of it like a quick blink. | LONG HOLDS: Contract the pelvic floor and hold for 10 seconds. Do 10 reps. Do not hold your breath. | FULL RELEASE: After all contractions, intentionally bear down and let the pelvic floor completely relax — as if you're gently pushing out. Hold the release for 5 seconds. Do this 5 times. The release is the most important skill for labor." },
              { name: "Cat-Cow with Breath", reps: "3 min", note: "On hands and knees. Inhale — drop belly, lift head and tailbone (cow). Exhale — round spine upward, tuck chin and tailbone (cat). These are common labor positions — your body is practicing." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Hip Flexor Stretch", reps: "1 min each side", note: "" },
              { name: "Seated Butterfly", reps: "2 min", note: "" },
              { name: "Deep Squat Hold", reps: "2 min", note: "" },
              { name: "Standing Chest Opener", reps: "2 min", note: "Hands behind back, breathe deeply into the chest. Slow and restorative." },
            ]
          }
        ]
      },
      {
        day: "Day 4", title: "Final Full Body Celebration",
        duration: "40 min", sweat: "💧💧💧",
        sections: [
          {
            label: "Warm-Up", icon: "🔥",
            items: [
              { name: "Full Body Warm-Up Flow", reps: "3 min", note: "March in place 30 sec → arm circles 30 sec → hip circles 30 sec each direction → squat + overhead reach 30 sec → lateral step touches 30 sec. This sequence raises heart rate, mobilizes hips and shoulders, and activates the legs. Move through each transition smoothly without stopping." },
            ]
          },
          {
            label: "Circuit", icon: "💪",
            items: [
              { name: "Squat to Press", reps: "12 × 4 sets", note: "Your best effort — four weeks in, you've earned this." },
              { name: "Step-Up + Curl", reps: "10 each leg × 3 sets", note: "Step onto stair or sturdy chair, curl DBs on the way up." },
              { name: "Single Arm Row", reps: "15 each × 3 sets", note: "" },
              { name: "Sumo Squat Pulse", reps: "30 sec × 3 sets", note: "Pulses in the bottom half of the squat." },
              { name: "Standing Core Rotation (light DB)", reps: "10 each side × 3 sets", note: "Feet shoulder-width, hips square. Hold DB at chest and rotate the upper body slowly to each side. The hips do not move — only the thoracic spine rotates. Slow and deliberate." },
            ]
          },
          {
            label: "Cool-Down", icon: "🧊",
            items: [
              { name: "Standing Hip Flexor Stretch", reps: "1 min each side", note: "" },
              { name: "Chest + Shoulder Opener", reps: "2 min", note: "Hands clasped behind back. Open chest, breathe deeply. Let the arms lift naturally." },
              { name: "Standing Figure-4 Stretch", reps: "1 min each side", note: "" },
              { name: "Seated Butterfly", reps: "2 min", note: "" },
              { name: "Upper Back Stretch (Rounded Arms)", reps: "1 min", note: "Reach arms forward, round through the upper back." },
            ]
          }
        ]
      },
      {
        day: "Day 5", title: "Active Recovery",
        duration: "25 min", sweat: "💧",
        sections: [
          {
            label: "Movement", icon: "🚶",
            items: [
              { name: "Easy Walk or Gentle Movement of Choice", reps: "15 min", note: "This is your week — move how your body wants to move." },
            ]
          },
          {
            label: "Stretching", icon: "🧊",
            items: [
              { name: "Standing Quad Stretch", reps: "1 min each side", note: "" },
              { name: "Hip Flexor Stretch", reps: "1 min each side", note: "" },
              { name: "Chest Opener + Deep Breath", reps: "2 min", note: "Hands behind back, open chest. Take the deepest breaths of your whole program." },
              { name: "Seated Butterfly", reps: "2 min", note: "" },
              { name: "Calf Stretch on Wall", reps: "1 min each side", note: "" },
            ]
          }
        ]
      },
    ]
  }
};

const safetyTips = [
  "Always consult your OB or midwife before starting or continuing exercise",
  "Stop if you feel dizziness, chest pain, shortness of breath, or contractions",
  "Avoid lying flat on your back after the first trimester",
  "Stay well hydrated — drink water before, during, and after",
  "Never hold your breath — exhale on exertion, always",
  "Modify or skip any exercise that causes discomfort",
  "Listen to your body above all else — rest is part of training",
];

const iconColor = { "🔥": "#b8952a", "💪": "#8a7020", "🧊": "#5a8a9f", "🚶": "#7a8a60" };
const sectionBg = { "🔥": "#fdfaf0", "💪": "#faf8ec", "🧊": "#f0f6fa", "🚶": "#f5f8ee" };
const sectionBorder = { "🔥": "#e8d88a", "💪": "#d4c470", "🧊": "#b0ccd8", "🚶": "#c8d4a8" };

export default function PrenatalWorkout() {
  const [activeWeek, setActiveWeek] = useState("week1");
  const [activeDay, setActiveDay] = useState(0);

  const week = workoutPlan[activeWeek];
  const day = week.days[activeDay];
  const weekKeys = ["week1", "week2", "week3", "week4"];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #fdfbf0 0%, #f7f0d0 50%, #f0e8b8 100%)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      color: "#3a2a22",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .btn-hover { transition: all 0.18s ease; cursor: pointer; border: none; }
        .btn-hover:hover { transform: translateY(-1px); }
        .day-btn { transition: all 0.15s ease; cursor: pointer; border: none; }
        .day-btn:hover { background: rgba(180,148,40,0.1) !important; }
        .ex-row { transition: background 0.12s ease; border-radius: 8px; }
        .ex-row:hover { background: rgba(180,148,40,0.05); }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .fade-up { animation: fadeUp 0.28s ease forwards; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #c4aa50; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #6b5a10 0%, #a8880a 55%, #c4aa40 100%)",
        padding: "36px 20px 28px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: -50, right: -50, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
        <div style={{ position: "absolute", bottom: -70, left: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(22px, 5vw, 34px)", fontWeight: 700, color: "#fff", letterSpacing: "-0.5px", marginBottom: 8 }}>
          Prenatal Strength & Wellness
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.8)", letterSpacing: "2.5px", textTransform: "uppercase", fontWeight: 300 }}>
          4-Week At-Home / Gym Program · Maryam
        </p>
      </div>

      {/* Safety Banner */}
      <div style={{ background: "#fdfbee", borderLeft: "4px solid #b8952a", margin: "18px 14px 14px", padding: "14px 16px", borderRadius: "0 10px 10px 0" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#6b5010", fontWeight: 600, marginBottom: 8 }}>⚕️ Safety First — Consult your OB or midwife before beginning</p>
        {safetyTips.map((tip, i) => (
          <p key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#7a6020", lineHeight: 1.5 }}>· {tip}</p>
        ))}
      </div>

      {/* Week Selector */}
      <div style={{ padding: "0 14px", marginBottom: 14 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#8a7020", marginBottom: 8, fontWeight: 600 }}>Select Week</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
          {weekKeys.map((wk, i) => (
            <button key={wk} className="btn-hover" onClick={() => { setActiveWeek(wk); setActiveDay(0); }} style={{
              padding: "12px 4px",
              borderRadius: 10,
              background: activeWeek === wk ? "linear-gradient(135deg, #6b5a10, #b89820)" : "rgba(255,255,255,0.65)",
              color: activeWeek === wk ? "#fff" : "#7a6820",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12, fontWeight: 600,
              boxShadow: activeWeek === wk ? "0 4px 14px rgba(107,90,16,0.35)" : "0 1px 4px rgba(0,0,0,0.07)",
            }}>
              Week {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Week Theme */}
      <div style={{ padding: "0 14px", marginBottom: 14 }}>
        <div style={{ background: "rgba(184,149,42,0.08)", borderRadius: 12, padding: "12px 16px", border: "1px solid rgba(184,149,42,0.22)" }}>
          <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: 14, color: "#6b5010", marginBottom: 2 }}>{week.label}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#8a7020" }}>{week.theme}</p>
        </div>
      </div>

      {/* Day Selector */}
      <div style={{ padding: "0 14px", marginBottom: 14 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#8a7020", marginBottom: 8, fontWeight: 600 }}>Select Day</p>
        <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
          {week.days.map((d, i) => (
            <button key={i} className="day-btn" onClick={() => setActiveDay(i)} style={{
              flexShrink: 0,
              padding: "9px 14px",
              borderRadius: 9,
              background: activeDay === i ? "rgba(180,148,40,0.12)" : "rgba(255,255,255,0.5)",
              color: activeDay === i ? "#6b5010" : "#8a7020",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: activeDay === i ? 600 : 400,
              border: activeDay === i ? "1.5px solid rgba(180,148,40,0.35)" : "1.5px solid transparent",
              cursor: "pointer",
            }}>
              {d.day}
            </button>
          ))}
        </div>
      </div>

      {/* Day Content */}
      <div style={{ padding: "0 14px 48px" }} key={`${activeWeek}-${activeDay}`}>
        <div className="fade-up">
          {/* Day Header */}
          <div style={{ background: "#fff", borderRadius: 14, padding: "18px 18px", marginBottom: 12, boxShadow: "0 2px 14px rgba(107,90,16,0.09)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#b8952a", fontWeight: 600, marginBottom: 3, letterSpacing: "0.5px" }}>{day.day}</p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, fontWeight: 700, color: "#2a2010", lineHeight: 1.2 }}>{day.title}</h2>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0, paddingLeft: 12 }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#8a7020" }}>{day.duration}</p>
                <p style={{ fontSize: 15, marginTop: 2 }}>{day.sweat}</p>
              </div>
            </div>
          </div>

          {/* Sections — all shown sequentially */}
          {day.sections.map((section, si) => (
            <div key={si} style={{
              background: sectionBg[section.icon] || "#fff",
              borderRadius: 14,
              marginBottom: 12,
              border: `1px solid ${sectionBorder[section.icon] || "#e8d0c0"}`,
              overflow: "hidden",
            }}>
              <div style={{ padding: "12px 18px 10px", borderBottom: `1px solid ${sectionBorder[section.icon] || "#e8d0c0"}` }}>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: iconColor[section.icon] || "#8b3a1e" }}>
                  {section.icon} {section.label}
                </p>
              </div>
              {section.items.map((item, ii) => (
                <div key={ii} className="ex-row" style={{
                  padding: "13px 18px",
                  borderBottom: ii < section.items.length - 1 ? `1px solid ${sectionBorder[section.icon]}40` : "none",
                }}>
                  <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{
                      width: 24, height: 24, borderRadius: "50%",
                      background: iconColor[section.icon] || "#8b3a1e",
                      color: "#fff",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700,
                      fontFamily: "'DM Sans', sans-serif",
                      flexShrink: 0, marginTop: 1,
                    }}>{ii + 1}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14, color: "#2a2010", marginBottom: 2 }}>{item.name}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: iconColor[section.icon] || "#b8952a", fontWeight: 500, marginBottom: item.note ? 4 : 0 }}>{item.reps}</p>
                      {item.note && (
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#5a4e20", lineHeight: 1.55 }}>
                          {item.note}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}

          {day.restDay && (
            <div style={{ background: "rgba(184,149,42,0.05)", borderRadius: 12, padding: "12px 16px", border: "1px dashed rgba(184,149,42,0.28)", marginTop: 4 }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#6b5010", textAlign: "center" }}>
                ✨ Rest is part of the program. Your body is doing extraordinary work — honour it.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
