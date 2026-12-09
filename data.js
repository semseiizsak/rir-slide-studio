/* RIR Slide Studio data: image library, app screens, formats and their text/caption/hashtag banks.
   To add a screenshot: crop the status bar off, save it as img/app_<name>.jpg (any width, ~828 is fine),
   optionally make a phone-in-hand composite img/hand_<name>.jpg (scripts/build_assets.py), then add a line
   to SCREENS below. Set lang to "en" for English screens; English formats prefer lang "en" when any exist. */

window.RIR_DATA = (function () {

  // ty = good vertical spot for text (0 = top, 1 = bottom of a 9:16 frame)
  const IMAGES = [
    { id: "hu_locker",      file: "img/hu_locker.jpg",      persona: "hu-guy",   ty: 0.51, tags: ["mirror selfie", "locker room", "shirtless", "phone covers face"] },
    { id: "hu_flex",        file: "img/hu_flex.jpg",        persona: "hu-guy",   ty: 0.62, tags: ["mirror selfie", "gym floor", "flex", "black tank", "phone covers face"] },
    { id: "hu_incline",     file: "img/hu_incline.jpg",     persona: "hu-guy",   ty: 0.40, tags: ["incline curl", "candid", "dumbbells"] },
    { id: "hu_bathroom",    file: "img/hu_bathroom.jpg",    persona: "hu-guy",   ty: 0.60, tags: ["mirror selfie", "bathroom", "shirtless", "phone covers face"] },
    { id: "hu_locker_side", file: "img/hu_locker_side.jpg", persona: "hu-guy",   ty: 0.62, tags: ["mirror selfie", "locker room", "shirtless", "side pose", "phone covers face"] },
    { id: "hu_tank_close",  file: "img/hu_tank_close.jpg",  persona: "hu-guy",   ty: 0.70, tags: ["mirror selfie", "close-up", "shoulder", "triceps", "black tank"] },
    { id: "hu_forearm",     file: "img/hu_forearm.jpg",     persona: "hu-guy",   ty: 0.30, tags: ["close-up", "forearm", "barbell", "chalk", "grip"] },
    { id: "hu_car",         file: "img/hu_car.jpg",         persona: "hu-guy",   ty: 0.17, tags: ["car", "after gym", "from behind", "black tank"] },
    { id: "hu_hoodie",      file: "img/hu_hoodie.jpg",      persona: "hu-guy",   ty: 0.62, tags: ["mirror selfie", "bathroom", "black hoodie", "phone covers face"] },
    { id: "hu_walkin",      file: "img/hu_walkin.jpg",      persona: "hu-guy",   ty: 0.62, tags: ["walking to gym", "night", "from behind", "grey hoodie", "gym bag"] },
    { id: "hu_mealprep",    file: "img/hu_mealprep.jpg",    persona: "hu-guy",   ty: 0.17, tags: ["meal prep", "kitchen", "chicken and rice", "food scale"] },
    { id: "back",           file: "img/back.jpg",           persona: "back",     ty: 0.47, tags: ["back", "shirtless", "dark gym", "faceless"] },
    { id: "pov",            file: "img/pov.jpg",            persona: "pov",      ty: 0.51, tags: ["pov", "feet", "empty dark gym"] },
    { id: "en_car",         file: "img/en_car.jpg",         persona: "car-guy",  ty: 0.27, tags: ["car selfie", "sad", "grey tee"] },
    { id: "girl_selfie",    file: "img/girl_selfie.jpg",    persona: "girl",     ty: 0.60, tags: ["mirror selfie", "locker room", "leggings"] },
    { id: "girl_hipthrust", file: "img/girl_hipthrust.jpg", persona: "girl",     ty: 0.36, tags: ["hip thrust", "barbell", "candid"] },
    { id: "girl_stair",     file: "img/girl_stair.jpg",     persona: "girl",     ty: 0.60, tags: ["stairmaster", "cardio", "from behind"] },
    { id: "m_gorilla",      file: "img/m_gorilla.jpg",      persona: "meme",     ty: 0.17, tags: ["gorilla", "spotting", "chimp", "bench press"] },
    { id: "m_capy",         file: "img/m_capy.jpg",         persona: "meme",     ty: 0.31, tags: ["capybara", "lying on bench", "rest"] },
    { id: "m_bench",        file: "img/m_bench.jpg",        persona: "meme",     ty: 0.17, tags: ["bodybuilder", "park bench", "grandmas", "sore"] },
    { id: "m_hamster",      file: "img/m_hamster.jpg",      persona: "meme",     ty: 0.29, tags: ["hamster", "treadmill", "exhausted", "cardio"] },
    { id: "girl_abduction", file: "img/girl_abduction.jpg", persona: "girl", ty: 0.17, tags: ["hip abduction machine", "glutes"] },
    { id: "girl_bench_rest", file: "img/girl_bench_rest.jpg", persona: "girl", ty: 0.17, tags: ["resting", "water bottle", "between sets"] },
    { id: "girl_cable_selfie", file: "img/girl_cable_selfie.jpg", persona: "girl", ty: 0.5, tags: ["mirror selfie", "cable machines", "phone covers face"] },
    { id: "girl_legpress", file: "img/girl_legpress.jpg", persona: "girl", ty: 0.17, tags: ["leg press", "phone", "between sets"] },
    { id: "girl_locker_selfie", file: "img/girl_locker_selfie.jpg", persona: "girl", ty: 0.72, tags: ["mirror selfie", "locker room", "phone covers face"] },
    { id: "girl_pulldown", file: "img/girl_pulldown.jpg", persona: "girl", ty: 0.5, tags: ["lat pulldown", "from behind", "back"] },
    { id: "girl_rdl", file: "img/girl_rdl.jpg", persona: "girl", ty: 0.17, tags: ["romanian deadlift", "dumbbells"] },
    { id: "girl_squat", file: "img/girl_squat.jpg", persona: "girl", ty: 0.17, tags: ["squat", "barbell", "from behind"] },
    { id: "girl_walkin", file: "img/girl_walkin.jpg", persona: "girl", ty: 0.17, tags: ["walking into the gym", "from behind", "gym bag"] },
    { id: "girl_kickback", file: "img/girl_kickback.jpg", persona: "girl", ty: 0.17, tags: ["cable kickback", "glutes"] },
    { id: "hu_backselfie", file: "img/hu_backselfie.jpg", persona: "hu-guy", ty: 0.72, tags: ["mirror selfie", "back", "lats", "phone covers face"] },
    { id: "hu_bench_rest", file: "img/hu_bench_rest.jpg", persona: "hu-guy", ty: 0.17, tags: ["resting", "phone", "between sets"] },
    { id: "hu_cablecurl", file: "img/hu_cablecurl.jpg", persona: "hu-guy", ty: 0.17, tags: ["cable curl", "biceps", "side view"] },
    { id: "hu_floor", file: "img/hu_floor.jpg", persona: "hu-guy", ty: 0.17, tags: ["exhausted", "gym floor", "after a hard set"] },
    { id: "hu_hacksquat", file: "img/hu_hacksquat.jpg", persona: "hu-guy", ty: 0.17, tags: ["hack squat", "legs", "side view"] },
    { id: "hu_incline_bench", file: "img/hu_incline_bench.jpg", persona: "hu-guy", ty: 0.17, tags: ["incline bench press", "barbell", "candid"] },
    { id: "hu_lateral", file: "img/hu_lateral.jpg", persona: "hu-guy", ty: 0.17, tags: ["cable lateral raise", "shoulders", "from behind"] },
    { id: "hu_plate", file: "img/hu_plate.jpg", persona: "hu-guy", ty: 0.17, tags: ["loading plates", "squat rack", "from behind"] },
    { id: "hu_pulldown", file: "img/hu_pulldown.jpg", persona: "hu-guy", ty: 0.5, tags: ["lat pulldown", "from behind", "back"] },
    { id: "hu_rdl", file: "img/hu_rdl.jpg", persona: "hu-guy", ty: 0.17, tags: ["romanian deadlift", "barbell", "hamstrings"] },
    { id: "hu_row_machine", file: "img/hu_row_machine.jpg", persona: "hu-guy", ty: 0.17, tags: ["row machine", "side view", "back"] },
    { id: "back_aisle", file: "img/back_aisle.jpg", persona: "back", ty: 0.5, tags: ["walking away", "towel", "dark gym"] },
    { id: "back_deadlift", file: "img/back_deadlift.jpg", persona: "back", ty: 0.17, tags: ["deadlift lockout", "from behind"] },
    { id: "back_mirror", file: "img/back_mirror.jpg", persona: "back", ty: 0.17, tags: ["back", "mirror", "top light"] },
    { id: "back_pullup", file: "img/back_pullup.jpg", persona: "back", ty: 0.17, tags: ["pull-up", "back", "from behind"] },
    { id: "back_row", file: "img/back_row.jpg", persona: "back", ty: 0.17, tags: ["cable row", "back", "from behind"] },
    { id: "m_cat", file: "img/m_cat.jpg", persona: "meme", ty: 0.17, tags: ["cat", "chest fly machine", "unimpressed"] },
    { id: "m_dog", file: "img/m_dog.jpg", persona: "meme", ty: 0.17, tags: ["golden retriever", "spotting", "bench press"] },
    { id: "m_pug", file: "img/m_pug.jpg", persona: "meme", ty: 0.17, tags: ["pug", "exhausted", "yoga mat"] },
    { id: "m_raccoon", file: "img/m_raccoon.jpg", persona: "meme", ty: 0.17, tags: ["raccoon", "dumbbell rack", "night"] },
    { id: "m_sloth", file: "img/m_sloth.jpg", persona: "meme", ty: 0.17, tags: ["sloth", "pull-up bar"] },
    { id: "m_tortoise", file: "img/m_tortoise.jpg", persona: "meme", ty: 0.17, tags: ["tortoise", "treadmill"] },
    { id: "pov_bench_ceiling", file: "img/pov_bench_ceiling.jpg", persona: "pov", ty: 0.5, tags: ["pov", "lying on bench", "ceiling"] },
    { id: "pov_rack", file: "img/pov_rack.jpg", persona: "pov", ty: 0.5, tags: ["pov", "squat rack", "dark gym"] },
    { id: "car_aftergym", file: "img/car_aftergym.jpg", persona: "car-guy", ty: 0.27, tags: ["car selfie", "after gym", "tired smile"] },
    { id: "car_night", file: "img/car_night.jpg", persona: "car-guy", ty: 0.27, tags: ["car selfie", "night", "streetlight"] },
    { id: "car_rain", file: "img/car_rain.jpg", persona: "car-guy", ty: 0.27, tags: ["car selfie", "rain"] },
    { id: "pov_car", file: "img/pov_car.jpg", persona: "pov", ty: 0.5, tags: ["pov", "car", "night", "steering wheel"] },
    { id: "pov_chalk", file: "img/pov_chalk.jpg", persona: "pov", ty: 0.5, tags: ["pov", "chalk", "barbell", "hands"] },
    { id: "pov_legpress", file: "img/pov_legpress.jpg", persona: "pov", ty: 0.5, tags: ["pov", "leg press", "feet"] },
    { id: "pov_shaker", file: "img/pov_shaker.jpg", persona: "pov", ty: 0.5, tags: ["pov", "shaker", "dark gym"] },
    { id: "cine_bar", file: "img/cine_bar.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "barbell", "spotlight", "dark"] },
    { id: "cine_bench", file: "img/cine_bench.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "bench", "haze", "dark"] },
    { id: "cine_hands", file: "img/cine_hands.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "chalk", "grip", "dark"] },
    { id: "cine_plates", file: "img/cine_plates.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "plates", "blue light", "dark"] },
    { id: "cine_red", file: "img/cine_red.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "red light", "dumbbells", "dark"] },
    { id: "cine_rope", file: "img/cine_rope.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "cable", "motion", "dark"] },
    { id: "cine_seated", file: "img/cine_seated.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "lifter resting", "rim light", "dark"] },
    { id: "cine_silhouette", file: "img/cine_silhouette.jpg", persona: "cine", ty: 0.5, tags: ["cinematic", "silhouette", "squat rack", "dark"] }
  ];

  // app screenshots (status bar already cropped). hand = phone-in-hand composite of the same screen.
  const SCREENS = [
    // ty / style = where the caption sits by default and how (busy screens get a dark label box)
    { id: "workout", file: "img/app_workout.jpg", hand: "img/hand_workout.jpg", lang: "hu", ty: 0.73, style: "classic",   tags: ["sets", "kg", "reps", "RIR", "rest timer"] },
    { id: "today",   file: "img/app_today.jpg",   hand: "img/hand_today.jpg",   lang: "hu", ty: 0.70, style: "labelDark", tags: ["home", "weekly plan", "choose workout"] },
    { id: "plan",    file: "img/app_plan.jpg",    hand: "img/hand_plan.jpg",    lang: "hu", ty: 0.74, style: "classic",   tags: ["plan", "exercises", "push day"] },
    { id: "finish",  file: "img/app_finish.jpg",  hand: "img/hand_finish.jpg",  lang: "hu", ty: 0.62, style: "labelDark", tags: ["workout done", "summary", "photo"] },
    { id: "row",      file: "img/app_row.jpg",      hand: "img/hand_row.jpg",      lang: "hu", ty: 0.76, style: "classic",   tags: ["sets", "kg", "reps", "RIR", "rest timer", "previous", "machine row"] },
    { id: "preview",  file: "img/app_preview.jpg",  hand: "img/hand_preview.jpg",  lang: "hu", ty: 0.72, style: "labelDark", tags: ["workout preview", "exercise list", "last weights", "upper 1"] },
    { id: "block",    file: "img/app_block.jpg",    hand: "img/hand_block.jpg",    lang: "hu", ty: 0.62, style: "labelDark", tags: ["training block", "hypertrophy", "4 workouts a week", "upper lower"] },
    { id: "progress", file: "img/app_progress.jpg", hand: "img/hand_progress.jpg", lang: "hu", ty: 0.72, style: "labelDark", tags: ["progress", "weekly goal", "streak", "insight", "heatmap"] },
    { id: "history",  file: "img/app_history.jpg",  hand: "img/hand_history.jpg",  lang: "hu", ty: 0.70, style: "labelDark", tags: ["history", "calendar", "total volume", "workouts"] },
    { id: "story",    file: "img/app_story.jpg",    hand: "img/hand_story.jpg",    lang: "hu", ty: 0.80, style: "labelDark", tags: ["story", "year in the gym", "month recap", "streak"] }
  ];

  const WORDMARK = "img/rir_wordmark.png";

  const HASHTAGS = {
    hu: ["#edzés", "#konditerem", "#edzőterem", "#izomépítés", "#fitnesz", "#edzéstippek", "#gym", "#gymtok", "#magyartiktok", "#edzésterv", "#kezdőknek", "#súlyzós"],
    en: ["#gym", "#gymtok", "#fitness", "#workout", "#gymtips", "#fitnesstips", "#gymlife", "#hypertrophy", "#progressiveoverload", "#musclebuilding", "#beginnergym", "#fitnessjourney"],
    es: ["#gym", "#gimnasio", "#fitness", "#rutina", "#consejosgym", "#hipertrofia", "#musculacion", "#entrenamiento", "#gymtok", "#gymmotivacion", "#principiantes", "#ganarmusculo"]
  };

  // step 3 "after posting": a comment to pin, and the answer for "what app is this?" comments.
  // The app is pre-launch, so replies point to the early-access list in the bio (never claim it's in the store).
  const PINS = {
    en: ["which one did you learn the hard way? 👇", "what's the one tip you'd add? 👇", "save it, you'll want it on your next gym day", "be honest, how many of these do you already do?"],
    hu: ["Melyiket tanultad meg a nehezebb úton? 👇", "Te melyik tippet adnád még hozzá? 👇", "Mentsd el, a következő edzésen jól jön", "Őszintén: ezekből hányat csinálsz már?"],
    es: ["¿Cuál aprendiste por las malas? 👇", "¿Qué consejo añadirías tú? 👇", "Guárdalo, lo vas a querer en tu próximo entreno", "Sé sincero, ¿cuántos de estos ya haces?"]
  };
  const REPLIES = {
    en: ["it's called RIR. it's not out yet, the early access list is in my bio", "RIR! still in early access, link's in my bio", "the app is RIR, you can get early access from the link in my bio"],
    hu: ["RIR a neve. Még nem jelent meg, a bio-mban lévő linken fel tudsz iratkozni a korai hozzáférésre", "RIR! Még korai hozzáférésben van, a link a bio-mban"],
    es: ["Se llama RIR. Todavía no ha salido, la lista de acceso anticipado está en mi bio", "¡RIR! Aún está en acceso anticipado, el enlace está en mi bio"]
  };

  const PHONE_EXPLAIN = [
    "every set gets a \"reps left\" number.\nthat's how you know when to add weight",
    "I log how many reps I had left after every set.\nif it's easy, the weight goes up next week",
    "I log every set here.\nweight, reps and how close I was to failure",
    "I see last week's numbers before every set.\nso I know exactly what to beat",
    "my whole week is planned in here.\nI just open it and train",
    "the rest timer starts after every set.\nno more 10 minute breaks on my phone",
    "I stopped guessing.\nevery set I've done is saved here",
    "reps in reserve = how many more you could do.\nI write it down after every set",
    "I check the number before I add weight.\n0 or 1 left means stay, 3+ means go up",
    "this is my workout from today.\nevery set, every weight, every rest",
    "once I started writing it down\nthe numbers actually started going up",
    "I used to train on feeling.\nnow I train on numbers"
  ];

  const FORMATS = [
    // ---------------------------------------------------------------- HU tips
    {
      id: "hu-tips", label: "HU tips", lang: "hu", persona: "hu-guy",
      note: "Cover + numbered tips on the HU guy's photos; one numbered tip on an RIR screen, on slide 3 or the last slide",
      banks: {
        appTips: [
          "Írd fel minden sorozatod\nén itt látom, mit emeltem múlt héten",
          "Minden sorozat után írd be, hány ismétlés maradt\nebből tudod, mikor jöhet a nehezebb súly",
          "Ne fejből eddz\nén minden edzésemet itt vezetem",
          "Edzés előtt nézd meg a múlt heti számaidat\nén itt csekkolom minden alkalommal",
          "Mérd a fejlődést, ne érezd\nitt látom hétről hétre, mennyit nőttek a súlyok"
        ]
      },
      topics: {
        bicepsz: {
          covers: [
            "{n} dolog, amitől a bicepszed TÉNYLEG nőni fog",
            "{n} dolog, ami miatt nem nő a karod",
            "{n} tipp, amit bárcsak hamarabb tudtam volna a karedzésről"
          ],
          tips: [
            "Ferde pados bicepsz\nnyújtott helyzetben nő a legjobban",
            "Kalapács hajlítás\nettől lesz vastag a karod oldalról",
            "Vidd közel a bukáshoz\nmax 1–3 ismétlés maradjon a tankban",
            "Lassan engedd vissza\na negatív szakasz is számít",
            "Ne lendítsd a súlyt\nha a hátad is dolgozik, túl nehéz",
            "Ne feledkezz meg a tricepszről\na felkar nagyobb részét ő adja",
            "Teljes mozgástartomány\nfél ismétlésért fél eredmény jár",
            "Hetente kétszer edzd\nelég, ha minden sorozat számít"
          ]
        },
        altalanos: {
          covers: [
            "{n} dolog, amitől TÉNYLEG izmosodni fogsz",
            "{n} dolog, amit senki nem mondott el, amikor elkezdtem edzeni",
            "{n} tipp kezdőknek, amit bárcsak az első napon tudtam volna",
            "{n} dolog, ami több izmot hozott, mint bármelyik új program",
            "{n} szabály, amit minden edzésen betartok"
          ],
          tips: [
            "Progresszív terhelés\nminden héten egy kicsivel több súly vagy ismétlés",
            "Írd fel a sorozataidat\nkülönben nem tudod, mit kell megverni",
            "Aludj eleget\naz izom nem az edzőteremben nő, hanem utána",
            "Egyél elég fehérjét\nminden főétkezésbe jusson belőle",
            "Maradj egy programnál\nlegalább 8 hétig",
            "Pihenj rendesen a sorozatok között\nnehéz gyakorlatnál a 2–3 perc is rendben van",
            "Kevesebb gyakorlat, több erőfeszítés\nnem a mennyiség számít",
            "Ha még 5 ismétlés maradt benned\naz bemelegítés, nem munkasorozat",
            "Az alapgyakorlatokkal kezdj\nguggolás, nyomás, húzás, evezés",
            "Ne másokhoz hasonlítsd magad\na múlt heti önmagadat kell megverned"
          ]
        }
      },
      captions: [
        "Mentsd el a következő edzésedhez 💪",
        "Ezt bárcsak valaki elmondta volna az első napon",
        "Melyiket csinálod már? Írd meg kommentben",
        "Küldd el annak, akivel együtt edzel",
        "Ezektől indult be végre a fejlődés",
        "Holnap próbáld ki az elsőt",
        "Te melyiket hagytad ki eddig?",
        "Kezdőként ezeket tanultam meg a legnehezebben"
      ],
      tags: ["#edzéstippek", "#izomépítés", "#konditerem"]
    },

    // ---------------------------------------------------------------- HU soha
    {
      id: "hu-soha", label: "HU soha", lang: "hu", persona: "hu-guy",
      note: "Cover + numbered don'ts, the last one on an app screen",
      banks: {
        covers: [
          "{n} dolog, amit SOHA ne csinálj, ha izmot akarsz építeni:",
          "{n} hiba, ami miatt hónapokig egy helyben toporogtam",
          "{n} dolog, amit SOHA ne csinálj kezdőként az edzőteremben",
          "{n} dolog, amivel csak az idődet pazarolod az edzőteremben",
          "{n} szokás, amit azonnal elhagynék, ha újrakezdeném",
          "{n} dolog, amit SOHA ne csinálj, ha erősebb akarsz lenni",
          "Ne kövesd el ezt a {n} hibát, ha most kezdesz edzeni",
          "{n} dolog, ami miatt nem látszik a munkád"
        ],
        tips: [
          "Ne válts programot minden héten\nadj neki legalább 8 hetet",
          "Ne a pumpáért eddz\nhanem azért, hogy több legyen az ismétlés vagy a súly",
          "Ne hagyd abba, amikor égni kezd\nmax 1–3 ismétlés maradjon a tankban",
          "Ne lendítsd a súlyt\nha nem tudod kontrollálni, túl nehéz",
          "Ne hagyd ki a lábnapot\na lábad is ugyanúgy fejlődni akar",
          "Ne eddz minden nap bukásig\na pihenés is az edzés része",
          "Ne másold a profik programját\nnekik más az alapjuk és a regenerációjuk",
          "Ne telefonozz fél órát a sorozatok között\nlegyen pihenőidőd, és tartsd is be",
          "Ne félj a nehezebb súlyoktól\njó technikával ezek visznek előre",
          "Ne csak a tükörizmokat eddz\na hátad ugyanannyit számít",
          "Ne másokhoz hasonlítsd magad\ncsak a múlt heti önmagadat kell megverned",
          "Ne spórold ki az alvást\nfáradtan minden sorozat nehezebb"
        ],
        appTips: [
          "Ne fejből eddz\nírd fel minden sorozatod, különben nem tudod, mit kell túlszárnyalni",
          "Ne találgasd a súlyt\nén minden sorozatot felírok, és látom, mit emeltem múlt héten",
          "Ne az érzéseidre hagyatkozz\nén itt vezetem az összes számomat",
          "Ne úgy kezdj edzést, hogy nem tudod a múlt heti számaidat\nén itt nézem meg minden alkalommal",
          "Ne hagyd, hogy elvesszenek a jegyzeteid\nén minden sorozatot ide írok fel",
          "Ne tippeld, mennyi maradt a tankban\nminden sorozat után beírom, hány ismétlés maradt",
          "Ne csináld ugyanazt hónapokig\nitt látom, mikor jön a nehezebb súly",
          "Ne saccold a pihenőt\nnálam minden sorozat után itt indul az időzítő"
        ]
      },
      captions: [
        "Én mindegyiket elkövettem. Te melyiket?",
        "Mentsd el, mielőtt újra elkövetnéd",
        "Küldd el annak, aki minden héten új programot kezd",
        "Ezek miatt toporogtam egy helyben hónapokig",
        "Melyik volt a te hibád?",
        "Kezdőként ezt kellett volna hallanom",
        "A 3. volt a legnehezebb leszokni róla",
        "Mentsd el, és nézd meg a következő edzés előtt"
      ],
      tags: ["#izomépítés", "#edzőterem", "#kezdőknek"]
    },

    // ---------------------------------------------------------------- HU RIR (the app's name is the lesson)
    {
      id: "hu-rir", label: "HU mi az RIR", lang: "hu", persona: "hu-guy",
      note: "Teaches RIR (reps in reserve) as a story in fixed order, last slide on the app. The caption asks for a number, so comments are easy.",
      topics: {
        "mi-az-rir": {
          covers: [
            "Ha nem tudod, mi az az RIR, valószínűleg ezért nem nősz",
            "1 szám, amit minden sorozat után felírok",
            "Ezt csinálja rosszul szinte mindenki a teremben, és nem is tudja",
            "Az edzőteremben senki nem kérdezi meg tőled ezt a kérdést"
          ],
          s1: ["RIR = Reps In Reserve\nhány ismétlés maradt még benned a sorozat végén"],
          s2: ["RIR 0 = bukás, egy se ment volna már\nRIR 3 = még hármat meg tudtál volna csinálni"],
          s3: ["A legtöbben 4–5 tartalékkal teszik le a súlyt\naztán csodálkoznak, hogy nem nőnek"],
          s4: ["Izomépítéshez 1–2 maradjon benned\nnem kell minden sorozatot bukásig vinni"],
          app: [
            "Én minden sorozat után beírom\nés látom, mikor jöhet a nehezebb súly",
            "3+ maradt? Jövő héten nehezebb\n0–1 maradt? Marad a súly. Ennyi az egész"
          ]
        },
        "teszt": {
          covers: [
            "Teszteld magad: tényleg elég keményen edzel?",
            "Holnap csináld meg ezt a tesztet az edzőteremben",
            "30 másodperces teszt, ami megmutatja, miért nem nősz"
          ],
          s1: ["Csinálj egy sorozatot a szokásos súlyoddal\nde ott, ahol abbahagynád, ne hagyd abba"],
          s2: ["Számold, hány tiszta ismétlés jön még ki\nez a szám a te RIR-ed"],
          s3: ["Ha 4 vagy több jött ki\neddig bemelegítő sorozatokat csináltál"],
          s4: ["Ha 1–2 jött ki\njó helyen vagy, csak tartsd is meg"],
          app: [
            "Azóta minden sorozat után felírom\nhány ismétlés maradt bennem",
            "Én itt vezetem minden sorozatnál\nígy nem tudom becsapni magam"
          ]
        },
        "ugyanaz-a-suly": {
          covers: [
            "Hónapokig ugyanazt a súlyt emeltem. Ez volt a baj",
            "Minden edzésen elfáradtam, mégsem nőttem. Ezért",
            "Fél évig toporogtam egy helyben, aztán valaki feltett egy kérdést"
          ],
          s1: ["Minden edzésen elfáradtam\nszóval azt hittem, elég keményen dolgozom"],
          s2: ["Aztán valaki megkérdezte: hány ismétlés maradt benned?\nfogalmam sem volt"],
          s3: ["Kiderült, hogy minden sorozat végén 4–5 maradt bennem\naz nem munka, az bemelegítés"],
          app: [
            "Most minden sorozat után beírom, mennyi maradt\nés végre megint nőnek a súlyok",
            "Ide írok fel mindent\nés látom, mikor kell emelni"
          ]
        }
      },
      captions: [
        "Hány ismétlés maradt benned a mai utolsó sorozatodnál? Őszintén 👇",
        "A legtöbben 4-nél leteszik a súlyt. Te? 👇",
        "Az app, amiben vezetem, pont erről kapta a nevét: RIR",
        "Csináld meg holnap, és írd meg, mennyi jött ki 👇",
        "Küldd el annak, aki minden sorozat után azt mondja, hogy „nem ment több”",
        "Mentsd el, és figyeld a következő edzésen"
      ],
      pins: [
        "Írd meg, hány ismétlés maradt benned az utolsó sorozatodnál 👇",
        "0, 1, 2 vagy 5+? Írd meg őszintén 👇",
        "Aki megcsinálja a tesztet, írja meg az eredményt 👇"
      ],
      tags: ["#rir", "#izomépítés", "#edzéstippek"]
    },

    // ---------------------------------------------------------------- HU hipertrófia blokk (the app's own plan)
    {
      id: "hu-blokk", label: "HU hipertrófia blokk", lang: "hu", persona: "hu-guy",
      note: "#edzésterv from the app's \"Hipertrófia blokk\" template (exercises exactly as in the app): RIR 3→2→1→deload, then the 4 days, last slide on the app.",
      topics: {
        "hiper-blokk": {
          covers: [
            "Ezzel a 4 hetes blokkal építek izmot (mentsd el)",
            "4 hét, heti 4 edzés: a hipertrófia blokkom",
            "Az edzésterv, ami hétről hétre közelebb visz a határhoz",
            "Ha nem nősz, próbáld ki ezt a 4 hetet"
          ],
          s1: ["A trükk nem a gyakorlatokban van:\n1. hét: 3 ismétlés marad benned\n2. hét: 2 marad\n3. hét: 1 marad\n4. hét: könnyített hét"],
          s2: ["Heti 4 edzés:\nhétfő: Felső 1\nkedd: Alsó 1\ncsütörtök: Felső 2\npéntek: Alsó 2"],
          s3: ["Felső 1\nferde fekvenyomás rúddal 3×8–12\ngépi evezés (alátámasztott) 3×8–12\ngépi vállnyomás 3×10–12\nszűk fogású lehúzás 3×10–12\nkábeles oldalemelés 3×12–20\nkábel curl 3×10–15\nkábeles fejfölötti nyújtás 3×10–15"],
          s4: ["Alsó 1\nhack squat 3×8–12\nromán felhúzás 3×8–10\nlábnyújtás gépen 3×12–15\nülő lábhajlítás gépen 3×10–15\nhip thrust 3×8–12\nülő vádliemelés 3×12–20"],
          s5: ["Felső 2\nkézisúlyzós fekvenyomás 3×8–12\negykezes kábellehúzás 3×10–12\ntárogató gép 3×12–15\negykezes kézisúlyzós evezés 3×8–12\nhátsó vállgép 3×12–20\nferde padon curl 3×10–15\ntricepsz letolás rúddal 3×10–15"],
          s6: ["Alsó 2\nlábtolás 3×10–15\nbolgár kitörés 3×8–12\nfekvő lábhajlítás gépen 3×10–15\nkábeles pull-through 3×12–15\naddukciós gép 2×12–15\nvádliemelés lábtológépen 3×12–20"],
          screens: ["preview", "block"],
          app: [
            "Ez a blokk benne van az appban\nminden héten megmondja, hány ismétlés maradjon",
            "Az app minden sorozatnál mutatja, mennyi maradjon benned\nés mit emeltél legutóbb",
            "Én az appban csinálom\nbeírom, hány ismétlés maradt, és látom, mikor emeljek"
          ]
        }
      },
      captions: [
        "4 hét, aztán kezdheted elölről nehezebb súlyokkal. Mentsd el 💪",
        "Melyik héten szoktad feladni? 👇",
        "Ez a Hipertrófia blokk az RIR appból",
        "Mentsd el, és kezdd hétfőn",
        "Küldd el annak, akivel együtt edzel"
      ],
      pins: ["Kipróbálod? Írd meg, hányadik hétnél tartasz 👇", "Te hány ismétlést szoktál benn hagyni? 👇"],
      tags: ["#edzésterv", "#hipertrófia", "#izomépítés"]
    },

    // ---------------------------------------------------------------- HU edzésterv (underrated split)
    {
      id: "hu-split", label: "HU edzésterv", lang: "hu", persona: "hu-guy",
      note: "#edzésterv: an underrated split in fixed order (cover, why, week, days), last slide on the app's plan screen. Asking for the viewer's split gets comments.",
      topics: {
        "torzs-vegtag": {
          covers: [
            "Az edzésterv, amiről senki nem beszél: Torso / Limbs",
            "Nem PPL, nem upper/lower. Ezt a splitet senki nem ismeri",
            "4 napos edzésterv, ami jobban működik, mint a PPL-ed",
            "Ha unod a PPL-t, próbáld ki ezt a splitet"
          ],
          s1: ["Miért jó?\na kar a lábnapra kerül, így friss\na torso nap nem tart 2 óráig\nminden izom hetente 2×"],
          s2: ["A hét:\nhétfő: Torso A\nkedd: Limbs A\nszerda: pihenő\ncsütörtök: Torso B\npéntek: Limbs B"],
          s3: ["Torso A\nfekvenyomás 3×6–8\nmellkastámaszos evezés 3×8–10\nferde pados nyomás 3×8–12\nlehúzás 3×10–12\noldalemelés 3×12–15"],
          s4: ["Limbs A\nguggolás 3×6–8\nromán felhúzás 3×8–10\nlábhajlítás gépen 3×10–12\nferde pados bicepsz 3×10–12\nfej fölötti tricepsz 3×10–12"],
          s5: ["Torso B\nvállból nyomás 3×6–8\nhúzódzkodás 3×6–10\ntárogatás kábellel 3×10–15\nkábeles evezés 3×10–12\nhátsó váll 3×12–15"],
          s6: ["Limbs B\nlábtolás 3×8–12\nbolgár guggolás 3×8–10\nlábnyújtás 3×12–15\nkalapács bicepsz 3×10–12\ntricepsz letolás 3×10–15"],
          app: [
            "Minden sorozatnál 1–2 ismétlés maradjon benned\nén az appban vezetem, és látom, mikor emeljek",
            "Ezt a tervet vezetem az appban\nminden sorozat után beírom, hány ismétlés maradt"
          ]
        },
        "elol-hatul": {
          covers: [
            "Az edzésterv, amiről senki nem beszél: Anterior / Posterior",
            "Elülső és hátsó lánc: a legalulértékeltebb 4 napos split",
            "Nem PPL, nem bro split. Próbáld ki ezt 8 hétig"
          ],
          s1: ["Miért jó?\naz egyik nap a test eleje, a másik a hátulja\nnem fárad el kétszer ugyanaz az izom\nminden izom hetente 2×"],
          s2: ["A hét:\nhétfő: Anterior A\nkedd: Posterior A\nszerda: pihenő\ncsütörtök: Anterior B\npéntek: Posterior B"],
          s3: ["Anterior A\nfekvenyomás 3×6–8\nguggolás 3×6–8\nvállból nyomás 3×8–10\nlábnyújtás 3×12–15\nbicepsz 3×10–12"],
          s4: ["Posterior A\nromán felhúzás 3×6–8\nmellkastámaszos evezés 3×8–10\nlábhajlítás 3×10–12\nlehúzás 3×10–12\ntricepsz 3×10–12"],
          s5: ["Anterior B\nferde pados nyomás 3×8–10\nlábtolás 3×8–12\ntárogatás 3×10–15\noldalemelés 3×12–15\nkalapács bicepsz 3×10–12"],
          s6: ["Posterior B\ncsípőemelés 3×8–10\nhúzódzkodás 3×6–10\nkábeles evezés 3×10–12\nhátsó váll 3×12–15\nvádli 3×10–15"],
          app: [
            "Minden sorozatnál 1–2 ismétlés maradjon benned\nén az appban vezetem, és látom, mikor emeljek",
            "Ezt a tervet vezetem az appban\nminden sorozat után beírom, hány ismétlés maradt"
          ]
        }
      },
      captions: [
        "Mentsd el, és próbáld ki 8 hétig. Te milyen splitet csinálsz? 👇",
        "PPL vagy ez? Írd meg kommentben 👇",
        "Mentsd el a következő edzésblokkodra",
        "Küldd el annak, aki 3 éve ugyanazt a PPL-t csinálja",
        "Az appban, amiben vezetem, ez egy kattintás: RIR"
      ],
      pins: ["Milyen splitet csinálsz most? 👇", "Kipróbálnád? Írd meg, melyik napot csinálnád másképp 👇"],
      tags: ["#edzésterv", "#split", "#izomépítés"]
    },

    // ---------------------------------------------------------------- HU phone
    {
      id: "hu-phone", label: "HU telefon", lang: "hu", persona: "hand",
      note: "Phone in hand with the app + regret hook, then the same screen with one line (the 6.6M Lyfta format)",
      banks: {
        hook: [
          "3 év edzés 💀\nés ezt senki nem mondta el 😭",
          "2 éve edzek 💀\nés csak most jöttem rá erre 😭",
          "elment az első évem a teremben 💀\nmert ezt senki nem mondta el 😭",
          "miért nem szólt senki 😭\n4 év edzés után 💀",
          "én, amikor rájöttem, hogy\negyetlen sorozatot sem írtam fel soha 💀",
          "az a sok év,\namikor csak saccoltam a súlyt 😭",
          "ezt a trükköt kellett volna\naz első napon tudnom 😭"
        ],
        explain: [
          "minden sorozathoz beírom, hány ismétlés maradt\nebből tudom, mikor jöhet a nehezebb súly",
          "minden sorozat előtt látom a múlt heti számaimat\nígy tudom, mit kell megverni",
          "0–1 maradt: marad a súly\n3+ maradt: jövő héten nehezebb",
          "az egész hetem be van tervezve\ncsak megnyitom és edzek",
          "a pihenőidő magától indul minden sorozat után\nnincs több 10 perces telefonozás",
          "régen érzésre edzettem\nmost számokra",
          "amióta felírom\nazóta nőnek a számok is"
        ]
      },
      captions: [
        "az app neve RIR",
        "RIR a neve, minden sorozatomat ebben vezetem",
        "RIR = reps in reserve, ennyi az egész trükk",
        "az app RIR. Írd be kommentbe, ha érdekel, hogyan használom",
        "RIR. Bárcsak hamarabb rátaláltam volna"
      ],
      pins: ["Te felírod a sorozataidat, vagy fejből edzel? 👇", "Írd meg, ha érdekel, hogyan használom 👇"],
      tags: ["#edzésnapló", "#edzéstippek", "#progresszívterhelés"]
    },

    // ---------------------------------------------------------------- HU tier list
    {
      id: "hu-tier", label: "HU tier list", lang: "hu", persona: "pov",
      note: "S–D tier list. Tier lists start arguments in the comments. The \"naplo\" topic ends on the app.",
      topics: {
        naplo: {
          title: ["Így vezeted az edzéseidet? Rangsor", "Edzésnapló módszerek tier list", "Hogyan jegyzed az edzéseidet, rangsorolva"],
          S: ["minden sorozat + hány ismétlés maradt", "app, ami megmondja, mikor emelj súlyt"],
          A: ["jegyzetek app", "Excel tábla"],
          B: ["papír füzet", "jegyzetek app"],
          C: ["fotó a súlytömbről", "üzenet saját magadnak"],
          D: ["„majd emlékszem rá”", "érzésre"],
          app: ["Így néz ki az S tier\nminden sorozat, súly és tartalék ismétlés", "Ez az én S tierem\nminden sorozatot itt vezetek"]
        },
        bicepsz: {
          title: ["Bicepsz gyakorlatok tier list", "Karedzés gyakorlatai, rangsorolva"],
          S: ["ferde pados hajlítás  ·  scott pad"], A: ["kalapács  ·  kábeles hajlítás"], B: ["rudas hajlítás  ·  EZ rúd"],
          C: ["koncentrált hajlítás"], D: ["bicepsz a guggolóállványban"]
        },
        hat: {
          title: ["Hát gyakorlatok tier list", "Hátgyakorlatok, rangsorolva"],
          S: ["mellkastámaszos evezés  ·  lehúzás"], A: ["húzódzkodás  ·  kábeles evezés"], B: ["döntött törzsű evezés  ·  egykezes evezés"],
          C: ["felhúzás a hát méretéért"], D: ["fél ismétlések a lehúzón"]
        }
      },
      captions: ["Egyetértesz? 👇", "Mit tennél feljebb?", "Írd meg a te S tieredet 👇", "Kommentben megvitathatjuk", "Rangsorold a sajátjaidat lent"],
      pins: ["Mit raknál át másik sorba? 👇", "Mi a te S tiered? 👇"],
      tags: ["#tierlist", "#edzéstippek", "#konditerem"]
    },

    // ---------------------------------------------------------------- HU iceberg
    {
      id: "hu-iceberg", label: "HU jéghegy", lang: "hu", persona: "pov",
      note: "Drawn iceberg with 5 levels; the deepest level is RIR, then the app screen",
      banks: {
        title: ["Az edzőtermi jéghegy", "Az izomépítés jéghegye", "Mennyire mély az edzéstudásod?"],
        l0: ["emelj súlyt  ·  egyél fehérjét", "járj edzeni  ·  igyál vizet", "eddz rendszeresen  ·  aludj"],
        l1: ["progresszív terhelés  ·  kreatin", "lábnap  ·  teljes mozgástartomány", "8 óra alvás  ·  alapgyakorlatok"],
        l2: ["lassú negatív  ·  deload hét", "2–3 perc pihenő  ·  nyújtott helyzet", "egy program 8 hétig  ·  kevesebb felesleges sorozat"],
        l3: ["hatékony ismétlések  ·  részismétlések nyújtásban", "fáradtságkezelés  ·  gyakorlatsorrend", "heti sorozatszám izmonként  ·  technika a súly előtt"],
        l4: ["RIR: hány ismétlés maradt benned  ·  megverni a naplódat", "minden sorozat felírva  ·  tudni, mikor jöhet súly", "1–2 tartalék ismétlés minden munkasorozatnál"],
        app: [
          "A jéghegy alja:\nírd fel, hány ismétlés maradt benned minden sorozat után",
          "Az 5. szint unalmas.\nminden sorozat, súly és tartalék ismétlés felírva",
          "Így néz ki a legalja.\nminden sorozat után beírom, mennyire voltam közel a bukáshoz"
        ]
      },
      captions: ["Te hányas szinten vagy? 👇", "A legtöbben a 2. szintnél megállnak", "Az 5. szinten van a fejlődés. Én RIR-ben vezetem", "Őszintén: hányas szint?"],
      pins: ["Hányas szinten vagy? 👇", "Mit tennél az 5. szintre? 👇"],
      tags: ["#jéghegy", "#edzéstippek", "#izomépítés"]
    },

    // ---------------------------------------------------------------- EN muscles
    {
      id: "en-muscles", label: "EN muscles", lang: "en", persona: "back",
      note: "Muscles I regret not training: cover, numbered muscles, app slides in between",
      banks: {
        covers: [
          "Muscles I regret not training when I started\n&\nhow to train them",
          "Muscles I ignored for years\n&\nhow I train them now",
          "Muscles that make you look bigger in a t-shirt\n&\nhow to train them",
          "Muscles beginners always skip\n&\nhow to fix it",
          "Muscles I wish I trained from day one",
          "Underrated muscles that change your whole look",
          "Muscles nobody trains in their first year\n&\nwhy you should",
          "Muscles I'd train first if I started over"
        ],
        muscles: [
          "Traps\n• most people skip them, that's why you shouldn't\n• they make you look bigger in a t-shirt",
          "Side delts\n• the fastest way to look wider\n• lateral raises, light weight, close to failure",
          "Brachialis\n• the muscle under your biceps\n• hammer curls make your arm look thicker",
          "Rear delts\n• they round out your shoulders from the back\n• reverse flyes or face pulls, slow and controlled",
          "Calves\n• they show every time you wear shorts\n• full stretch at the bottom, pause, then up",
          "Upper chest\n• fills out the top of your shirt\n• incline press at a low angle",
          "Lats\n• they give you the V shape\n• pull-ups and rows, pull with your elbows",
          "Forearms\n• they're out every time you roll up your sleeves\n• heavy holds and wrist curls",
          "Hamstrings\n• half of your upper leg\n• Romanian deadlifts, feel the stretch",
          "Glutes\n• they help in almost every big lift\n• hip thrusts and deep squats",
          "Triceps long head\n• the biggest part of the back of your arm\n• overhead extensions, deep stretch",
          "Mid back\n• the thickness you see from the side\n• chest-supported rows, squeeze at the top",
          "Abs\n• they're a muscle too, train them like one\n• weighted crunches and leg raises, add reps over time"
        ],
        app: [
          "I track every set, if the reps go up the weight goes up",
          "I log every set here so I know what to beat next week",
          "this is where I write down every set, weight and reps",
          "every set gets a \"reps left\" number.\nthat's how I know when to add weight",
          "I check last week's numbers here before every set",
          "I plan which muscles get trained each week right here",
          "I don't guess anymore, every workout is in here",
          "the rest timer starts here after every set, so I actually rest"
        ]
      },
      captions: [
        "save this for your next workout",
        "which one do you skip?",
        "send this to your gym partner",
        "I wish someone told me this in year one",
        "add one of these to next week's plan",
        "the muscles nobody talks about",
        "be honest, how many of these do you train?",
        "your t-shirt will thank you"
      ],
      tags: ["#musclebuilding", "#hypertrophy", "#gymtips"]
    },

    // ---------------------------------------------------------------- EN glow-up
    {
      id: "en-glowup", label: "EN glow-up", lang: "en", persona: "pov",
      note: "POV gym photo line, then the training calendar (yellow text). Lines pair by position.",
      banks: {
        a: [
          "I went from zero...",
          "me in January...",
          "I used to skip the gym every time it rained...",
          "POV: you stopped waiting for motivation...",
          "I used to go \"when I felt like it\"...",
          "the year I kept quitting after two weeks...",
          "it started with one workout...",
          "everyone said it's just a phase...",
          "I stopped counting the days...",
          "the before nobody saw...",
          "I thought I didn't have time...",
          "one bad week used to end everything..."
        ],
        b: [
          "to my own hero",
          "me in December",
          "now it's not even a question",
          "and just showed up",
          "this is what showing up looks like",
          "and the year I didn't",
          "then it became who I am",
          "it's been a long phase",
          "and started making them count",
          "the after nobody expected",
          "turns out I had 45 minutes",
          "now it's just one bad week"
        ]
      },
      captions: [
        "it was never about motivation. I just started tracking. the app is RIR",
        "every square is a workout I logged in RIR",
        "consistency looks like this. tracked in RIR",
        "my training calendar from RIR. still going",
        "not perfect, just consistent. the app is RIR",
        "the app is RIR if anyone asks",
        "one square at a time. (RIR app)",
        "the calendar is from RIR, the work is mine"
      ],
      tags: ["#glowup", "#fitnessjourney", "#consistency"]
    },

    // ---------------------------------------------------------------- EN breakup
    {
      id: "en-breakup", label: "EN breakup", lang: "en", persona: "car-guy",
      note: "Car selfie + chat bubble, then the training calendar",
      banks: {
        chat: [
          "I think we should take a break",
          "we need to talk",
          "I don't think this is working anymore",
          "you've changed",
          "can you come get your hoodie",
          "I need some space",
          "it's not you, it's me",
          "I think we want different things",
          "let's just be friends",
          "I met someone"
        ],
        heat: [
          "Guess which week I got that text",
          "you can tell exactly when it happened",
          "she said I'd never change",
          "the calendar remembers that week",
          "the week everything changed",
          "she needed space. I needed a gym",
          "guess when I stopped replying",
          "I took the break. just not from the gym",
          "can you spot the exact week",
          "heartbreak looks different in a calendar",
          "no need to ask how I'm doing",
          "the glow up started on a Tuesday"
        ]
      },
      times: ["9:41", "23:14", "0:37", "21:52", "7:03", "22:08", "1:16"],
      captions: [
        "the app is RIR if you want your own calendar",
        "every square is a workout. tracked in RIR",
        "healing looks like this. the app is RIR",
        "some people text back. I log sets. (RIR)",
        "the calendar is from RIR, the glow up is from me",
        "the app is RIR. the text is real",
        "logged every workout since that night. the app is RIR",
        "best breakup of my life. calendar from RIR"
      ],
      tags: ["#glowup", "#breakup", "#gymmotivation"]
    },

    // ---------------------------------------------------------------- EN phone
    {
      id: "en-phone", label: "EN phone", lang: "en", persona: "hand",
      note: "Phone in hand with the app, then the same screen full size with one explanation line",
      banks: {
        explain: PHONE_EXPLAIN,
        hook: [
          "3 years of gym 💀\nand no one told me 😭",
          "2 years of lifting 💀\nand I just found this out 😭",
          "I wasted my first year in the gym 💀\nbecause no one told me this 😭",
          "6 months of training 😭\nand I was doing it wrong the whole time 💀",
          "why did nobody tell me this 😭\nafter 4 years in the gym 💀",
          "me realizing I never wrote\na single set down 💀",
          "all those years of\nguessing my weights 😭",
          "the gym hack I needed\non day one 😭"
        ]
      },
      captions: [
        "the app is RIR",
        "it's called RIR. I log every set in it now",
        "reps in reserve changed how I train. the app is RIR",
        "the app is RIR, comment if you want to know how I use it",
        "I use RIR to log my sets. wish I started sooner",
        "app is RIR. reps left = how close you were to failure",
        "the app is RIR. took me way too long to find it",
        "RIR, reps in reserve. that's the whole trick"
      ],
      tags: ["#gymtips", "#progressiveoverload", "#workoutlog"]
    },

    // ---------------------------------------------------------------- EN girl
    {
      id: "en-girl", label: "EN gym girl", lang: "en", persona: "girl",
      note: "Gym-girl cover + tips on her photos, one tip on an app slide",
      banks: {
        covers: [
          "{n} gym tips that would've saved me MONTHS of wasted time",
          "{n} things I wish I knew before my first gym day",
          "{n} gym tips nobody told me as a beginner",
          "{n} things that actually grew my glutes",
          "{n} mistakes I made in my first year at the gym",
          "{n} gym tips from a girl who wasted a year doing it wrong",
          "{n} things I stopped doing at the gym (and it finally worked)",
          "{n} beginner gym tips I'd tell my younger self",
          "{n} things that changed my body more than cardio ever did",
          "how I finally started seeing progress (after a year of nothing)",
          "{n} glute tips I'd pay money to know sooner",
          "{n} gym habits that made me stop feeling lost at the gym",
          "if you're a girl starting the gym, read this first",
          "{n} things I do every leg day now"
        ],
        tips: [
          "heavy hip thrusts > 100 kickbacks\nyour glutes need load, not burn",
          "weights first, stairmaster after\nnot the other way around",
          "stop when 1-2 reps are left,\nnot when it starts to burn",
          "eat enough protein\nyour muscles need something to grow from",
          "stop changing your program every week\ngive it at least 8 weeks",
          "go slower on the way down\ncontrol the weight, don't drop it",
          "split leg day into two\none glute focused, one quad focused",
          "you won't get bulky by accident\nmuscle takes years to build",
          "don't skip your upper body\na strong back makes everything look better",
          "rest 2-3 minutes on heavy sets\nyou're not wasting time, you're recovering",
          "add weight when it gets easy\nthe same 10 kg for months won't change anything",
          "Romanian deadlifts are underrated\nhamstrings and glutes in one move",
          "sleep is part of the program\nthe progress happens after the gym",
          "bring a plan\nwandering around the gym is not a workout",
          "track your lifts, not just your weight\nthe scale won't show the muscle you built",
          "hip thrust with a pause at the top\n1 second squeeze, every rep",
          "train legs twice a week\nonce is not enough for real growth",
          "warm up with lighter sets\nnot 20 minutes on the bike",
          "the last 2 reps are the ones that count\nif they're easy, it's too light",
          "nobody is watching you\neveryone is busy with their own set",
          "cable kickbacks are a finisher\nnot your main exercise",
          "eat before you train\nyou can't lift heavy on an empty stomach",
          "deload when you feel beat up\none easy week, then you come back stronger"
        ],
        appTips: [
          "write down every set.\nif the numbers never go up, neither will your glutes",
          "I log every set here.\nif last week felt easy, I go heavier",
          "I don't train from memory anymore.\nevery workout is saved here",
          "track how many reps you had left.\nI do it after every set right here",
          "I check last week's weights here\nbefore I touch a dumbbell",
          "my plan is already on my phone.\nI open it, I train, I log",
          "I write down every set.\nit's the only way I know I'm getting stronger",
          "I let the rest timer run here\nafter every set, no more guessing",
          "if I had 3+ reps left,\nthe weight goes up next week. it's all in here",
          "my glute days are planned in here.\nno more guessing what to do next"
        ]
      },
      captions: [
        "save this for your next leg day",
        "screenshot this before leg day",
        "tag the friend who needs this",
        "which one did you learn the hard way?",
        "send this to your gym bestie",
        "I wish I knew this on day one",
        "start with tip 1 tomorrow",
        "beginner girls, this one's for you",
        "the stairmaster can wait",
        "trust the process, but write it down"
      ],
      tags: ["#gymgirl", "#glutes", "#gymtipsforbeginners"]
    },

    // ---------------------------------------------------------------- ES gym girl
    {
      id: "es-girl", label: "ES chica gym", lang: "es", persona: "girl",
      note: "Same as EN gym girl, in Spanish. App slides show the HU screens until Spanish ones exist.",
      banks: {
        covers: [
          "{n} consejos de gym que me habrían ahorrado MESES",
          "{n} cosas que ojalá hubiera sabido mi primer día en el gym",
          "{n} cosas que de verdad hicieron crecer mis glúteos",
          "{n} errores que cometí en mi primer año de gym",
          "{n} cosas que dejé de hacer en el gym (y por fin funcionó)",
          "si eres chica y empiezas el gym, lee esto primero",
          "{n} consejos de gym que nadie me dio cuando empecé",
          "cómo por fin empecé a ver resultados (después de un año sin nada)"
        ],
        tips: [
          "hip thrust pesado > 100 patadas de glúteo\ntus glúteos necesitan carga, no ardor",
          "primero pesas, después escaladora\nno al revés",
          "para cuando te queden 1-2 repeticiones,\nno cuando empiece a arder",
          "come suficiente proteína\ntus músculos necesitan con qué crecer",
          "deja de cambiar de rutina cada semana\ndale al menos 8 semanas",
          "baja más despacio\ncontrola el peso, no lo dejes caer",
          "divide el día de pierna en dos\nuno de glúteo y uno de cuádriceps",
          "no te vas a poner enorme sin querer\nel músculo tarda años",
          "no te saltes el tren superior\nuna espalda fuerte mejora todo",
          "descansa 2-3 minutos en series pesadas\nno pierdes tiempo, te recuperas",
          "sube el peso cuando se vuelva fácil\nlos mismos 10 kg durante meses no cambian nada",
          "el peso muerto rumano está infravalorado\nisquios y glúteos en un solo ejercicio",
          "dormir es parte del plan\nel progreso pasa después del gym",
          "ve con un plan\ndar vueltas por el gym no es entrenar",
          "las últimas 2 repeticiones son las que cuentan\nsi son fáciles, pesa muy poco",
          "nadie te está mirando\ntodos están con su serie"
        ],
        appTips: [
          "apunta cada serie.\nsi los números no suben, tus glúteos tampoco",
          "apunto cada serie aquí.\nsi la semana pasada fue fácil, subo el peso",
          "ya no entreno de memoria.\ncada entreno queda guardado aquí",
          "apunta cuántas repeticiones te quedaban.\nyo lo hago después de cada serie, aquí",
          "miro los pesos de la semana pasada aquí\nantes de tocar una mancuerna",
          "mi plan ya está en el móvil.\nlo abro, entreno y apunto"
        ]
      },
      captions: [
        "guárdalo para tu próximo día de pierna",
        "¿cuál aprendiste por las malas?",
        "mándaselo a tu amiga del gym",
        "ojalá lo hubiera sabido el primer día",
        "empieza mañana con el consejo 1",
        "chicas que empiezan, esto es para vosotras"
      ],
      tags: ["#gymgirl", "#gluteos", "#consejosgym"]
    },

    // ---------------------------------------------------------------- HU gym girl
    {
      id: "hu-girl", label: "HU edzős lány", lang: "hu", persona: "girl",
      note: "Same as EN gym girl, in Hungarian.",
      banks: {
        covers: [
          "{n} edzőtermi tipp, ami HÓNAPOKAT spórolt volna nekem",
          "{n} dolog, amit bárcsak tudtam volna az első edzésem előtt",
          "{n} dolog, amitől tényleg nőtt a fenekem",
          "{n} hiba, amit az első évemben elkövettem a teremben",
          "{n} dolog, amit abbahagytam a teremben (és végre működött)",
          "Ha lányként most kezded a termet, ezt olvasd el először",
          "{n} tipp, amit kezdőként senki nem mondott el",
          "Így kezdtem végre fejlődni (egy év semmi után)"
        ],
        tips: [
          "nehéz hip thrust > 100 hátrarúgás\na fenekednek súly kell, nem égés",
          "előbb súlyok, utána lépcsőgép\nnem fordítva",
          "akkor állj meg, amikor 1-2 ismétlés marad,\nnem amikor elkezd égni",
          "egyél elég fehérjét\naz izomnak kell miből nőnie",
          "ne cserélgesd hetente az edzéstervet\nadj neki legalább 8 hetet",
          "lassan engedd vissza a súlyt\nkontrolláld, ne ejtsd",
          "bontsd ketté a lábnapot\negy far- és egy combfókuszú napra",
          "nem leszel véletlenül túl izmos\naz izom évek alatt épül",
          "ne hagyd ki a felsőtestet\nerős hát mindent jobban mutat",
          "pihenj 2-3 percet a nehéz sorozatok közt\nnem időt pazarolsz, regenerálódsz",
          "emelj súlyt, ha könnyű lett\nugyanaz a 10 kg hónapokig nem változtat semmit",
          "a román felhúzás alulértékelt\ncombhajlító és far egy gyakorlatban",
          "az alvás is az edzésterv része\na fejlődés a terem után történik",
          "vigyél tervet\na teremben bóklászás nem edzés",
          "az utolsó 2 ismétlés számít igazán\nha könnyűek, túl kicsi a súly",
          "senki nem téged néz\nmindenki a saját sorozatával van elfoglalva"
        ],
        appTips: [
          "írj fel minden sorozatot.\nha a számok nem nőnek, a feneked se fog",
          "minden sorozatot itt vezetek.\nha múlt héten könnyű volt, emelek",
          "már nem fejből edzek.\nminden edzésem itt van elmentve",
          "írd fel, hány ismétlés maradt benned.\nén minden sorozat után itt csinálom",
          "itt nézem meg a múlt heti súlyokat,\nmielőtt hozzányúlok a kézisúlyzóhoz",
          "a tervem már a telefonomon van.\nmegnyitom, edzek, felírom"
        ]
      },
      captions: [
        "Mentsd el a következő lábnapodra",
        "Melyiket tanultad meg a nehezebb úton? 👇",
        "Küldd el az edzőtársadnak",
        "Bárcsak az első napon tudtam volna",
        "Holnap kezdd az 1. tippel",
        "Kezdő lányok, ez nektek szól"
      ],
      tags: ["#edzés", "#fenékedzés", "#edzőterem"]
    },

    // ---------------------------------------------------------------- research formats (Dec 2026): story with app on slide 3, quiz, pick one, flags
    {
      id: "hu-plato", label: "HU plató sztori", lang: "hu", persona: "hu-guy", recipe: "story",
      note: "Storytime: stuck on the same weight, the app is the turning point on slide 3 (pattern of the biggest gym-app slideshow accounts)",
      topics: {
        "fekvenyomas": {
          covers: ["6 hónapig ugyanazt a súlyt nyomtam fekve", "80 kg. Fél évig. Minden héten.", "Azt hittem, a genetikám a hibás", "Fél évig nem mozdult a fekvenyomásom"],
          s1: ["Minden edzésen „mindent beleadtam”\nlegalábbis azt hittem", "Mindig ugyanaz volt:\n3 sorozat, 80 kg, „majd jövő héten több”"],
          s2: ["Aztán elkezdtem felírni,\nhány ismétlés maradt bennem\nkiderült: mindig 3-4", "Kiderült, hogy minden sorozatnál\n3-4 ismétlés bennem maradt"],
          s3: ["Ha 3+ marad: jövő héten több súly\nennyi volt a szabály", "Nem keményebben edzettem\nhanem pontosabban"],
          s4: ["8 héttel később: 90 kg\nugyanannyi edzéssel", "2 hónap múlva megmozdult\nés azóta is megy"],
          app: ["Ebben vezetem minden sorozatot\nés megmondja, mikor emeljek", "Ez mondja meg, mikor jöhet több súly\nnem a hangulatom"],
          appAt: 3
        },
        "guggolas": {
          covers: ["Ezért nem nőtt a lábam 1 évig", "Egy évig ugyanazt guggoltam", "A lábnapjaim semmit nem értek. Ezért:"],
          s1: ["Lábnapon mindig a kényelmes súlyt raktam fel\nés „majd érzésre”"],
          s2: ["Senki nem mondta, hogy a sorozat végén\n1-2 ismétlésnek kéne maradnia, nem 5-nek"],
          s3: ["Azóta minden sorozat után beírom,\nhány maradt bennem"],
          s4: ["3 hónap: +20 kg a guggolásban\nés végre látszik a combomon"],
          app: ["Ebben írom be,\nhány ismétlés maradt bennem", "Itt látom, mit guggoltam múlt héten\nés mennyit kell ma"],
          appAt: 3
        }
      },
      captions: ["Neked mennyi ideje nem nőtt a súlyod? 👇", "Ha ez te vagy, mentsd el", "Fél év. Nem viccelek.", "Nem a genetikád a hibás"],
      pins: ["Neked melyik gyakorlatod ragadt be? 👇", "Hány ismétlés marad benned a végén? Őszintén 👇"],
      tags: ["#edzés", "#fekvenyomás", "#konditerem"]
    },
    {
      id: "hu-kviz", label: "HU találd ki az RIR-t", lang: "hu", persona: "hu-guy", recipe: "story",
      note: "Comment-bait quiz: guess how many reps were left, answer on the last photo slide, app last",
      topics: {
        "kviz": {
          covers: ["Szerinted hány ismétlés maradt bennem? 🤔", "Találd ki: ez tényleg a határ volt?", "Csak az igazi edzők találják el mind a hármat"],
          s1: ["1. sorozat: 100 kg × 8\nlassult az utolsó, de nem állt meg\nszerinted?"],
          s2: ["2. sorozat: 100 kg × 6\naz utolsó ismétlés 4 másodperc volt\nszerinted?"],
          s3: ["3. sorozat: 100 kg × 10\nkönnyen ment, beszélgettem közben\nszerinted?"],
          s4: ["Megoldás:\n1. sorozat: 2 maradt\n2. sorozat: 0 (a határ)\n3. sorozat: 4+ → túl könnyű, jövő héten több"],
          app: ["Minden sorozat után beírom\nés megmondja, mikor emeljek", "Ezt a számot hívják RIR-nek\nén itt vezetem"]
        }
      },
      captions: ["Hányat találtál el? 👇", "Írd meg a tippjeidet, mielőtt a végére lapozol", "Ezt kevesen találják el elsőre"],
      pins: ["Írd meg: 1, 2, 3 sorozatra mit tippeltél 👇", "Hányból hányat találtál el? 👇"],
      tags: ["#edzés", "#konditerem", "#rir"]
    },
    {
      id: "hu-valassz", label: "HU válassz egyet", lang: "hu", persona: "hu-guy", recipe: "story",
      note: "Pick-one debate slides, the last photo gives the answer, app last",
      topics: {
        "valassz": {
          covers: ["Válassz egyet (nincs rossz válasz… vagy van?)", "Ezen mindig összeveszünk a teremben", "Melyik a jobb? Kommentben döntsük el"],
          s1: ["3 sorozat teljes kifáradásig\nvagy\n5 sorozat, 2 ismétlés bennhagyva?"],
          s2: ["nehéz 5-ösök\nvagy\n12-esek, 2 bennhagyva?"],
          s3: ["heti 3 teljes test\nvagy\nheti 4 felső/alsó?"],
          s4: ["Az igazság:\nmindkettő működik,\nha hétről hétre közelebb mész a határhoz\nés felírod, hol tartasz"],
          app: ["Én itt vezetem, hány ismétlés maradt\nígy látom, fejlődök-e", "Bármelyiket választod,\nírd fel minden sorozatodat"]
        }
      },
      captions: ["Te melyiket választod? 👇", "Kommentben döntsük el", "Írd meg a válaszaidat: A vagy B?"],
      pins: ["Írd meg: A vagy B mind a háromnál 👇"],
      tags: ["#edzés", "#edzésterv", "#konditerem"]
    },
    {
      id: "en-girl-story", label: "EN gym girl story", lang: "en", persona: "girl", recipe: "story",
      note: "Storytime on the gym-girl photos: stuck for months, the app is the turning point on slide 3",
      topics: {
        "plateau": {
          covers: ["I hip thrusted the same 60 kg for 6 months", "6 months. same weight. every week.", "I thought my glutes just don't grow", "why my glutes stopped growing (and what fixed it)"],
          s1: ["every session I thought I was going hard\nI wasn't", "same 3 sets, same 60 kg,\n\"I'll go up next week\""],
          s2: ["then I started writing down\nhow many reps I had left\nit was always 4 or 5", "turns out I stopped every set\nwith 4-5 reps still in the tank"],
          s3: ["new rule: 3+ reps left\n= more weight next week", "I didn't train harder\nI trained more honestly"],
          s4: ["8 weeks later: 80 kg\nsame number of gym days", "my leggings fit different now"],
          app: ["I log every set here now\nit tells me when to go heavier", "this tells me when to add weight\nnot my mood"],
          appAt: 3
        },
        "shy": {
          covers: ["how I stopped looking lost at the gym", "gym plan for girls who hate being watched", "shy girl lower day (save this)"],
          s1: ["I used to walk around the gym\npretending to look for something"],
          s2: ["now I walk in with a plan on my phone\n4 exercises, one quiet corner"],
          s3: ["hip thrust 3×8–12\nRomanian deadlift 3×8–10\nleg press 3×10–15\nabduction machine 2×15"],
          s4: ["after every set I write down\nhow many reps I had left\nthat's it"],
          app: ["my whole plan is in here\nI open it and I'm not lost anymore", "this is the plan I follow\nno more wandering around"],
          appAt: 3
        }
      },
      captions: ["anyone else? 👇", "save this for your next leg day", "this one's for the shy girls", "it was never my genetics"],
      pins: ["what lift are you stuck on? 👇", "be honest, how many reps do you usually leave? 👇"],
      tags: ["#gymgirl", "#glutes", "#gymtok"]
    },
    {
      id: "en-flags", label: "EN red flags", lang: "en", persona: "girl", recipe: "story",
      note: "Red flags / green flags in a gym routine, dating language; app on the last slide",
      topics: {
        "flags": {
          covers: ["red flags in your gym routine 🚩", "gym red flags nobody talks about", "if your program does this, run 🚩"],
          s1: ["🚩 same weight for 3 months\nand you call it \"consistency\""],
          s2: ["🚩 every set \"to failure\"\nbut you could chat through the last rep"],
          s3: ["🚩 a new program every week\nbecause TikTok said so"],
          s4: ["🚩 no deload ever\n\"rest is for the weak\""],
          s5: ["💚 green flag: you know exactly\nwhat you lifted last week\nand how many reps you had left"],
          app: ["the green flag lives in my phone\nevery set logged here", "this is my green flag\nit tells me when to add weight"]
        }
      },
      captions: ["which one is you? 🚩", "send this to your gym bestie", "I was all 4 of these", "be honest 👇"],
      pins: ["which red flag are you? 👇", "add a red flag I missed 👇"],
      tags: ["#gymgirl", "#gymtok", "#redflags"]
    },
    {
      id: "es-plato", label: "ES estancado", lang: "es", persona: "hu-guy", recipe: "story",
      note: "Spanish storytime: stuck on the same weight, app on slide 3. App screens are Hungarian until Spanish ones exist.",
      topics: {
        "banca": {
          covers: ["6 meses levantando el mismo peso en banca", "80 kg. Medio año. Cada semana.", "Pensaba que era mi genética"],
          s1: ["Cada entreno pensaba que lo daba todo\nno era así"],
          s2: ["Empecé a apuntar cuántas repeticiones\nme quedaban en cada serie\nsiempre 3 o 4"],
          s3: ["Regla nueva: si quedan 3 o más,\nla semana que viene más peso"],
          s4: ["8 semanas después: 90 kg\nentrenando los mismos días"],
          app: ["Aquí apunto cada serie\ny me dice cuándo subir el peso"],
          appAt: 3
        }
      },
      captions: ["¿Cuánto tiempo llevas estancado? 👇", "Si eres tú, guárdalo", "No es tu genética"],
      pins: ["¿En qué ejercicio estás estancado? 👇"],
      tags: ["#gym", "#gymtok", "#pressbanca"]
    },
    {
      id: "es-flags", label: "ES red flags", lang: "es", persona: "girl", recipe: "story",
      note: "Spanish red flags on the gym-girl photos",
      topics: {
        "flags": {
          covers: ["red flags en tu rutina de gym 🚩", "si tu rutina hace esto, huye 🚩"],
          s1: ["🚩 el mismo peso durante 3 meses\ny lo llamas \"constancia\""],
          s2: ["🚩 cada serie \"al fallo\"\npero podrías seguir hablando"],
          s3: ["🚩 una rutina nueva cada semana"],
          s4: ["💚 green flag: sabes qué levantaste\nla semana pasada y cuántas\nrepeticiones te quedaban"],
          app: ["mi green flag está en el móvil\napunto cada serie aquí"]
        }
      },
      captions: ["¿cuál eres tú? 🚩", "mándaselo a tu amiga del gym", "sé sincera 👇"],
      pins: ["¿qué red flag me faltó? 👇"],
      tags: ["#gymgirl", "#gymtok", "#redflags"]
    },

    // ---------------------------------------------------------------- picture tier lists (exercise pictures from the RIR app)
    {
      id: "hu-tier-kep", label: "HU tier list képekkel", lang: "hu", persona: "pov", recipe: "tier-img",
      note: "Dark cinematic cover with the hook, then the S-D tier list filled with the app's exercise pictures",
      topics: {
        "bicepsz": { covers: ["Rangsoroltam az összes bicepsz gyakorlatot. Valaki meg fog sértődni", "A bicepsz tier list, amivel nem fogsz egyetérteni", "Ha ezt csinálod karra, sajnálom"], title: ["Bicepsz gyakorlatok, rangsorolva", "Bicepsz tier list"], rows: {"S": ["incline-db-curl", "preacher-curl"], "A": ["hammer-curl", "cable-curl", "spider-curl"], "B": ["barbell-curl", "db-curl"], "C": ["concentration-curl", "machine-curl"], "D": ["band-biceps-curl", "trx-biceps-curl"]} },
        "hat": { covers: ["Rangsoroltam a hátgyakorlatokat. A D sor fájni fog", "Ezzel a listával a fél terem vitatkozni fog", "A hátedzésed valószínűleg rossz sorban van"], title: ["Hát gyakorlatok, rangsorolva", "Hát tier list"], rows: {"S": ["machine-row", "lat-pulldown"], "A": ["pull-up", "seated-cable-row", "neutral-grip-pulldown"], "B": ["barbell-row", "db-row", "t-bar-row"], "C": ["pendlay-row", "inverted-row"], "D": ["rack-pull", "band-row"]} },
        "lab": { covers: ["Lábnap tier list. A guggolás nem lett S", "Rangsoroltam a lábgyakorlatokat. Készülj", "Ezt a listát a lábnap-kerülők nem fogják szeretni"], title: ["Láb gyakorlatok, rangsorolva", "Lábnap tier list"], rows: {"S": ["hack-squat", "romanian-deadlift"], "A": ["back-squat", "leg-press", "bulgarian-split-squat"], "B": ["lying-leg-curl", "walking-lunge"], "C": ["leg-extension", "goblet-squat"], "D": ["band-squat", "sissy-squat"]} },
        "mell": { covers: ["A fekvenyomás nem lett S tier. Hadd magyarázzam", "Mellgyakorlatok rangsora. Ez vitát fog okozni", "Rangsoroltam a mellgyakorlatokat"], title: ["Mell gyakorlatok, rangsorolva", "Mell tier list"], rows: {"S": ["incline-db-press", "machine-chest-press"], "A": ["bench-press", "chest-dips", "cable-crossover"], "B": ["db-fly", "pec-deck"], "C": ["decline-bench-press", "smith-bench-press"], "D": ["floor-press", "band-push-up"]} },
        "vall": { covers: ["A vállnyomás nem lett S. Íme, miért", "Rangsoroltam a vállgyakorlatokat. Valaki dühös lesz", "Ha széles vállat akarsz, ezt nézd meg"], title: ["Váll gyakorlatok, rangsorolva", "Váll tier list"], rows: {"S": ["cable-lateral-raise", "machine-lateral-raise"], "A": ["seated-db-press", "reverse-pec-deck", "face-pull"], "B": ["overhead-press", "db-lateral-raise"], "C": ["arnold-press", "front-raise"], "D": ["upright-row", "band-shoulder-press"]} },
        "farizom": { covers: ["Farizom gyakorlatok tier list. A rúgás nem lett S", "Rangsoroltam a fenékgyakorlatokat", "Ezért nem nő a fenekem? Íme a lista"], title: ["Farizom gyakorlatok, rangsorolva", "Farizom tier list"], rows: {"S": ["hip-thrust", "romanian-deadlift"], "A": ["bulgarian-split-squat", "cable-pull-through", "b-stance-hip-thrust"], "B": ["abductor-machine", "glute-bridge", "back-extension"], "C": ["cable-glute-kickback", "step-up"], "D": ["band-lateral-walk", "curtsy-lunge"]} }
      },
      app: ["Mind a 173 gyakorlat benne van az appban\nképpel és leírással", "Ezek a képek az appból vannak\nminden gyakorlatnál ott van, mit dolgoztat"],
      captions: ["Egyetértesz? 👇", "Mit tennél feljebb?", "Írd meg a te S tieredet 👇", "Kommentben megvitathatjuk"],
      pins: ["Mit raknál át másik sorba? 👇", "Melyik a te S tiered? 👇"],
      tags: ["#tierlist", "#edzés", "#konditerem"]
    },
    {
      id: "en-tier-pics", label: "EN tier list pictures", lang: "en", persona: "pov", recipe: "tier-img",
      note: "Dark cinematic cover with the hook, then the S-D tier list filled with the app's exercise pictures",
      topics: {
        "bicepsz": { covers: ["I ranked every biceps exercise. someone will be mad", "the biceps tier list you won't agree with", "if you train arms like this, I'm sorry"], title: ["Biceps exercises, ranked", "Biceps tier list"], rows: {"S": ["incline-db-curl", "preacher-curl"], "A": ["hammer-curl", "cable-curl", "spider-curl"], "B": ["barbell-curl", "db-curl"], "C": ["concentration-curl", "machine-curl"], "D": ["band-biceps-curl", "trx-biceps-curl"]} },
        "hat": { covers: ["I ranked every back exercise. D tier will hurt", "half the gym will argue with this list", "your back day is probably in the wrong order"], title: ["Back exercises, ranked", "Back tier list"], rows: {"S": ["machine-row", "lat-pulldown"], "A": ["pull-up", "seated-cable-row", "neutral-grip-pulldown"], "B": ["barbell-row", "db-row", "t-bar-row"], "C": ["pendlay-row", "inverted-row"], "D": ["rack-pull", "band-row"]} },
        "lab": { covers: ["leg day tier list. squats didn't make S", "I ranked every leg exercise. brace yourself", "leg day skippers won't like this one"], title: ["Leg exercises, ranked", "Leg day tier list"], rows: {"S": ["hack-squat", "romanian-deadlift"], "A": ["back-squat", "leg-press", "bulgarian-split-squat"], "B": ["lying-leg-curl", "walking-lunge"], "C": ["leg-extension", "goblet-squat"], "D": ["band-squat", "sissy-squat"]} },
        "mell": { covers: ["bench press didn't make S tier. let me explain", "chest exercises ranked. this will start a fight", "I ranked every chest exercise"], title: ["Chest exercises, ranked", "Chest tier list"], rows: {"S": ["incline-db-press", "machine-chest-press"], "A": ["bench-press", "chest-dips", "cable-crossover"], "B": ["db-fly", "pec-deck"], "C": ["decline-bench-press", "smith-bench-press"], "D": ["floor-press", "band-push-up"]} },
        "vall": { covers: ["overhead press didn't make S. here's why", "I ranked every shoulder exercise", "want wide shoulders? look at S tier"], title: ["Shoulder exercises, ranked", "Shoulder tier list"], rows: {"S": ["cable-lateral-raise", "machine-lateral-raise"], "A": ["seated-db-press", "reverse-pec-deck", "face-pull"], "B": ["overhead-press", "db-lateral-raise"], "C": ["arnold-press", "front-raise"], "D": ["upright-row", "band-shoulder-press"]} },
        "farizom": { covers: ["glute exercises tier list. kickbacks didn't make S", "I ranked every glute exercise", "why your glutes aren't growing, ranked"], title: ["Glute exercises, ranked", "Glute tier list"], rows: {"S": ["hip-thrust", "romanian-deadlift"], "A": ["bulgarian-split-squat", "cable-pull-through", "b-stance-hip-thrust"], "B": ["abductor-machine", "glute-bridge", "back-extension"], "C": ["cable-glute-kickback", "step-up"], "D": ["band-lateral-walk", "curtsy-lunge"]} }
      },
      app: ["all 173 exercises are in the app\nwith pictures and how-tos", "these pictures are from the app\nevery exercise shows what it works"],
      captions: ["agree or disagree? 👇", "what would you move up?", "comment your S tier", "fight me in the comments"],
      pins: ["what would you move? 👇", "what's your S tier? 👇"],
      tags: ["#tierlist", "#gymtips", "#gymtok"]
    },
    {
      id: "es-tier-fotos", label: "ES tier list con fotos", lang: "es", persona: "pov", recipe: "tier-img",
      note: "Spanish picture tier list. App screens are Hungarian until Spanish ones exist.",
      topics: {
        "bicepsz": { covers: ["Clasifiqué todos los ejercicios de bíceps. Alguien se va a enfadar", "El tier list de bíceps con el que no vas a estar de acuerdo"], title: ["Ejercicios de bíceps, clasificados"], rows: {"S": ["incline-db-curl", "preacher-curl"], "A": ["hammer-curl", "cable-curl", "spider-curl"], "B": ["barbell-curl", "db-curl"], "C": ["concentration-curl", "machine-curl"], "D": ["band-biceps-curl", "trx-biceps-curl"]} },
        "hat": { covers: ["Clasifiqué los ejercicios de espalda. El tier D va a doler", "Medio gym va a discutir esta lista"], title: ["Ejercicios de espalda, clasificados"], rows: {"S": ["machine-row", "lat-pulldown"], "A": ["pull-up", "seated-cable-row", "neutral-grip-pulldown"], "B": ["barbell-row", "db-row", "t-bar-row"], "C": ["pendlay-row", "inverted-row"], "D": ["rack-pull", "band-row"]} },
        "lab": { covers: ["Tier list de pierna. La sentadilla no llegó a S", "Clasifiqué todos los ejercicios de pierna"], title: ["Ejercicios de pierna, clasificados"], rows: {"S": ["hack-squat", "romanian-deadlift"], "A": ["back-squat", "leg-press", "bulgarian-split-squat"], "B": ["lying-leg-curl", "walking-lunge"], "C": ["leg-extension", "goblet-squat"], "D": ["band-squat", "sissy-squat"]} },
        "mell": { covers: ["El press de banca no llegó a S. Te explico", "Clasifiqué los ejercicios de pecho. Esto va a generar debate"], title: ["Ejercicios de pecho, clasificados"], rows: {"S": ["incline-db-press", "machine-chest-press"], "A": ["bench-press", "chest-dips", "cable-crossover"], "B": ["db-fly", "pec-deck"], "C": ["decline-bench-press", "smith-bench-press"], "D": ["floor-press", "band-push-up"]} },
        "vall": { covers: ["El press militar no llegó a S. Esto es por qué", "¿Quieres hombros anchos? Mira el tier S"], title: ["Ejercicios de hombro, clasificados"], rows: {"S": ["cable-lateral-raise", "machine-lateral-raise"], "A": ["seated-db-press", "reverse-pec-deck", "face-pull"], "B": ["overhead-press", "db-lateral-raise"], "C": ["arnold-press", "front-raise"], "D": ["upright-row", "band-shoulder-press"]} },
        "farizom": { covers: ["Tier list de glúteos. La patada no llegó a S", "Clasifiqué todos los ejercicios de glúteo"], title: ["Ejercicios de glúteo, clasificados"], rows: {"S": ["hip-thrust", "romanian-deadlift"], "A": ["bulgarian-split-squat", "cable-pull-through", "b-stance-hip-thrust"], "B": ["abductor-machine", "glute-bridge", "back-extension"], "C": ["cable-glute-kickback", "step-up"], "D": ["band-lateral-walk", "curtsy-lunge"]} }
      },
      app: ["Los 173 ejercicios están en la app\ncon imagen y explicación"],
      captions: ["¿Estás de acuerdo? 👇", "¿Qué subirías?", "Comenta tu tier S"],
      pins: ["¿Qué moverías de fila? 👇"],
      tags: ["#tierlist", "#gym", "#gymtok"]
    },

    // ---------------------------------------------------------------- Gym Wrapped 2026 (December only)
    {
      id: "hu-wrapped", label: "HU Gym Wrapped 2026", lang: "hu", persona: "none", recipe: "wrapped",
      note: "Year-recap cards on bold colours: workouts, favourite exercise with its app picture, tonnes, most skipped day, gym personality, and the app's own year story. Post in December",
      banks: {
        covers: ["Megnéztem az idei edzős évemet. Az 5. dia fáj", "Az én 2026-om a teremben, számokban", "Az app kiszámolta az évemet. Nem voltam felkészülve", "Lapozd végig az évemet. A végén ítélkezhetsz"],
        title: ["Gym Wrapped *2026*", "Az évem a *teremben*", "*2026*, edzésben"],
        lw: ["Idén ennyiszer voltam edzeni", "Ennyi edzést naplóztam idén", "2026-ban ennyiszer mentem le"],
        uw: ["edzés", "alkalom a teremben", "naplózott edzés"],
        jw: ["És mindegyiknél azt mondtam, ma könnyű lesz", "A barátaim szerint ennyi nem is volt", "Januárban ezt senki nem hitte volna"],
        favEx: ["bench-press", "hip-thrust", "lat-pulldown", "incline-db-press", "back-squat", "cable-lateral-raise", "preacher-curl", "romanian-deadlift", "hack-squat", "machine-row"],
        lf: ["Az év gyakorlata", "Ezt csináltam a legtöbbet", "Az idei kedvencem"],
        uf: ["ismétlés egész évben", "ismétlés 2026-ban"],
        lt: ["Ennyit emeltem idén összesen", "Az évem összsúlya", "Összes megmozgatott súly"],
        ut: ["tonna", "tonna vas"],
        ls: ["A legtöbbször kihagyott nap", "Ezt hagytam ki a legtöbbször", "A legkevésbé szeretett napom"],
        skip: ["Lábnap", "Hétfő", "Kardió", "Péntek este"],
        js: ["Nem vagyok rá büszke", "A térdem szerint jogos volt", "Jövőre biztos más lesz. Biztos"],
        lp: ["Az edzős személyiségem", "Ilyen edző voltam idén", "Az év kategóriám"],
        persona: ["A még egy sorozat típus", "A gépfoglaló", "Az örök hétfőn kezdő", "A csendes, de erős", "A pihenőidő-túllépő"],
        jp: ["Ezt az appom állapította meg, nem én", "Vitatkozz vele, ha mersz", "Te melyik vagy? 👇"]
      },
      carLine: "ez kb. {c} autó",
      skipLine: "{k}× maradt el idén",
      app: ["Ezt az egészet az app rakta össze\nmagától, a naplómból", "Az appom év végén megcsinálta\na saját évemet, csak lapozni kell"],
      captions: ["Te hányszor voltál idén? 👇", "Melyik dia volt a legfájóbb?", "Írd meg az idei számodat 👇"],
      pins: ["Te hány edzésnél tartasz idén? 👇", "Melyik a te leghanyagoltabb napod? 👇"],
      tags: ["#gymwrapped", "#edzés", "#2026"]
    },
    {
      id: "en-wrapped", label: "EN Gym Wrapped 2026", lang: "en", persona: "none", recipe: "wrapped",
      note: "Year-recap cards on bold colours: workouts, favourite exercise with its app picture, tonnes, most skipped day, gym personality, and the app's own year story. Post in December",
      banks: {
        covers: ["my gym wrapped 2026. slide 5 hurts", "my year in the gym, in numbers", "my app wrapped my gym year and I wasn't ready", "swipe through my gym year. judge me at the end"],
        title: ["Gym Wrapped *2026*", "My year in the *gym*", "*2026*, lifted"],
        lw: ["this year I went to the gym", "workouts I logged in 2026", "times I actually showed up"],
        uw: ["workouts", "times", "logged sessions"],
        jw: ["and every time I said today will be easy", "my friends think this is a lie", "January me would never believe it"],
        favEx: ["bench-press", "hip-thrust", "lat-pulldown", "incline-db-press", "back-squat", "cable-lateral-raise", "preacher-curl", "romanian-deadlift", "hack-squat", "machine-row"],
        lf: ["exercise of the year", "the one I did the most", "my top exercise"],
        uf: ["reps all year", "reps in 2026"],
        lt: ["total weight I lifted this year", "my year, in weight", "total volume 2026"],
        ut: ["tonnes", "tonnes of iron"],
        ls: ["most skipped day", "the day I ghosted the most", "my least favourite day"],
        skip: ["Leg day", "Monday", "Cardio", "Friday night"],
        js: ["not proud of this one", "my knees say it was fair", "next year will be different. surely"],
        lp: ["my gym personality", "the lifter I was this year", "my 2026 gym type"],
        persona: ["The one more set guy", "The machine hogger", "The Monday starter", "Quiet but strong", "The rest timer ignorer"],
        jp: ["my app decided this, not me", "argue with it, I dare you", "which one are you? 👇"]
      },
      carLine: "that's about {c} cars",
      skipLine: "skipped {k} times this year",
      app: ["the app made all of this\nby itself, from my log", "my gym app wrapped my year\nI just had to swipe"],
      captions: ["how many workouts did you get this year? 👇", "which slide hurt the most?", "drop your number 👇"],
      pins: ["what's your workout count this year? 👇", "what's your most skipped day? 👇"],
      tags: ["#gymwrapped", "#gymtok", "#2026"]
    },
    {
      id: "es-wrapped", label: "ES Gym Wrapped 2026", lang: "es", persona: "none", recipe: "wrapped",
      note: "Year-recap cards on bold colours: workouts, favourite exercise with its app picture, tonnes, most skipped day, gym personality, and the app's own year story. Post in December",
      banks: {
        covers: ["mi gym wrapped 2026. la 5 duele", "mi año en el gym, en números", "la app resumió mi año en el gym y no estaba listo", "desliza mi año en el gym. al final me juzgas"],
        title: ["Gym Wrapped *2026*", "Mi año en el *gym*", "*2026*, entrenando"],
        lw: ["este año fui al gym", "entrenos que registré en 2026", "veces que de verdad fui"],
        uw: ["entrenos", "veces", "sesiones registradas"],
        jw: ["y cada vez dije hoy será fácil", "mis amigos dicen que es mentira", "el yo de enero no se lo creería"],
        favEx: ["bench-press", "hip-thrust", "lat-pulldown", "incline-db-press", "back-squat", "cable-lateral-raise", "preacher-curl", "romanian-deadlift", "hack-squat", "machine-row"],
        lf: ["ejercicio del año", "el que más hice", "mi ejercicio favorito"],
        uf: ["repeticiones en todo el año", "repeticiones en 2026"],
        lt: ["peso total que levanté este año", "mi año, en kilos", "volumen total 2026"],
        ut: ["toneladas", "toneladas de hierro"],
        ls: ["el día que más me salté", "el día que más ignoré", "mi día menos favorito"],
        skip: ["Pierna", "Lunes", "Cardio", "Viernes noche"],
        js: ["no estoy orgulloso", "mis rodillas dicen que fue justo", "el año que viene será distinto. seguro"],
        lp: ["mi personalidad en el gym", "el tipo de atleta que fui", "mi categoría 2026"],
        persona: ["El de una serie más", "El que acapara máquinas", "El que empieza el lunes", "Callado pero fuerte", "El que ignora el descanso"],
        jp: ["lo decidió mi app, no yo", "discute con ella si te atreves", "¿cuál eres tú? 👇"]
      },
      carLine: "unos {c} coches",
      skipLine: "me lo salté {k} veces",
      app: ["todo esto lo hizo la app\nsola, con mi registro", "mi app resumió mi año\nsolo tuve que deslizar"],
      captions: ["¿cuántos entrenos hiciste este año? 👇", "¿qué slide dolió más?", "deja tu número 👇"],
      pins: ["¿cuántos entrenos llevas este año? 👇", "¿qué día te saltas más? 👇"],
      tags: ["#gymwrapped", "#gym", "#2026"]
    },

    // ---------------------------------------------------------------- EN memes
    {
      id: "en-memes", label: "EN memes", lang: "en", persona: "meme",
      note: "Single-image memes; each caption belongs to one image",
      memes: [
        { img: "m_gorilla", text: "my gym bro spotting me:\n\"it's all you bro\"" },
        { img: "m_gorilla", text: "when you ask for a spot\nand the whole gym shows up" },
        { img: "m_gorilla", text: "dad teaching me\nthe bench press at 7" },
        { img: "m_gorilla", text: "\"just one more rep\"\nhe said, for the 4th time" },
        { img: "m_capy", text: "me after telling my bro\nI went to failure" },
        { img: "m_capy", text: "me between sets\nfor the next 25 minutes" },
        { img: "m_capy", text: "\"I'm resting, not quitting\"" },
        { img: "m_capy", text: "chest day? I'm already lying down\nthat counts" },
        { img: "m_bench", text: "sitting down 2 days after leg day" },
        { img: "m_bench", text: "trying to sit down like a normal person\nafter leg day" },
        { img: "m_bench", text: "the grandmas when I make\nthe leg day noise" },
        { img: "m_bench", text: "me pretending I'm fine\nafter squats" },
        { img: "m_hamster", text: "me 4 minutes into\nmy cardio era" },
        { img: "m_hamster", text: "my body after one walk\non the treadmill" },
        { img: "m_hamster", text: "\"I'll do 30 minutes of cardio\"\nminute 3:" },
        { img: "m_hamster", text: "me after warming up\nfor the warm-up" },
        { img: "en_car", text: "sitting in the gym parking lot\nfor 20 minutes before going in" },
        { img: "en_car", text: "me in the car after the gym\nrealizing I forgot what I lifted last week" },
        { img: "pov", text: "6am gym\njust me and my choices" },
        { img: "back", text: "back day pump\nthat nobody asked to see" },
        { img: "m_dog", text: "my spotter when I say\n\"I got it\" on the 8th rep" },
        { img: "m_dog", text: "the only gym bro\nwho never skips leg day with me" },
        { img: "m_dog", text: "\"all you bro\"\n*does not touch the bar*" },
        { img: "m_cat", text: "me watching someone curl\nin the squat rack" },
        { img: "m_cat", text: "when someone asks\n\"how many sets you got left?\"" },
        { img: "m_cat", text: "my face when the program says\n\"add 2.5 kg\"" },
        { img: "m_sloth", text: "me on my 4th rest day\nin a row" },
        { img: "m_sloth", text: "my pull-up progress\nafter 6 months" },
        { img: "m_sloth", text: "\"just hang there, it's good for your back\"" },
        { img: "m_pug", text: "me after the warm-up set" },
        { img: "m_pug", text: "my motivation\nthe day after leg day" },
        { img: "m_pug", text: "the 5 minute ab workout\nminute 2:" },
        { img: "m_raccoon", text: "me at the gym at 11pm\nbecause I skipped the morning" },
        { img: "m_raccoon", text: "people who don't put\nthe dumbbells back" },
        { img: "m_raccoon", text: "when the gym is finally empty" },
        { img: "m_tortoise", text: "my bench press progress\nbut I'm still showing up" },
        { img: "m_tortoise", text: "me on the treadmill\nnext to the guy doing sprints" },
        { img: "m_tortoise", text: "slow progress is still progress" }
      ],
      captions: [
        "tag your gym bro",
        "be honest, this is you",
        "every single leg day",
        "send this to the one who always says one more rep",
        "gym humor hits different at 6am",
        "who else",
        "we've all been here",
        "your gym partner needs to see this"
      ],
      tags: ["#gymhumor", "#gymmemes", "#gymtok"]
    },

    // ---------------------------------------------------------------- EN slideshow ideas (Part N)
    // modelled on the "Gym Progress Slideshow ideas (Part N)" series (50K–1.9M per post): black cover,
    // then template slide + "Picture N" placeholder for the viewer's own photo. Builds the audience; app only in some captions.
    {
      id: "en-ideas", label: "EN ideas (Part N)", lang: "en", persona: "meme",
      note: "Numbered series: black cover, template slide + \"Picture N\" placeholder pairs. Part number counts up from your logged posts.",
      banks: {
        covers: [
          "Gym progress slideshow ideas\n(Part {part})",
          "Slideshow ideas for your gym progress pics\n(Part {part})",
          "Gym transformation slideshow ideas\n(Part {part})",
          "Progress pic slideshow ideas\n(Part {part})"
        ],
        pic: ["Picture {pic}", "Picture {pic}\n(your pic here)", "your pic {pic}"]
      },
      memes: [
        { img: "hu_flex", text: "how I think I look after one good pump" },
        { img: "hu_flex", text: "me after 2 weeks thinking I'm already shredded" },
        { img: "back", text: "how I think my back looks after pull day" },
        { img: "back", text: "my back after I finally started rowing heavy" },
        { img: "m_capy", text: "me after skipping 3 days, sure I lost all my gains" },
        { img: "m_capy", text: "my motivation on rest day" },
        { img: "m_bench", text: "trying to take a progress pic the day after leg day" },
        { img: "pov", text: "the empty 6am gym, the only one who saw the progress" },
        { img: "hu_bathroom", text: "me checking the mirror every 5 minutes after a pump" },
        { img: "m_gorilla", text: "my gym bro when I send him my progress pic" },
        { img: "girl_selfie", text: "the angle I swear by for progress pics" },
        { img: "en_car", text: "me in the car after the gym picking which pic to post" },
        { img: "m_hamster", text: "me after the cardio that was supposed to fix everything" },
        { img: "hu_locker", text: "day 1 me, scared of the free weights" }
      ],
      captions: [
        "slideshow ideas part {part} 📸 use them for your progress pics",
        "part {part} 📸 save it for your next progress post",
        "progress slideshow ideas (part {part}). reply with your pic",
        "part {part}. which one are you using?",
        "part {part} 📸 I track the lifts in RIR, the pics are on you"
      ],
      pins: ["reply with your progress pic 👇", "which slide are you using? 👇", "comment a slide idea for the next part 👇"],
      tags: ["#gymprogress", "#slideshowideas", "#gymtok"]
    },

    // ---------------------------------------------------------------- EN iceberg
    {
      id: "en-iceberg", label: "EN iceberg", lang: "en", persona: "pov",
      note: "Drawn iceberg with 5 depth levels, then the app screen for the deepest level",
      banks: {
        title: ["The gym iceberg", "The muscle building iceberg", "How deep does your gym knowledge go?", "The progress iceberg"],
        l0: ["lift weights  ·  eat protein", "go to the gym  ·  drink water", "train consistently  ·  sleep", "do cardio  ·  eat more"],
        l1: ["progressive overload  ·  creatine", "train legs  ·  full range of motion", "8 hours of sleep  ·  compound lifts", "a real program  ·  enough protein"],
        l2: ["slow negatives  ·  deload weeks", "rest 2–3 min on heavy sets  ·  train the stretch", "one program for 8 weeks  ·  less junk volume", "rear delts  ·  calves"],
        l3: ["effective reps  ·  lengthened partials", "fatigue management  ·  exercise order", "weekly sets per muscle  ·  technique before load", "stretch-focused exercises  ·  rest days that count"],
        l4: ["tracking reps in reserve  ·  beating your logbook", "logging every set  ·  knowing when to add weight", "1–2 reps left on every work set  ·  writing it all down"],
        app: [
          "the bottom of the iceberg:\nwrite down how many reps you had left after every set",
          "level 5 is boring.\nevery set, every weight, every \"reps left\", logged",
          "this is what the bottom looks like.\nI log every set and how close I got to failure"
        ]
      },
      captions: [
        "how deep are you?",
        "comment your level 👇",
        "most people never make it past level 2",
        "level 5 is where the progress is. I log mine in RIR",
        "be honest, what level are you on?",
        "the app at the bottom is RIR"
      ],
      pins: ["what level are you on? 👇", "what would you add to level 5? 👇"],
      tags: ["#gymiceberg", "#gymtips", "#hypertrophy"]
    },

    // ---------------------------------------------------------------- EN tier list
    {
      id: "en-tier", label: "EN tier list", lang: "en", persona: "pov",
      note: "S–D tier list, one text per row. The \"tracking\" topic ends on the app screen.",
      topics: {
        tracking: {
          title: ["Ways to track your workouts, ranked", "Workout tracking tier list", "How you track your workouts, ranked"],
          S: ["logging every set + reps left", "an app that tells you when to add weight"],
          A: ["notes app", "spreadsheet"],
          B: ["paper notebook", "notes app"],
          C: ["photos of the weight stack", "texting yourself"],
          D: ["\"I'll remember it\"", "vibes"],
          app: ["S tier looks like this.\nevery set, weight and reps left", "this is my S tier.\nI log every set right here"]
        },
        arms: {
          title: ["Biceps exercises tier list", "Arm exercises, ranked"],
          S: ["incline curl  ·  preacher curl"], A: ["hammer curl  ·  cable curl"], B: ["barbell curl  ·  EZ bar curl"],
          C: ["concentration curl"], D: ["curling in the squat rack"]
        },
        back: {
          title: ["Back exercises tier list", "Back exercises, ranked"],
          S: ["chest-supported row  ·  lat pulldown"], A: ["pull-ups  ·  cable row"], B: ["barbell row  ·  single-arm row"],
          C: ["deadlifts for back size"], D: ["half reps on the lat pulldown"]
        },
        legs: {
          title: ["Leg exercises tier list", "Leg exercises, ranked"],
          S: ["hack squat  ·  Romanian deadlift"], A: ["back squat  ·  leg press"], B: ["Bulgarian split squat  ·  leg curl"],
          C: ["leg extensions only"], D: ["skipping leg day"]
        }
      },
      captions: [
        "agree or disagree? 👇",
        "what would you move up?",
        "comment your S tier",
        "fight me in the comments",
        "rank yours below"
      ],
      pins: ["what would you move? 👇", "what's your S tier? 👇"],
      tags: ["#tierlist", "#gymtips", "#gymtok"]
    },

    // ---------------------------------------------------------------- EN POV
    {
      id: "en-pov", label: "EN POV", lang: "en", persona: "hand",
      note: "Gym photo with a POV line, then the phone in hand with one app line",
      banks: {
        pov: [
          "POV: you finally know when to add weight",
          "POV: your gym bro asks how you got stronger so fast",
          "POV: you stopped guessing your weights",
          "POV: you check last week's numbers before every set",
          "POV: you found the gym app nobody talks about",
          "POV: you beat last week's numbers again",
          "POV: you haven't missed a session in 3 months"
        ],
        explain: PHONE_EXPLAIN
      },
      captions: [
        "the app is RIR",
        "it's called RIR. I log every set in it now",
        "the app is RIR. took me way too long to find it",
        "RIR, reps in reserve. that's the whole trick"
      ],
      tags: ["#pov", "#gymtips", "#progressiveoverload"]
    },

    // ---------------------------------------------------------------- ES tips (poster cover)
    {
      id: "es-tips", label: "ES consejos", lang: "es", persona: "hu-guy",
      note: "Bold poster cover on a darkened photo (*stars* = yellow words), numbered tips, one tip on the app. App slides show the HU screens until Spanish ones exist.",
      banks: {
        covers: [
          "{n} consejos de gym que me habrían ahorrado *un año*",
          "¿Vas al gym cada semana y *no ves cambios*?",
          "{n} cosas que *nadie* te dice cuando empiezas en el gym",
          "Lo que haría si empezara el gym *desde cero*",
          "{n} errores que me costaron *meses* de progreso",
          "{n} cosas que de verdad te hacen *ganar músculo*"
        ],
        tips: [
          "Sobrecarga progresiva\ncada semana un poco más de peso o una repetición más",
          "Apunta tus series\nsi no sabes qué hiciste, no sabes qué superar",
          "Duerme 7–9 horas\nel músculo crece cuando descansas, no en el gym",
          "Come suficiente proteína\nen cada comida principal",
          "Quédate con una rutina\nal menos 8 semanas antes de cambiarla",
          "Acércate al fallo\ndeja 1–3 repeticiones en reserva, no 6",
          "Descansa entre series\n2–3 minutos en los ejercicios pesados está bien",
          "Baja el peso despacio\nla fase excéntrica también cuenta",
          "Menos ejercicios, más intensidad\nno se trata de hacer más",
          "No te compares con nadie\nsolo tienes que ganarle a tu yo de la semana pasada"
        ],
        appTips: [
          "Apunta cada serie\nyo lo registro todo aquí y sé qué tengo que superar",
          "Deja de adivinar el peso\naquí veo lo que levanté la semana pasada",
          "Anota cuántas repeticiones te quedaban\nyo lo hago después de cada serie",
          "Planifica tu semana\nabro la app, entreno y apunto"
        ]
      },
      captions: [
        "Guárdalo para tu próximo entreno 💪",
        "¿Cuál ya haces? Te leo en comentarios",
        "Envíaselo a tu compañero de gym",
        "Ojalá alguien me lo hubiera dicho el primer día",
        "Empieza mañana con el primero",
        "La app donde apunto mis series se llama RIR"
      ],
      tags: ["#consejosgym", "#ganarmusculo", "#gimnasio"]
    },

    // ---------------------------------------------------------------- ES errores
    {
      id: "es-errores", label: "ES errores", lang: "es", persona: "hu-guy",
      note: "Cover + numbered don'ts, the last one on an app screen (Spanish version of HU soha)",
      banks: {
        covers: [
          "{n} cosas que NUNCA debes hacer si quieres ganar músculo:",
          "{n} errores de principiante que yo también cometí",
          "No cometas estos {n} errores si empiezas en el gym",
          "{n} cosas que NUNCA haría si empezara de nuevo en el gym",
          "{n} hábitos que te están frenando en el gym"
        ],
        tips: [
          "No cambies de rutina cada semana\ndale al menos 8 semanas",
          "No entrenes solo por el bombeo\nentrena para subir peso o repeticiones",
          "No pares cuando empiece a arder\ndeja solo 1–3 repeticiones en reserva",
          "No balancees el peso\nsi no lo controlas, pesa demasiado",
          "No te saltes el día de pierna\ntus piernas también quieren crecer",
          "No copies la rutina de un culturista\nsu base y su recuperación son otras",
          "No pases media hora con el móvil entre series\nponte un descanso y respétalo",
          "No entrenes solo los músculos del espejo\ntu espalda cuenta igual",
          "No recortes horas de sueño\ncansado, cada serie pesa más"
        ],
        appTips: [
          "No entrenes de memoria\napunta cada serie o no sabrás qué superar",
          "No adivines el peso\nyo apunto cada serie y veo lo que levanté la semana pasada",
          "No te fíes solo de las sensaciones\nyo llevo todos mis números aquí",
          "No adivines cuántas repeticiones te quedaban\nlo apunto después de cada serie",
          "No calcules el descanso a ojo\nel temporizador empieza aquí después de cada serie"
        ]
      },
      captions: [
        "Yo cometí todos. ¿Y tú?",
        "Guárdalo antes de volver a cometerlos",
        "Envíaselo a quien cambia de rutina cada semana",
        "¿Cuál fue tu error?",
        "Ojalá me lo hubieran dicho al empezar"
      ],
      tags: ["#consejosgym", "#principiantes", "#gimnasio"]
    },

    // ---------------------------------------------------------------- ES glow-up
    {
      id: "es-glowup", label: "ES glow-up", lang: "es", persona: "pov",
      note: "POV gym photo line, then the training calendar (yellow text). Lines pair by position.",
      banks: {
        a: ["Pasé de cero...", "yo en enero...", "empezó con un solo entreno...", "todos decían que era una fase...", "pensaba que no tenía tiempo...", "dejé de esperar la motivación...", "una mala semana lo arruinaba todo...", "el antes que nadie vio..."],
        b: ["a ser mi propio héroe", "yo en diciembre", "y se convirtió en quien soy", "lleva mucho tiempo siendo una fase", "resulta que tenía 45 minutos", "y simplemente fui", "ahora solo es una mala semana", "el después que nadie esperaba"]
      },
      captions: [
        "Nunca fue la motivación. Empecé a apuntarlo todo. La app es RIR",
        "Cada cuadrado es un entreno que apunté en RIR",
        "Así se ve la constancia. Apuntado en RIR",
        "La app es RIR, por si alguien pregunta",
        "Un cuadrado cada vez. (app RIR)"
      ],
      tags: ["#constancia", "#gymmotivacion", "#cambiofisico"]
    }
  ];

  const EXERCISES = {"incline-db-curl": {"hu": "Ferde padon curl", "en": "Incline curl", "es": "Curl inclinado"}, "preacher-curl": {"hu": "Scott padon curl", "en": "Preacher curl", "es": "Curl predicador"}, "hammer-curl": {"hu": "Kalapács curl", "en": "Hammer curl", "es": "Curl martillo"}, "cable-curl": {"hu": "Kábel curl", "en": "Cable curl", "es": "Curl en polea"}, "spider-curl": {"hu": "Spider curl", "en": "Spider curl", "es": "Spider curl"}, "barbell-curl": {"hu": "Bicepsz curl rúddal", "en": "Barbell curl", "es": "Curl con barra"}, "db-curl": {"hu": "Kézisúlyzós bicepsz curl", "en": "Dumbbell curl", "es": "Curl con mancuernas"}, "concentration-curl": {"hu": "Koncentrált curl", "en": "Concentration curl", "es": "Curl concentrado"}, "machine-curl": {"hu": "Gépi bicepsz curl", "en": "Machine curl", "es": "Curl en máquina"}, "band-biceps-curl": {"hu": "Szalagos bicepsz hajlítás", "en": "Band curl", "es": "Curl con banda"}, "trx-biceps-curl": {"hu": "TRX bicepsz hajlítás", "en": "TRX curl", "es": "Curl en TRX"}, "t-bar-row": {"hu": "T-rúd evezés", "en": "T-bar row", "es": "Remo en T"}, "lat-pulldown": {"hu": "Lehúzás széles fogással", "en": "Lat pulldown", "es": "Jalón al pecho"}, "pull-up": {"hu": "Húzódzkodás", "en": "Pull-up", "es": "Dominadas"}, "seated-cable-row": {"hu": "Ülő kábeles evezés", "en": "Seated cable row", "es": "Remo sentado en polea"}, "neutral-grip-pulldown": {"hu": "Semleges fogású lehúzás", "en": "Neutral-grip pulldown", "es": "Jalón agarre neutro"}, "barbell-row": {"hu": "Döntött törzsű evezés rúddal", "en": "Barbell row", "es": "Remo con barra"}, "db-row": {"hu": "Egykezes kézisúlyzós evezés", "en": "One-arm DB row", "es": "Remo a una mano"}, "pendlay-row": {"hu": "Pendlay row", "en": "Pendlay row", "es": "Remo Pendlay"}, "inverted-row": {"hu": "Testsúlyos evezés", "en": "Inverted row", "es": "Remo invertido"}, "rack-pull": {"hu": "Rack pull", "en": "Rack pull", "es": "Rack pull"}, "band-row": {"hu": "Szalagos evezés", "en": "Band row", "es": "Remo con banda"}, "hack-squat": {"hu": "Hack squat", "en": "Hack squat", "es": "Sentadilla hack"}, "romanian-deadlift": {"hu": "Román felhúzás", "en": "Romanian deadlift", "es": "Peso muerto rumano"}, "back-squat": {"hu": "Guggolás rúddal", "en": "Back squat", "es": "Sentadilla con barra"}, "leg-press": {"hu": "Lábtolás", "en": "Leg press", "es": "Prensa"}, "bulgarian-split-squat": {"hu": "Bolgár kitörés", "en": "Bulgarian split squat", "es": "Sentadilla búlgara"}, "lying-leg-curl": {"hu": "Fekvő lábhajlítás gépen", "en": "Lying leg curl", "es": "Curl femoral tumbado"}, "walking-lunge": {"hu": "Sétáló kitörés", "en": "Walking lunge", "es": "Zancadas caminando"}, "leg-extension": {"hu": "Lábnyújtás gépen", "en": "Leg extension", "es": "Extensión de cuádriceps"}, "goblet-squat": {"hu": "Goblet guggolás", "en": "Goblet squat", "es": "Sentadilla goblet"}, "band-squat": {"hu": "Szalagos guggolás", "en": "Band squat", "es": "Sentadilla con banda"}, "sissy-squat": {"hu": "Sissy squat", "en": "Sissy squat", "es": "Sissy squat"}, "incline-db-press": {"hu": "Ferde kézisúlyzós nyomás", "en": "Incline DB press", "es": "Press inclinado mancuernas"}, "machine-chest-press": {"hu": "Gépi mellnyomás", "en": "Machine chest press", "es": "Press de pecho en máquina"}, "bench-press": {"hu": "Fekvenyomás rúddal", "en": "Bench press", "es": "Press de banca"}, "chest-dips": {"hu": "Tolódzkodás mellre", "en": "Chest dips", "es": "Fondos para pecho"}, "cable-crossover": {"hu": "Kábel keresztezés", "en": "Cable crossover", "es": "Cruce de poleas"}, "db-fly": {"hu": "Tárogatás kézisúlyzóval", "en": "Dumbbell fly", "es": "Aperturas con mancuernas"}, "pec-deck": {"hu": "Tárogató gép", "en": "Pec deck", "es": "Pec deck"}, "decline-bench-press": {"hu": "Negatív fekvenyomás", "en": "Decline bench", "es": "Press declinado"}, "smith-bench-press": {"hu": "Smith gépes fekvenyomás", "en": "Smith bench press", "es": "Press banca en Smith"}, "floor-press": {"hu": "Floor press", "en": "Floor press", "es": "Press en suelo"}, "band-push-up": {"hu": "Szalagos fekvőtámasz", "en": "Band push-up", "es": "Flexiones con banda"}, "cable-lateral-raise": {"hu": "Kábeles oldalemelés", "en": "Cable lateral raise", "es": "Elevación lateral en polea"}, "machine-lateral-raise": {"hu": "Gépi oldalemelés", "en": "Machine lateral raise", "es": "Elevación lateral en máquina"}, "seated-db-press": {"hu": "Ülő kézisúlyzós vállnyomás", "en": "Seated DB press", "es": "Press militar sentado"}, "reverse-pec-deck": {"hu": "Hátsó vállgép", "en": "Reverse pec deck", "es": "Pec deck inverso"}, "face-pull": {"hu": "Face pull", "en": "Face pull", "es": "Face pull"}, "overhead-press": {"hu": "Katonai nyomás állva", "en": "Overhead press", "es": "Press militar de pie"}, "db-lateral-raise": {"hu": "Oldalemelés kézisúlyzóval", "en": "DB lateral raise", "es": "Elevaciones laterales"}, "arnold-press": {"hu": "Arnold press", "en": "Arnold press", "es": "Press Arnold"}, "front-raise": {"hu": "Elülső emelés", "en": "Front raise", "es": "Elevación frontal"}, "upright-row": {"hu": "Felhúzás állig", "en": "Upright row", "es": "Remo al mentón"}, "band-shoulder-press": {"hu": "Szalagos vállnyomás", "en": "Band shoulder press", "es": "Press de hombro con banda"}, "hip-thrust": {"hu": "Hip thrust", "en": "Hip thrust", "es": "Hip thrust"}, "cable-pull-through": {"hu": "Kábeles pull-through", "en": "Cable pull-through", "es": "Pull-through en polea"}, "b-stance-hip-thrust": {"hu": "B-stance hip thrust", "en": "B-stance hip thrust", "es": "Hip thrust B-stance"}, "abductor-machine": {"hu": "Abduktor gép", "en": "Abductor machine", "es": "Máquina de abductores"}, "glute-bridge": {"hu": "Glute bridge", "en": "Glute bridge", "es": "Puente de glúteo"}, "back-extension": {"hu": "Hiperextenzió", "en": "Back extension", "es": "Extensión lumbar"}, "cable-glute-kickback": {"hu": "Kábeles farizom-rúgás", "en": "Cable kickback", "es": "Patada de glúteo en polea"}, "step-up": {"hu": "Step-up", "en": "Step-up", "es": "Step-up"}, "band-lateral-walk": {"hu": "Szalagos oldalazás", "en": "Band side walk", "es": "Paso lateral con banda"}, "curtsy-lunge": {"hu": "Curtsy kitörés", "en": "Curtsy lunge", "es": "Zancada cruzada"}, "machine-row": {"hu": "Gépi evezés", "en": "Machine row", "es": "Remo en máquina"}};
  return { IMAGES, SCREENS, WORDMARK, HASHTAGS, PINS, REPLIES, FORMATS, EXERCISES };
})();
