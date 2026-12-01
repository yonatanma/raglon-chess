/* Thinking Lab — content pack. Content is data only; no code lives here.
   Token format: shape-color-fill-size-rotation  (defaults: fill f, size m, rotation 0)
   shapes: ci sq tr st di ar | colors: r b y g p | fill: f (full) o (outline) | size: s m l
   In every task, opts[0] / rows[0] is the correct answer; the app shuffles at display time.
   Review status is tracked per pack. Nothing here is an official test item. */
(function () {
  var R = function (he, en) { return { he: he, en: en }; };

  window.CONTENT = {
    version: "0.1.0",
    review: { status: "draft", note: R("תוכן מקורי. טרם עבר בדיקה פדגוגית חיצונית.", "Original content. Not yet reviewed by an outside educator.") },

    /* Interface phrases that are spoken aloud (kept here so narration can be pre-recorded). */
    voice: {
      ok: R("נכון!", "Correct!"),
      okHint: R("נכון! הרמז עזר.", "Correct! The hint helped."),
      notYet: R("עוד לא. הנה רמז, ונסו שוב.", "Not yet. Here is a hint. Try again."),
      together: R("בואו נראה יחד.", "Let's look together."),
      mapSay: R("בחרו תחנה. צופים, משחקים, מתרגלים, ואחר כך אתגר חדש.", "Pick a station. Watch, play, practice, and then a new challenge."),
      doneGame: R("סיימתם את המשחק!", "You finished the game!"),
      donePractice: R("סיימתם את התרגול!", "You finished the practice!"),
      doneTransfer: R("סיימתם את האתגר!", "You finished the challenge!")
    },

    domains: [
      { id: "patterns", title: R("דפוסים וחשיבה חזותית", "Patterns and visual thinking"), units: ["repeat", "change"] },
      { id: "quant", title: R("חשיבה כמותית", "Quantitative thinking"), soon: true, units: [] },
      { id: "logic", title: R("היסק לוגי", "Logical reasoning"), soon: true, units: [] }
    ],

    units: {
      /* ───────────── Unit 1: repeating patterns ───────────── */
      repeat: {
        kind: "seq",
        icon: ["ci-r", "sq-b", "ci-r"],
        title: R("מה חוזר?", "What repeats?"),
        strategy: R("מוצאים את החלק שחוזר, וממשיכים אותו.", "Find the part that repeats, then keep it going."),
        prompt: R("איזה חרוז חסר בשרשרת?", "Which bead is missing from the chain?"),
        what: R("יש כאן שרשרת של חרוזים. במקום אחד יש סימן שאלה. בחרו מלמטה את החרוז שמתאים למקום הזה.",
                "This is a chain of beads. One place has a question mark. Pick the bead below that belongs in that place."),
        talk: R("ספרו בקול: איך ידעתם?", "Say it out loud: how did you know?"),
        demo: {
          seq: ["ci-r", "sq-b", "ci-r", "sq-b", "ci-r", "?"], answer: "sq-b", p: 2,
          steps: [
            { t: R("הנה שרשרת חרוזים. חרוז אחד חסר.", "Here is a chain of beads. One bead is missing."), hl: [5] },
            { t: R("נגיד את החרוזים בקול: עיגול אדום, ריבוע כחול, עיגול אדום, ריבוע כחול.", "Let's say the beads out loud: red circle, blue square, red circle, blue square."), hl: [0, 1, 2, 3] },
            { t: R("מצאנו חלק שחוזר! עיגול אדום ואחריו ריבוע כחול.", "We found a part that repeats! A red circle, then a blue square."), groups: true },
            { t: R("אחרי עיגול אדום תמיד בא ריבוע כחול. אז החרוז החסר הוא ריבוע כחול.", "After a red circle there is always a blue square. So the missing bead is a blue square."), groups: true, reveal: true },
            { t: R("זאת הדרך: מוצאים את החלק שחוזר, וממשיכים אותו.", "That is the way: find the part that repeats, then keep it going."), groups: true, reveal: true }
          ]
        },
        game: {
          title: R("בונים שרשרת", "Build a chain"),
          intro: R("המשיכו את השרשרת. געו בחרוז המתאים.", "Keep the chain going. Tap the bead that fits."),
          wrong: R("החרוז הזה לא ממשיך את הדפוס. הסתכלו מה חוזר ונסו אחר.", "That bead does not continue the pattern. Look at what repeats and try another."),
          done: R("השרשרת שלמה!", "The chain is complete!"),
          freeIntro: R("עכשיו תורכם להמציא. בחרו שניים או שלושה חרוזים, והם יהיו החלק שחוזר.", "Now you invent one. Pick two or three beads. They will be the part that repeats."),
          freeGo: R("להמשיך את השרשרת שלי", "Continue my chain"),
          freeDone: R("המצאתם דפוס משלכם! החלק שבחרתם חוזר שוב ושוב.", "You invented your own pattern! The part you picked repeats again and again."),
          rounds: [
            { start: ["ci-r", "sq-b", "ci-r", "sq-b"], p: 2, slots: 4, palette: ["sq-b", "tr-y", "ci-r"] },
            { start: ["tr-g", "tr-g", "ci-y", "tr-g", "tr-g", "ci-y"], p: 3, slots: 4, palette: ["ci-y", "tr-g", "ci-g"] },
            { start: ["ci-b", "sq-r", "tr-y", "ci-b", "sq-r", "tr-y"], p: 3, slots: 5, palette: ["tr-y", "ci-b", "sq-r", "sq-b"] }
          ],
          freePalette: ["ci-r", "sq-b", "tr-y", "st-p", "di-g"]
        },
        items: [
          { id: "A1", level: 1, p: 2, seq: ["ci-r", "sq-b", "ci-r", "sq-b", "ci-r", "?"], opts: ["sq-b", "ci-r", "tr-y", "sq-r"],
            rule: R("עיגול אדום, ריבוע כחול, ושוב. אחרי עיגול אדום בא ריבוע כחול.", "Red circle, blue square, and again. After a red circle comes a blue square."),
            hint: R("אמרו את החרוזים בקול. מה בא תמיד אחרי העיגול האדום?", "Say the beads out loud. What always comes after the red circle?") },
          { id: "A2", level: 1, p: 3, seq: ["st-y", "st-y", "sq-p", "st-y", "st-y", "sq-p", "st-y", "st-y", "?"], opts: ["sq-p", "st-y", "st-p", "ci-p"],
            rule: R("שני כוכבים ואז ריבוע סגול, ושוב.", "Two stars, then a purple square, and again."),
            hint: R("ספרו: כמה כוכבים יש לפני כל ריבוע?", "Count: how many stars come before each square?") },
          { id: "A3", level: 1, p: 3, seq: ["ci-r", "ci-b", "ci-y", "ci-r", "ci-b", "ci-y", "ci-r", "?"], opts: ["ci-b", "ci-y", "ci-r", "sq-b"],
            rule: R("הצבעים חוזרים: אדום, כחול, צהוב.", "The colors repeat: red, blue, yellow."),
            hint: R("כל החרוזים עגולים. הסתכלו רק על הצבעים.", "All the beads are round. Look only at the colors.") },
          { id: "A4", level: 1, p: 2, seq: ["ci-b-f-s", "ci-b-f-l", "ci-b-f-s", "ci-b-f-l", "ci-b-f-s", "?"], opts: ["ci-b-f-l", "ci-b-f-s", "ci-b-f-m", "sq-b-f-l"],
            rule: R("קטן, גדול, קטן, גדול.", "Small, big, small, big."),
            hint: R("הצבע לא משתנה. מה כן משתנה?", "The color does not change. What does change?") },
          { id: "A5", level: 2, p: 3, seq: ["sq-g", "ci-p", "ci-p", "sq-g", "?", "ci-p", "sq-g", "ci-p", "ci-p"], opts: ["ci-p", "sq-g", "sq-p", "ci-g"],
            rule: R("ריבוע ירוק ואחריו שני עיגולים סגולים.", "A green square, then two purple circles."),
            hint: R("החרוז החסר באמצע. מצאו את החלק שחוזר בהתחלה ובסוף.", "The missing bead is in the middle. Find the part that repeats at the start and at the end.") },
          { id: "A6", level: 2, p: 4, seq: ["ar-b-f-m-0", "ar-b-f-m-90", "ar-b-f-m-180", "ar-b-f-m-270", "ar-b-f-m-0", "ar-b-f-m-90", "?"], opts: ["ar-b-f-m-180", "ar-b-f-m-270", "ar-b-f-m-0", "ar-b-f-m-90"],
            rule: R("החץ מסתובב רבע סיבוב בכל פעם, ואחרי ארבעה צעדים מתחיל מחדש.", "The arrow makes a quarter turn each time, and starts over after four steps."),
            hint: R("לאן החץ מצביע בכל פעם? עקבו אחריו עם האצבע.", "Where does the arrow point each time? Follow it with your finger.") },
          { id: "A7", level: 2, p: 2, seq: ["tr-r-f", "tr-r-o", "tr-r-f", "?", "tr-r-f", "tr-r-o"], opts: ["tr-r-o", "tr-r-f", "tr-b-o", "ci-r-o"],
            rule: R("מלא, ריק, מלא, ריק.", "Full, empty, full, empty."),
            hint: R("כל המשולשים אדומים. מה שונה ביניהם?", "All the triangles are red. What is different between them?") },
          { id: "A8", level: 3, p: 6, seq: ["ci-r", "sq-b", "ci-y", "sq-r", "ci-b", "sq-y", "ci-r", "?"], opts: ["sq-b", "ci-b", "sq-r", "sq-y"],
            rule: R("שני דפוסים יחד. הצורות: עיגול, ריבוע. הצבעים: אדום, כחול, צהוב.", "Two patterns together. Shapes: circle, square. Colors: red, blue, yellow."),
            hint: R("בדקו קודם רק את הצורות. אחר כך רק את הצבעים.", "First check only the shapes. Then only the colors.") },
          { id: "A9", level: 3, p: 4, seq: ["ar-r-f-m-0", "ar-b-f-m-90", "ar-r-f-m-180", "ar-b-f-m-270", "ar-r-f-m-0", "?"], opts: ["ar-b-f-m-90", "ar-r-f-m-90", "ar-b-f-m-180", "ar-b-f-m-0"],
            rule: R("החץ מסתובב רבע סיבוב, והצבע מתחלף: אדום, כחול.", "The arrow makes a quarter turn, and the color switches: red, blue."),
            hint: R("שני דברים משתנים כאן: הכיוון והצבע. בדקו כל אחד לבד.", "Two things change here: direction and color. Check each one alone.") },
          { id: "A10", level: 3, p: 4, seq: ["ci-g", "sq-y", "sq-y", "ci-g", "ci-g", "sq-y", "?", "ci-g", "ci-g"], opts: ["sq-y", "ci-g", "sq-g", "ci-y"],
            rule: R("החלק שחוזר ארוך: עיגול, ריבוע, ריבוע, עיגול.", "The repeating part is long: circle, square, square, circle."),
            hint: R("החלק שחוזר כאן ארוך: ארבעה חרוזים. איפה הוא מתחיל שוב?", "The repeating part here is long: four beads. Where does it start again?") }
        ],
        transfer: [
          { id: "TA1", level: 1, type: "error", p: 2, bad: 4, seq: ["ci-r", "sq-b", "ci-r", "sq-b", "sq-b", "sq-b", "ci-r", "sq-b"],
            prompt: R("בשרשרת הזאת חרוז אחד לא במקום. געו בו.", "One bead in this chain is out of place. Tap it."),
            what: R("רוב השרשרת בנויה לפי דפוס. חרוז אחד שובר את הדפוס. מצאו אותו וגעו בו.", "Most of the chain follows a pattern. One bead breaks it. Find that bead and tap it."),
            rule: R("הדפוס הוא עיגול אדום, ריבוע כחול. כאן היה צריך להיות עיגול אדום.", "The pattern is red circle, blue square. A red circle belongs here."),
            hint: R("מצאו את החלק שחוזר בהתחלה. איפה הוא נשבר?", "Find the part that repeats at the start. Where does it break?") },
          { id: "TA2", level: 2, type: "error", p: 3, bad: 5, seq: ["tr-g", "ci-y", "ci-y", "tr-g", "ci-y", "tr-g", "tr-g", "ci-y", "ci-y"],
            prompt: R("בשרשרת הזאת חרוז אחד לא במקום. געו בו.", "One bead in this chain is out of place. Tap it."),
            what: R("רוב השרשרת בנויה לפי דפוס. חרוז אחד שובר את הדפוס. מצאו אותו וגעו בו.", "Most of the chain follows a pattern. One bead breaks it. Find that bead and tap it."),
            rule: R("הדפוס הוא משולש ואחריו שני עיגולים. כאן היה צריך להיות עיגול.", "The pattern is a triangle, then two circles. A circle belongs here."),
            hint: R("כמה עיגולים באים אחרי כל משולש?", "How many circles come after each triangle?") },
          { id: "TA3", level: 3, type: "samerule",
            model: ["ci-r", "ci-r", "sq-b", "ci-r", "ci-r", "sq-b"],
            rows: [["st-y", "st-y", "tr-g", "st-y", "st-y", "tr-g"], ["st-y", "tr-g", "st-y", "tr-g", "st-y", "tr-g"], ["st-y", "tr-g", "tr-g", "st-y", "tr-g", "tr-g"]],
            prompt: R("איזו שרשרת בנויה באותה דרך כמו השרשרת למעלה?", "Which chain is built the same way as the chain on top?"),
            what: R("למעלה יש שרשרת. למטה שלוש שרשראות עם חרוזים אחרים. אחת מהן בנויה באותה דרך. בחרו אותה.", "There is a chain on top. Below are three chains with other beads. One is built the same way. Pick it."),
            rule: R("למעלה: שניים אותו דבר ואז אחד אחר. גם כאן: שני כוכבים ואז משולש.", "On top: two the same, then a different one. Here too: two stars, then a triangle."),
            hint: R("אל תסתכלו על הצבעים. כמה חרוזים זהים באים ברצף למעלה?", "Do not look at the colors. How many matching beads come in a row on top?") }
        ]
      },

      /* ───────────── Unit 2: transformations ───────────── */
      change: {
        kind: "pair",
        icon: ["ci-r", "ci-b"],
        title: R("מכונת השינוי", "The Change Machine"),
        strategy: R("שואלים מה השתנה ומה נשאר, ועושים אותו שינוי.", "Ask what changed and what stayed, then make the same change."),
        prompt: R("המכונה עושה שוב אותו שינוי. מה יוצא?", "The machine makes the same change again. What comes out?"),
        what: R("למעלה רואים מה נכנס למכונה ומה יצא ממנה. למטה נכנסת צורה חדשה. בחרו מה יוצא ממנה.",
                "On top you see what went into the machine and what came out. Below, a new shape goes in. Pick what comes out."),
        talk: R("ספרו בקול: מה המכונה עושה?", "Say it out loud: what does the machine do?"),
        demo: {
          a: "ci-r", b: "ci-b", c: "sq-r", answer: "sq-b",
          steps: [
            { t: R("זאת מכונת השינוי. נכנס עיגול אדום, ויצא עיגול כחול.", "This is the Change Machine. A red circle went in, and a blue circle came out."), hl: [0, 1] },
            { t: R("מה השתנה? הצבע. מה נשאר? הצורה.", "What changed? The color. What stayed? The shape."), hl: [1] },
            { t: R("עכשיו נכנס ריבוע אדום. המכונה עושה שוב אותו שינוי.", "Now a red square goes in. The machine makes the same change again."), hl: [2, 3] },
            { t: R("הצבע הופך לכחול, והצורה נשארת. יוצא ריבוע כחול.", "The color turns blue and the shape stays. A blue square comes out."), hl: [3], reveal: true },
            { t: R("זאת הדרך: שואלים מה השתנה ומה נשאר, ועושים אותו שינוי.", "That is the way: ask what changed and what stayed, then make the same change."), reveal: true }
          ]
        },
        game: {
          title: R("מפעילים את המכונה", "Run the machine"),
          intro: R("געו בצורה כדי להכניס אותה למכונה, וראו מה יוצא.", "Tap a shape to put it in the machine, and see what comes out."),
          ready: R("גיליתי מה המכונה עושה", "I found out what the machine does"),
          build: R("עכשיו אתם המכונה. שנו את הצורה כך שתיראה כמו מה שיוצא.", "Now you are the machine. Change the shape so it looks like what comes out."),
          check: R("להפעיל את המכונה", "Run the machine"),
          wrong: R("המכונה הוציאה משהו אחר. הכניסו עוד צורות ובדקו: מה משתנה ומה נשאר?", "The machine made something else. Put in more shapes and check: what changes and what stays?"),
          shown: R("הנה מה שהמכונה מוציאה. מה השתנה?", "Here is what the machine makes. What changed?"),
          done: R("בדיוק מה שהמכונה עושה!", "Exactly what the machine does!"),
          rounds: [
            { fx: { c: "b" }, tray: ["ci-r", "sq-y", "tr-g"], test: "st-r" },
            { fx: { z: "l" }, tray: ["ci-r-f-s", "sq-b-f-s", "tr-g-f-s"], test: "di-p-f-s" },
            { fx: { c: "y", f: "o" }, tray: ["ci-r", "sq-b", "tr-g"], test: "st-p" }
          ]
        },
        items: [
          { id: "B1", level: 1, fx: { c: "b" }, a: "ci-r", b: "ci-b", c: "sq-r", opts: ["sq-b", "sq-r", "ci-b", "tr-b"],
            rule: R("המכונה צובעת בכחול. הצורה נשארת.", "The machine paints things blue. The shape stays."),
            hint: R("מה השתנה בעיגול: הצורה או הצבע?", "What changed in the circle: the shape or the color?") },
          { id: "B2", level: 1, fx: { z: "l" }, a: "tr-g-f-s", b: "tr-g-f-l", c: "st-g-f-s", opts: ["st-g-f-l", "st-g-f-s", "tr-g-f-l", "st-y-f-l"],
            rule: R("המכונה מגדילה. הצורה והצבע נשארים.", "The machine makes things bigger. Shape and color stay."),
            hint: R("המשולש נשאר ירוק. מה קרה לו?", "The triangle stayed green. What happened to it?") },
          { id: "B3", level: 1, fx: { f: "o" }, a: "sq-p", b: "sq-p-o", c: "di-p", opts: ["di-p-o", "di-p", "sq-p-o", "di-y-o"],
            rule: R("המכונה מרוקנת את הצורה. נשאר רק הקו מסביב.", "The machine empties the shape. Only the outline stays."),
            hint: R("הסתכלו בתוך הריבוע. מה נעלם?", "Look inside the square. What is gone?") },
          { id: "B4", level: 1, fx: { s: "sq" }, a: "ci-y", b: "sq-y", c: "ci-b", opts: ["sq-b", "ci-b", "sq-y", "tr-b"],
            rule: R("המכונה הופכת עיגול לריבוע. הצבע נשאר.", "The machine turns a circle into a square. The color stays."),
            hint: R("הצבע נשאר צהוב. מה השתנה?", "The color stayed yellow. What changed?") },
          { id: "B5", level: 2, fx: { rot: 90 }, a: "ar-r-f-m-0", b: "ar-r-f-m-90", c: "ar-b-f-m-90", opts: ["ar-b-f-m-180", "ar-b-f-m-90", "ar-b-f-m-270", "ar-b-f-m-0"],
            rule: R("המכונה מסובבת רבע סיבוב.", "The machine makes a quarter turn."),
            hint: R("סובבו את היד כמו החץ האדום. עכשיו עשו אותו סיבוב לחץ הכחול.", "Turn your hand like the red arrow. Now make the same turn with the blue arrow.") },
          { id: "B6", level: 2, fx: { c: "b", z: "l" }, a: "ci-r-f-s", b: "ci-b-f-l", c: "tr-r-f-s", opts: ["tr-b-f-l", "tr-r-f-l", "tr-b-f-s", "ci-b-f-l"],
            rule: R("המכונה עושה שני דברים: צובעת בכחול ומגדילה.", "The machine does two things: paints blue and makes bigger."),
            hint: R("השתנו כאן שני דברים. מצאו את שניהם.", "Two things changed here. Find both.") },
          { id: "B7", level: 2, fx: { c: "y", f: "o" }, a: "sq-g", b: "sq-y-o", c: "st-g", opts: ["st-y-o", "st-g-o", "st-y", "sq-y-o"],
            rule: R("המכונה צובעת בצהוב ומרוקנת את הצורה.", "The machine paints yellow and empties the shape."),
            hint: R("בדקו את הצבע, ואחר כך בדקו אם הצורה מלאה או ריקה.", "Check the color, then check if the shape is full or empty.") },
          { id: "B8", level: 3, fx: { z: "l", rot: 180 }, a: "ar-p-f-s-0", b: "ar-p-f-l-180", c: "ar-g-f-s-90", opts: ["ar-g-f-l-270", "ar-g-f-l-90", "ar-g-f-s-270", "ar-g-f-l-180"],
            rule: R("המכונה מגדילה, והופכת את החץ לכיוון ההפוך.", "The machine makes bigger, and flips the arrow to face the other way."),
            hint: R("החץ הסגול הצביע למעלה ועכשיו למטה. מה יקרה לחץ שמצביע הצידה?", "The purple arrow pointed up and now points down. What happens to an arrow that points sideways?") },
          { id: "B9", level: 3, fx: { add: 1 }, a: ["ci-b", "ci-b"], b: ["ci-b", "ci-b", "ci-b"], c: ["tr-r"], opts: [["tr-r", "tr-r"], ["tr-r"], ["tr-r", "tr-r", "tr-r"], ["ci-b", "ci-b"]],
            rule: R("המכונה מוסיפה עוד אחד.", "The machine adds one more."),
            hint: R("ספרו כמה נכנסו וכמה יצאו.", "Count how many went in and how many came out.") },
          { id: "B10", level: 3, fx: { c: "b", f: "o", z: "l" }, a: "ci-r-f-s", b: "ci-b-o-l", c: "di-r-f-s", opts: ["di-b-o-l", "di-b-f-l", "di-r-o-l", "di-b-o-s"],
            rule: R("שלושה שינויים: כחול, ריק וגדול.", "Three changes: blue, empty and big."),
            hint: R("השתנו כאן שלושה דברים. בדקו צבע, גודל, ומלא או ריק.", "Three things changed here. Check color, size, and full or empty.") }
        ],
        transfer: [
          { id: "TB1", level: 1, type: "reverse", fx: { z: "l" }, a: "ci-y-f-s", b: "ci-y-f-l", d: "sq-g-f-l", opts: ["sq-g-f-s", "sq-g-o-s", "ci-g-f-s", "sq-y-f-s"],
            prompt: R("הפעם רואים מה יצא מהמכונה. מה נכנס?", "This time you see what came out. What went in?"),
            what: R("למעלה רואים מה המכונה עושה. למטה רואים רק מה יצא. בחרו מה נכנס למכונה.", "On top you see what the machine does. Below you see only what came out. Pick what went in."),
            rule: R("המכונה מגדילה. אז לפני כן הריבוע היה קטן.", "The machine makes things bigger. So before, the square was small."),
            hint: R("מה המכונה עושה? עכשיו חשבו אחורה.", "What does the machine do? Now think backwards.") },
          { id: "TB2", level: 2, type: "chain", fx1: { c: "b" }, fx2: { z: "l" }, ex1: ["ci-r-f-s", "ci-b-f-s"], ex2: ["sq-y-f-s", "sq-y-f-l"], c: "tr-r-f-s", opts: ["tr-b-f-l", "tr-b-f-s", "tr-r-f-l", "ci-b-f-l"],
            prompt: R("שתי מכונות, אחת אחרי השנייה. מה יוצא בסוף?", "Two machines, one after the other. What comes out at the end?"),
            what: R("למעלה רואים מה עושה כל מכונה. המשולש עובר במכונה הראשונה ואחר כך בשנייה. בחרו מה יוצא בסוף.", "On top you see what each machine does. The triangle goes through the first machine, then the second. Pick what comes out at the end."),
            rule: R("המכונה הראשונה צובעת בכחול, והשנייה מגדילה. יוצא משולש כחול גדול.", "The first machine paints blue and the second makes bigger. A big blue triangle comes out."),
            hint: R("מה יוצא מהמכונה הראשונה? את זה מכניסים לשנייה.", "What comes out of the first machine? That goes into the second.") },
          { id: "TB3", level: 3, type: "samerule",
            model: ["st-r", "st-r-o"],
            rows: [["ci-b", "ci-b-o"], ["ci-b", "ci-y"], ["ci-b-f-s", "ci-b-f-l"]],
            prompt: R("איזו מכונה עושה אותו שינוי כמו המכונה למעלה?", "Which machine makes the same change as the machine on top?"),
            what: R("למעלה יש מכונה אחת. למטה שלוש מכונות אחרות. אחת מהן עושה בדיוק אותו שינוי. בחרו אותה.", "There is one machine on top. Below are three other machines. One makes exactly the same change. Pick it."),
            rule: R("המכונה למעלה מרוקנת את הצורה. גם המכונה הזאת.", "The machine on top empties the shape. So does this one."),
            hint: R("מה קרה לכוכב? חפשו מכונה שעושה את זה לעיגול.", "What happened to the star? Look for a machine that does that to the circle.") }
        ]
      }
    }
  };
})();
