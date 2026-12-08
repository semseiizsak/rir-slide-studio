/* RIR Slide Studio: image-generation prompts for new background photos, per persona and topic.
   Every person here is invented. Never use a photo of a real person as a reference. */

window.RIR_PROMPTS = (function () {

  const STYLE = "Vertical 9:16 photo that looks like an ordinary iPhone picture a regular gym-goer would post on TikTok: candid, slightly grainy, natural colours, no filter, not a professional shoot. No text, no captions, no logos, no watermark, no brand names on clothes or equipment.";

  const SPACE = {
    top: "Keep the top third of the frame fairly plain (ceiling, wall or dark background) so white caption text can sit there.",
    mid: "Keep the middle of the frame free of busy detail so white caption text can sit across it.",
    low: "Keep the lower third fairly plain (floor or dark area) so white caption text can sit there."
  };

  // base look per persona; keep it identical between prompts so the account looks like one person
  const PERSONAS = [
    { id: "hu-guy", name: "HU guy (@balazs_edz, also ES)", base: "An invented man in his early twenties: athletic natural-lifter build (fit, not a bodybuilder), short dark-brown hair with a fade, light stubble, black tank top, black joggers. His face is never clearly shown.", ref: "hu_flex" },
    { id: "back", name: "Back (EN muscles)", base: "An invented man seen only from behind: shirtless, defined natural back and shoulders, short dark hair, black shorts or joggers. Dark, moody gym with a few overhead lights. No face visible.", ref: "back" },
    { id: "pov", name: "POV (tier lists, icebergs, glow-up)", base: "First-person point of view: only the photographer's own hands or legs are visible (black joggers, white sneakers). Dark, mostly black gym so text stays readable.", ref: "pov" },
    { id: "car-guy", name: "Car guy (EN breakup)", base: "An invented man around 22: short light-brown hair, plain grey t-shirt, tired and slightly sad expression, front-camera selfie.", ref: "en_car" },
    { id: "girl", name: "Gym girl (EN, ES, HU)", base: "An invented woman in her mid-twenties: dark hair in a low bun, grey sports top, black leggings, black trainers. Face hidden behind the phone or turned away.", ref: "girl_selfie" },
    { id: "meme", name: "Memes (EN memes, EN ideas)", base: "A funny, realistic photo of an animal in a real commercial gym, as if someone actually caught it on their phone. Bright fluorescent gym lighting.", ref: null }
  ];

  // scenes: persona, where they fit (format labels), where text goes, the scene itself
  const SCENES = [
    // HU guy: hipertrófia blokk (Felső / Alsó days)
    { p: "hu-guy", use: "HU hipertrófia blokk · Felső", sp: "top", s: "He is doing an incline barbell bench press, photographed by a friend from the side at bench height, mid-rep, bar just above his chest." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Felső", sp: "top", s: "He sits on a chest-supported row machine, side view, pulling the handles to his ribs, back tight, face turned away." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Felső", sp: "top", s: "He does a cable lateral raise, shot from behind at an angle, the working shoulder in focus, cable stack blurred." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Felső", sp: "mid", s: "He does a close-grip lat pulldown, photographed from directly behind so his back and arms frame the shot." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Alsó", sp: "top", s: "He is on a hack squat machine at the bottom of a rep, side view, knees forward, face out of frame." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Alsó", sp: "top", s: "He does a barbell Romanian deadlift, side view, flat back, bar at knee height, head down." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Alsó", sp: "top", s: "He sits on a seated leg curl machine between reps, photographed from a low side angle, face turned toward the machine." },
    { p: "hu-guy", use: "HU hipertrófia blokk · Alsó", sp: "top", s: "Low angle of his calves on a seated calf raise machine, plates loaded, only legs and hands visible." },
    // HU guy: edzésterv / splits
    { p: "hu-guy", use: "HU edzésterv", sp: "top", s: "He sits on a leg press machine, side view, legs at the top of the rep, gym quiet in the background." },
    { p: "hu-guy", use: "HU edzésterv", sp: "low", s: "Mirror selfie in the gym after a back day: he turns slightly so his lats show, phone covering his face, cable machines behind him." },
    { p: "hu-guy", use: "HU edzésterv", sp: "mid", s: "He stands at the dumbbell rack picking up a pair of dumbbells, photographed from behind, rows of dumbbells in the mirror." },
    // HU guy: RIR topics
    { p: "hu-guy", use: "HU mi az RIR · teszt", sp: "top", s: "Close-up from above of his hands gripping a barbell on a bench press, chalk on the bar, veins visible, last hard rep." },
    { p: "hu-guy", use: "HU mi az RIR", sp: "mid", s: "He sits on a gym bench between sets, elbows on knees, looking down at his phone, towel and water bottle next to him, face not visible." },
    { p: "hu-guy", use: "HU mi az RIR · ugyanaz a súly", sp: "top", s: "He loads a 20 kg plate onto a barbell in a squat rack, photographed from behind." },
    { p: "hu-guy", use: "HU mi az RIR", sp: "mid", s: "He sits on the gym floor against a wall after a hard set, head down, arms on his knees, out of breath." },
    // HU guy: tips, soha, ES
    { p: "hu-guy", use: "HU tips · bicepsz, ES consejos", sp: "top", s: "He does a cable curl at a cable machine, shot from the side by a friend, mid-rep, biceps contracted." },
    { p: "hu-guy", use: "HU tips · bicepsz", sp: "low", s: "Mirror selfie flexing one arm, phone covering his face, dumbbell rack behind him." },
    { p: "hu-guy", use: "HU tips, HU soha, ES errores", sp: "mid", s: "Mirror selfie in a dim locker room after training, black hoodie with the hood half up, phone covering his face." },
    { p: "hu-guy", use: "HU tips, HU soha", sp: "top", s: "He walks into an almost empty gym early in the morning, photographed from behind, gym bag on his shoulder." },
    { p: "hu-guy", use: "HU soha, ES errores", sp: "top", s: "He drinks from a protein shaker in the locker room, photographed from the side, face partly hidden by the shaker." },
    { p: "hu-guy", use: "HU tips", sp: "low", s: "Close-up of a gym bag, lifting straps, a shaker and a phone on the passenger seat of a car at night." },
    // back
    { p: "back", use: "EN muscles", sp: "top", s: "He hangs from a pull-up bar at the top of a rep, photographed from directly behind, back fully contracted." },
    { p: "back", use: "EN muscles", sp: "top", s: "He stands in front of a mirror with arms slightly out, lit from straight above so every back muscle shows." },
    { p: "back", use: "EN muscles", sp: "mid", s: "He walks away down a dark gym aisle with a towel over one shoulder." },
    { p: "back", use: "EN muscles", sp: "top", s: "Deadlift lockout from behind: barbell at his hips, plates visible on both sides." },
    { p: "back", use: "EN muscles", sp: "top", s: "He does a seated cable row, photographed from behind, shoulder blades squeezed together." },
    // pov
    { p: "pov", use: "tier lists, icebergs", sp: "mid", s: "Lying on a flat bench looking straight up at a dark ceiling with a few lights, barbell rack at the edge of the frame." },
    { p: "pov", use: "tier lists, icebergs", sp: "mid", s: "Standing in front of an empty squat rack in a dark gym, own sneakers at the bottom of the frame." },
    { p: "pov", use: "EN/ES glow-up", sp: "mid", s: "Own hand holding a protein shaker in a dark gym, blurred dumbbell rack behind." },
    { p: "pov", use: "EN/ES glow-up", sp: "mid", s: "Sitting in a parked car outside a gym at night, own hands on the steering wheel, gym lights through the windscreen." },
    { p: "pov", use: "tier lists, icebergs", sp: "mid", s: "Own chalky hands gripping a barbell, dark background, shallow depth of field." },
    { p: "pov", use: "tier lists", sp: "mid", s: "Own legs on a leg press platform, dark gym, only the machine and sneakers visible." },
    // car guy
    { p: "car-guy", use: "EN breakup", sp: "low", s: "Front-camera selfie in a parked car at night, orange streetlight through the window, looking blankly at the camera." },
    { p: "car-guy", use: "EN breakup", sp: "low", s: "Front-camera selfie in a parked car in the rain, droplets on the window, looking away out of the side window." },
    { p: "car-guy", use: "EN breakup", sp: "low", s: "Front-camera selfie in the car after the gym, slightly sweaty, gym bag on the back seat, small tired smile." },
    // girl
    { p: "girl", use: "Gym girl EN · ES · HU", sp: "top", s: "She does a cable glute kickback, photographed from the side by a friend, mid-rep." },
    { p: "girl", use: "Gym girl EN · ES · HU", sp: "top", s: "She does a dumbbell Romanian deadlift, side view, flat back, face turned down." },
    { p: "girl", use: "Gym girl EN · ES · HU", sp: "mid", s: "Mirror selfie by the cable machines, phone covering her face, water bottle in her other hand." },
    { p: "girl", use: "Gym girl EN · ES · HU", sp: "top", s: "She sits on a leg press machine between sets, side view, looking at her phone." },
    { p: "girl", use: "Gym girl EN · ES · HU", sp: "top", s: "She walks into the gym from behind, gym bag on her shoulder, ponytail, evening light." },
    // memes
    { p: "meme", use: "EN memes, EN ideas", sp: "top", s: "A golden retriever standing behind a bench press as if spotting the lifter, very serious face." },
    { p: "meme", use: "EN memes, EN ideas", sp: "top", s: "A cat sitting on the seat of a chest fly machine, looking unimpressed at the camera." },
    { p: "meme", use: "EN memes, EN ideas", sp: "top", s: "A sloth hanging from a pull-up bar, completely relaxed." },
    { p: "meme", use: "EN memes, EN ideas", sp: "top", s: "A pug lying flat on a yoga mat, exhausted, tongue out, a tiny dumbbell next to it." },
    { p: "meme", use: "EN memes, EN ideas", sp: "top", s: "A raccoon standing at a dumbbell rack at night, one paw on a dumbbell." },
    { p: "meme", use: "EN memes, EN ideas", sp: "top", s: "A tortoise on a slowly moving treadmill, determined." }
  ];

  function build(sc, withRef) {
    const P = PERSONAS.find((x) => x.id === sc.p);
    const lead = withRef ? "Use the attached photo only as a reference for the same invented person and the same look; make a new photo. " : "";
    return lead + P.base + " " + sc.s + " " + SPACE[sc.sp] + " " + STYLE;
  }

  return { STYLE, PERSONAS, SCENES, build };
})();
