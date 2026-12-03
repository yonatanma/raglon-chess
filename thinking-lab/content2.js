/* Thinking Lab — content pack 2. Data only. Extends content.js with:
   football tokens (ba ball, pl player, gk goalkeeper, go goal), extra items for the first two units,
   and five new units across the three domains.
   Item kinds used here: "seq" (also with numbers or groups), "pair", "grid", "choice".
   In every task opts[0] is the correct answer; the app shuffles at display time.
   An option or a board part may be a token, a number, a group (array of tokens),
   {row:[...]} (an ordered line) or {parts:[...]} (a picture with signs). */
(function () {
  var C = window.CONTENT;
  var R = function (he, en) { return { he: he, en: en }; };
  var G = function (tk, n) { var a = []; for (var i = 0; i < n; i++) a.push(tk); return a; };
  C.version = "0.2.0";

  /* Football-flavoured feedback, used when the child's profile has the football style on. */
  C.voice.goal = R("גול!", "Goal!");
  C.voice.goalHint = R("גול! הרמז היה מסירה טובה.", "Goal! The hint was a good pass.");
  C.voice.post = R("קורה! כמעט נכנס. הנה רמז, ובעטו שוב.", "Off the post! So close. Here is a hint. Shoot again.");
  C.voice.timeout = R("פסק זמן. בואו נראה יחד את המהלך.", "Time out. Let's watch the play together.");
  C.voice.foul = R("פאול קטן. ממשיכים לשחק!", "Small foul. Play on!");
  C.voice.whistle = R("שריקת סיום!", "Final whistle!");

  /* ───────── more items for unit 1: repeating patterns ───────── */
  C.units.repeat.items.push(
    { id: "A11", level: 1, p: 2, seq: ["pl-r", "ba-b", "pl-r", "ba-b", "pl-r", "?"], opts: ["ba-b", "pl-r", "go-g", "ba-r"],
      rule: R("שחקן, כדור, שחקן, כדור.", "Player, ball, player, ball."),
      hint: R("מה בא תמיד אחרי השחקן?", "What always comes after the player?") },
    { id: "A12", level: 1, p: 3, seq: ["ba-y", "ba-y", "go-b", "ba-y", "ba-y", "go-b", "ba-y", "?"], opts: ["ba-y", "go-b", "ba-b", "pl-y"],
      rule: R("שני כדורים ואז שער, ושוב.", "Two balls, then a goal, and again."),
      hint: R("כמה כדורים יש לפני כל שער?", "How many balls come before each goal?") },
    { id: "A13", level: 2, p: 3, seq: ["pl-r", "pl-b", "gk-y", "pl-r", "?", "gk-y", "pl-r", "pl-b", "gk-y"], opts: ["pl-b", "pl-r", "gk-y", "gk-b"],
      rule: R("שחקן אדום, שחקן כחול, ואז שוער.", "Red player, blue player, then a goalkeeper."),
      hint: R("מי עומד תמיד לפני השוער?", "Who always stands before the goalkeeper?") },
    { id: "A14", level: 2, p: 2, seq: ["ba-g-f-s", "ba-g-f-l", "ba-g-f-s", "?", "ba-g-f-s", "ba-g-f-l"], opts: ["ba-g-f-l", "ba-g-f-s", "ba-g-f-m", "go-g-f-l"],
      rule: R("כדור קטן, כדור גדול, ושוב.", "Small ball, big ball, and again."),
      hint: R("כל הכדורים ירוקים. מה שונה ביניהם?", "All the balls are green. What is different between them?") },
    { id: "A15", level: 3, p: 6, seq: ["pl-r", "gk-b", "pl-g", "gk-r", "pl-b", "gk-g", "pl-r", "?"], opts: ["gk-b", "pl-b", "gk-r", "gk-g"],
      rule: R("שני דפוסים יחד. שחקן ואז שוער. והחולצות: אדום, כחול, ירוק.", "Two patterns together. Player, then goalkeeper. And the shirts: red, blue, green."),
      hint: R("בדקו קודם מי עומד: שחקן או שוער. אחר כך בדקו רק את צבע החולצה.", "First check who stands there: player or goalkeeper. Then check only the shirt color.") },
    { id: "A16", level: 3, grow: true, seq: [["ba-b"], ["go-g"], ["ba-b", "ba-b"], ["go-g"], ["ba-b", "ba-b", "ba-b"], ["go-g"], "?"], opts: [G("ba-b", 4), G("ba-b", 3), ["go-g"], G("ba-b", 5)],
      rule: R("לפני כל שער יש כדור אחד יותר: אחד, שניים, שלושה, ארבעה.", "Before each goal there is one more ball: one, two, three, four."),
      hint: R("ספרו את הכדורים בכל קבוצה. מה קורה למספר?", "Count the balls in each group. What happens to the number?") }
  );

  /* ───────── more items for unit 2: transformations ───────── */
  var gridPrompt = R("איזו צורה חסרה בלוח?", "Which shape is missing from the board?");
  var gridWhat = R("זה לוח של צורות. משבצת אחת ריקה. בחרו מלמטה את הצורה שמתאימה למשבצת.", "This is a board of shapes. One square is empty. Pick the shape below that fits the square.");
  C.units.change.items.push(
    { id: "B11", level: 1, fx: { c: "r" }, a: "pl-b", b: "pl-r", c: "gk-b", opts: ["gk-r", "gk-b", "pl-r", "gk-g"],
      rule: R("המכונה מחליפה לחולצה אדומה.", "The machine switches to a red shirt."),
      hint: R("מה השתנה אצל השחקן?", "What changed on the player?") },
    { id: "B12", level: 1, fx: { z: "l" }, a: "ba-y-f-s", b: "ba-y-f-l", c: "go-y-f-s", opts: ["go-y-f-l", "go-y-f-s", "ba-y-f-l", "go-b-f-l"],
      rule: R("המכונה מגדילה.", "The machine makes things bigger."),
      hint: R("הכדור נשאר צהוב. מה קרה לו?", "The ball stayed yellow. What happened to it?") },
    { id: "B13", level: 2, fx: { add: -1 }, a: G("ba-b", 3), b: G("ba-b", 2), c: G("pl-r", 2), opts: [G("pl-r", 1), G("pl-r", 2), G("pl-r", 3), G("ba-b", 1)],
      rule: R("המכונה מורידה אחד.", "The machine takes one away."),
      hint: R("ספרו כמה נכנסו וכמה יצאו.", "Count how many went in and how many came out.") },
    { id: "B14", level: 2, type: "grid", cells: ["ba-r", "ba-b", "ba-y", "pl-r", "pl-b", "pl-y", "go-r", "go-b", "?"], opts: ["go-y", "go-b", "pl-y", "ba-y"], prompt: gridPrompt, what: gridWhat,
      rule: R("בכל שורה אותה צורה, ובכל טור אותו צבע.", "Each row has the same shape, and each column has the same color."),
      hint: R("הסתכלו על השורה של המשבצת הריקה. אחר כך על הטור שלה.", "Look at the row of the empty square. Then look at its column.") },
    { id: "B15", level: 3, type: "grid", cells: ["ci-r-f-s", "ci-r-f-m", "ci-r-f-l", "sq-b-f-s", "sq-b-f-m", "sq-b-f-l", "tr-g-f-s", "tr-g-f-m", "?"], opts: ["tr-g-f-l", "tr-g-f-m", "sq-g-f-l", "tr-b-f-l"], prompt: gridPrompt, what: gridWhat,
      rule: R("בכל שורה הצורה גדלה: קטן, בינוני, גדול.", "In each row the shape grows: small, medium, big."),
      hint: R("מה קורה לצורה כשעוברים לאורך השורה?", "What happens to the shape as you move along the row?") },
    { id: "B16", level: 3, fx: { c: "g", z: "s" }, a: "gk-r-f-l", b: "gk-g-f-s", c: "ba-y-f-l", opts: ["ba-g-f-s", "ba-g-f-l", "ba-y-f-s", "gk-g-f-s"],
      rule: R("שני שינויים: ירוק, וקטן יותר.", "Two changes: green, and smaller."),
      hint: R("השתנו כאן שני דברים. בדקו צבע וגודל.", "Two things changed here. Check color and size.") }
  );

  /* ───────── Unit 3 (patterns): odd one out ───────── */
  C.units.odd = {
    kind: "choice",
    icon: ["ci-g", "ci-g", "tr-y"],
    title: R("מי יוצא דופן?", "Odd one out"),
    strategy: R("מחפשים מה משותף לכולם, ומוצאים את מי שלא מתאים.", "Look for what they all share, then find the one that does not fit."),
    prompt: R("מי יוצא דופן?", "Which one does not belong?"),
    what: R("יש כאן כמה צורות. כולן דומות במשהו, חוץ מאחת. געו בצורה שלא מתאימה לשאר.", "Here are some shapes. They are all alike in some way, except one. Tap the one that does not fit."),
    hint: R("מה משותף לרוב הצורות? צבע, צורה, גודל, או משהו אחר?", "What do most of them share? Color, shape, size, or something else?"),
    talk: R("ספרו בקול: מה משותף לשאר?", "Say it out loud: what do the others share?"),
    demo: {
      task: { opts: ["tr-y", "ci-g", "sq-g", "st-g"] },
      steps: [
        { t: R("הנה ארבע צורות. אחת מהן לא מתאימה לשאר.", "Here are four shapes. One of them does not fit with the rest.") },
        { t: R("נחפש מה משותף. הצורות שונות, אבל שלוש מהן ירוקות.", "Let's look for what they share. The shapes differ, but three of them are green.") },
        { t: R("המשולש צהוב. הוא היוצא דופן.", "The triangle is yellow. It is the odd one out."), reveal: true },
        { t: R("זאת הדרך: מחפשים מה משותף לכולם, ומוצאים את מי שלא מתאים.", "That is the way: look for what they all share, then find the one that does not fit."), reveal: true }
      ]
    },
    game: {
      type: "sort",
      title: R("ממיינים לשערים", "Sort into the goals"),
      wrong: R("הצורה הזאת שייכת לשער השני. נסו שוב.", "That shape belongs in the other goal. Try again."),
      done: R("כל הצורות בשער הנכון!", "Every shape is in the right goal!"),
      rounds: [
        { intro: R("מיינו את הצורות. אדומות לשער אחד, וכל השאר לשער השני.", "Sort the shapes. Red ones in one goal, all the rest in the other goal."), is: { c: "r" }, yes: R("אדומות", "Red"), no: R("לא אדומות", "Not red"), tokens: ["ci-r", "sq-b", "tr-r", "st-y", "di-r", "ci-g"] },
        { intro: R("עכשיו כדורים לשער אחד, וכל השאר לשער השני.", "Now balls in one goal, all the rest in the other goal."), is: { s: "ba" }, yes: R("כדורים", "Balls"), no: R("לא כדורים", "Not balls"), tokens: ["ba-r", "pl-b", "ba-y", "go-g", "ba-b", "gk-r"] },
        { intro: R("ועכשיו גדולים לשער אחד, וקטנים לשער השני.", "And now big ones in one goal, small ones in the other."), is: { z: "l" }, yes: R("גדולים", "Big"), no: R("קטנים", "Small"), tokens: ["ci-r-f-l", "ba-b-f-s", "sq-g-f-s", "pl-y-f-l", "tr-p-f-l", "go-r-f-s"] }
      ]
    },
    items: [
      { id: "C1", level: 1, opts: ["st-b", "sq-r", "tr-r", "ci-r"], rule: R("כולן אדומות, רק הכוכב כחול.", "They are all red, only the star is blue.") },
      { id: "C2", level: 1, opts: ["sq-g", "ci-r", "ci-b", "ci-y"], rule: R("כולם עיגולים, רק אחד ריבוע.", "They are all circles, only one is a square.") },
      { id: "C3", level: 1, opts: ["ci-p-f-s", "sq-p-f-l", "tr-p-f-l", "di-p-f-l"], rule: R("כולן גדולות, רק העיגול קטן.", "They are all big, only the circle is small.") },
      { id: "C4", level: 1, opts: ["go-b", "ba-r", "ba-y", "ba-g"], rule: R("כולם כדורים, רק אחד שער.", "They are all balls, only one is a goal.") },
      { id: "C5", level: 2, opts: ["st-g-o", "ci-r", "sq-b", "tr-y"], rule: R("כולן מלאות, רק הכוכב ריק.", "They are all full, only the star is empty.") },
      { id: "C6", level: 2, opts: ["sq-g", "pl-r", "gk-b", "ba-y"], rule: R("כולם מעולם הכדורגל, רק הריבוע לא.", "They all come from football, only the square does not.") },
      { id: "C7", level: 2, opts: ["ar-b-f-m-90", "ar-r-f-m-0", "ar-g-f-m-0", "ar-y-f-m-0"], rule: R("כל החצים מצביעים למעלה, רק אחד הצידה.", "All the arrows point up, only one points sideways."),
        hint: R("אל תסתכלו על הצבע. לאן כל חץ מצביע?", "Do not look at the color. Where does each arrow point?") },
      { id: "C8", level: 3, opts: [G("ba-b", 3), G("ba-r", 2), G("pl-g", 2), G("go-y", 2)], rule: R("בכל קבוצה יש שניים, רק באחת יש שלושה.", "Every group has two, only one group has three."),
        hint: R("ספרו כמה יש בכל קבוצה.", "Count how many are in each group.") },
      { id: "C9", level: 3, opts: ["pl-y-f-s", "pl-r-f-l", "gk-b-f-l", "ba-g-f-l"], rule: R("כולם גדולים, רק השחקן הצהוב קטן.", "They are all big, only the yellow player is small."),
        hint: R("הצורות שונות והצבעים שונים. מה עוד אפשר לבדוק?", "The shapes differ and the colors differ. What else can you check?") },
      { id: "C10", level: 3, opts: ["ci-g", "sq-r", "tr-b", "di-y"], rule: R("לכולן יש פינות, רק לעיגול אין.", "They all have corners, only the circle has none."),
        hint: R("עברו עם האצבע מסביב לכל צורה. מה מרגישים?", "Trace around each shape with your finger. What do you notice?") }
    ],
    transfer: [
      { id: "TC1", level: 1, parts: ["sq-r", "tr-r", "ci-r"], opts: ["st-r", "st-b", "ci-g", "sq-y"],
        prompt: R("שלוש הצורות למעלה הן קבוצה. מי מלמטה מצטרף אליהן?", "The three shapes on top are a group. Which one below joins them?"),
        what: R("למעלה יש קבוצה של צורות שדומות במשהו. בחרו מלמטה צורה שמתאימה לקבוצה.", "On top is a group of shapes that are alike in some way. Pick a shape below that fits the group."),
        rule: R("כל הקבוצה אדומה, אז מצטרף הכוכב האדום.", "The whole group is red, so the red star joins.") },
      { id: "TC2", level: 2, parts: ["ba-r", "ba-b", "ba-y"], opts: ["ba-g", "pl-g", "go-r", "sq-b"],
        prompt: R("שלוש הצורות למעלה הן קבוצה. מי מלמטה מצטרף אליהן?", "The three shapes on top are a group. Which one below joins them?"),
        what: R("למעלה יש קבוצה של צורות שדומות במשהו. בחרו מלמטה צורה שמתאימה לקבוצה.", "On top is a group of shapes that are alike in some way. Pick a shape below that fits the group."),
        rule: R("כל הקבוצה כדורים, אז מצטרף הכדור הירוק.", "The whole group is balls, so the green ball joins.") },
      { id: "TC3", level: 3, parts: ["ci-r-o", "sq-b-o", "tr-g-o"], opts: ["di-y", "di-y-o", "st-p-o", "ci-g-o"],
        prompt: R("מי מהצורות למטה לא יכולה להצטרף לקבוצה שלמעלה?", "Which shape below cannot join the group on top?"),
        what: R("למעלה יש קבוצה של צורות שדומות במשהו. שלוש מהצורות למטה מתאימות לה. בחרו את האחת שלא מתאימה.", "On top is a group of shapes that are alike in some way. Three of the shapes below fit it. Pick the one that does not."),
        rule: R("כל הקבוצה ריקה, והמעוין המלא לא מתאים.", "The whole group is empty, and the full diamond does not fit.") }
    ]
  };

  /* ───────── Unit 4 (quantitative): number sequences ───────── */
  C.units.nums = {
    kind: "seq",
    icon: [2, 4, 6],
    title: R("קפיצות של מספרים", "Number jumps"),
    strategy: R("בודקים בכמה קופצים בכל צעד, וממשיכים באותה קפיצה.", "Check how big each jump is, then keep jumping the same way."),
    prompt: R("איזה מספר חסר?", "Which number is missing?"),
    what: R("יש כאן שורה של מספרים. במקום אחד יש סימן שאלה. בחרו מלמטה את המספר שמתאים למקום הזה.", "This is a row of numbers. One place has a question mark. Pick the number below that belongs there."),
    hint: R("בכמה קופצים ממספר למספר?", "How big is the jump from one number to the next?"),
    talk: R("ספרו בקול: בכמה קפצנו?", "Say it out loud: how big was the jump?"),
    demo: {
      seq: [2, 4, 6, 8, "?"], answer: 10, p: 0,
      steps: [
        { t: R("הנה שורה של מספרים. המספר האחרון חסר.", "Here is a row of numbers. The last number is missing."), hl: [4] },
        { t: R("משתיים לארבע קפצנו שתיים. מארבע לשש, שוב שתיים.", "From two to four we jumped two. From four to six, two again."), hl: [0, 1, 2] },
        { t: R("בכל צעד קופצים שתיים.", "Every step is a jump of two."), hl: [0, 1, 2, 3] },
        { t: R("שמונה ועוד שתיים זה עשר. המספר החסר הוא עשר.", "Eight plus two is ten. The missing number is ten."), reveal: true },
        { t: R("זאת הדרך: בודקים בכמה קופצים בכל צעד, וממשיכים באותה קפיצה.", "That is the way: check how big each jump is, then keep jumping the same way."), reveal: true }
      ]
    },
    game: {
      type: "jump",
      title: R("הכדור הקופץ", "The jumping ball"),
      intro: R("הכדור קופץ על המספרים, תמיד באותה קפיצה. געו במספר שאליו הוא יקפוץ עכשיו.", "The ball jumps on the numbers, always the same jump. Tap the number it will jump to next."),
      wrong: R("הכדור לא נוחת שם. בדקו בכמה הוא קפץ עד עכשיו.", "The ball does not land there. Check how far it has jumped so far."),
      done: R("הכדור הגיע עד הסוף!", "The ball made it to the end!"),
      rounds: [{ start: 0, step: 2, jumps: 5, max: 12 }, { start: 1, step: 3, jumps: 4, max: 16 }, { start: 15, step: -3, jumps: 4, max: 15 }]
    },
    items: [
      { id: "N1", level: 1, chk: { add: 1 }, seq: [1, 2, 3, 4, "?"], opts: [5, 6, 4, 7], rule: R("קופצים אחד בכל פעם. אחרי ארבע בא חמש.", "We jump one each time. After four comes five.") },
      { id: "N2", level: 1, chk: { add: 2 }, seq: [2, 4, 6, 8, "?"], opts: [10, 9, 12, 11], rule: R("קופצים שתיים בכל פעם. שמונה ועוד שתיים זה עשר.", "We jump two each time. Eight plus two is ten.") },
      { id: "N3", level: 1, chk: { add: -1 }, seq: [10, 9, 8, 7, "?"], opts: [6, 5, 8, 4], rule: R("יורדים אחד בכל פעם. אחרי שבע בא שש.", "We go down one each time. After seven comes six."),
        hint: R("המספרים עולים או יורדים?", "Are the numbers going up or down?") },
      { id: "N4", level: 1, grow: true, seq: [G("ba-b", 1), G("ba-b", 2), G("ba-b", 3), "?"], opts: [G("ba-b", 4), G("ba-b", 3), G("ba-b", 5), G("ba-b", 2)], prompt: R("איזו קבוצת כדורים חסרה?", "Which group of balls is missing?"),
        rule: R("בכל פעם יש כדור אחד יותר: אחד, שניים, שלושה, ארבעה.", "Each time there is one more ball: one, two, three, four."),
        hint: R("ספרו את הכדורים בכל קבוצה.", "Count the balls in each group.") },
      { id: "N5", level: 2, chk: { add: 5 }, seq: [5, 10, 15, 20, "?"], opts: [25, 30, 22, 24], rule: R("קופצים חמש בכל פעם. עשרים ועוד חמש זה עשרים וחמש.", "We jump five each time. Twenty plus five is twenty-five.") },
      { id: "N6", level: 2, chk: { add: 3 }, seq: [3, 6, 9, "?", 15], opts: [12, 10, 11, 13], rule: R("קופצים שלוש בכל פעם. תשע ועוד שלוש זה שתים עשרה.", "We jump three each time. Nine plus three is twelve."),
        hint: R("המספר החסר באמצע. מצאו את הקפיצה בהתחלה.", "The missing number is in the middle. Find the jump at the start.") },
      { id: "N7", level: 2, chk: { add: -2 }, seq: [20, 18, 16, 14, "?"], opts: [12, 13, 10, 11], rule: R("יורדים שתיים בכל פעם. ארבע עשרה פחות שתיים זה שתים עשרה.", "We go down two each time. Fourteen minus two is twelve."),
        hint: R("המספרים עולים או יורדים? ובכמה?", "Are the numbers going up or down? By how much?") },
      { id: "N8", level: 3, chk: { adds: [1, 2, 3, 4, 5] }, seq: [1, 2, 4, 7, 11, "?"], opts: [16, 15, 14, 17], rule: R("הקפיצה גדלה בכל פעם: אחד, שתיים, שלוש, ארבע, ואז חמש.", "The jump grows each time: one, two, three, four, then five."),
        hint: R("הקפיצה כאן לא נשארת אותו דבר. בדקו כל קפיצה לבד.", "The jump here does not stay the same. Check each jump on its own.") },
      { id: "N9", level: 3, chk: { mul: 2 }, seq: [1, 2, 4, 8, "?"], opts: [16, 10, 12, 14], rule: R("כל מספר הוא פעמיים המספר שלפניו. פעמיים שמונה זה שש עשרה.", "Each number is double the one before. Double eight is sixteen."),
        hint: R("כמה צריך להוסיף לכל מספר כדי להגיע לבא אחריו?", "How much do you add to each number to reach the next one?") },
      { id: "N10", level: 3, chk: { adds: [3, -1, 3, -1, 3] }, seq: [2, 5, 4, 7, 6, "?"], opts: [9, 8, 5, 10], rule: R("שתי קפיצות מתחלפות: עולים שלוש, ואז יורדים אחד.", "Two jumps take turns: up three, then down one."),
        hint: R("פעם עולים ופעם יורדים. בכמה כל פעם?", "Sometimes up and sometimes down. By how much each time?") }
    ],
    transfer: [
      { id: "TN1", level: 1, type: "error", chk: { add: 2 }, bad: 3, fix: 8, seq: [2, 4, 6, 9, 10, 12],
        prompt: R("מספר אחד בשורה הזאת לא במקום. געו בו.", "One number in this row is out of place. Tap it."),
        what: R("רוב השורה בנויה לפי אותה קפיצה. מספר אחד שובר אותה. מצאו אותו וגעו בו.", "Most of the row follows the same jump. One number breaks it. Find it and tap it."),
        rule: R("קופצים שתיים בכל פעם. אחרי שש היה צריך לבוא שמונה.", "We jump two each time. After six, eight should come.") },
      { id: "TN2", level: 2, type: "samerule", model: [2, 4, 6, 8], rows: [[11, 13, 15, 17], [11, 12, 13, 14], [11, 14, 17, 20]],
        prompt: R("באיזו שורה קופצים באותה קפיצה כמו בשורה למעלה?", "Which row jumps the same way as the row on top?"),
        what: R("למעלה יש שורת מספרים. למטה שלוש שורות אחרות. באחת מהן קופצים בדיוק אותה קפיצה. בחרו אותה.", "There is a row of numbers on top. Below are three other rows. One of them makes exactly the same jump. Pick it."),
        rule: R("למעלה קופצים שתיים. גם כאן: אחת עשרה, שלוש עשרה, חמש עשרה.", "On top we jump two. Here too: eleven, thirteen, fifteen.") },
      { id: "TN3", level: 3, chk: { add: 3 }, seq: ["?", 7, 10, 13, 16], opts: [4, 5, 3, 6],
        prompt: R("הפעם חסר המספר הראשון. איזה מספר הוא?", "This time the first number is missing. Which number is it?"),
        rule: R("קופצים שלוש בכל פעם. שבע פחות שלוש זה ארבע.", "We jump three each time. Seven minus three is four."),
        hint: R("מצאו את הקפיצה, ועכשיו קפצו אחורה.", "Find the jump, and now jump backwards.") }
    ]
  };

  /* ───────── Unit 5 (quantitative): number stories ───────── */
  var b = "ba-b";
  C.units.story = {
    kind: "choice",
    icon: ["ba-b", "ba-b", "go-g"],
    title: R("סיפורי מספרים", "Number stories"),
    strategy: R("מדמיינים את הסיפור: מה היה, ומה השתנה.", "Picture the story: what was there, and what changed."),
    prompt: R("הקשיבו לסיפור ובחרו תשובה.", "Listen to the story and pick an answer."),
    what: R("הקשיבו לסיפור והסתכלו בציור. בחרו מלמטה את התשובה לשאלה.", "Listen to the story and look at the picture. Pick the answer to the question below."),
    hint: R("מה היה בהתחלה? ומה קרה אחר כך: הוסיפו או הורידו?", "What was there at the start? And what happened next: more came or some left?"),
    talk: R("ספרו בקול: איך חישבתם?", "Say it out loud: how did you work it out?"),
    demo: {
      task: { parts: [G(b, 2), "+", G(b, 2)], opts: [4, 3, 2, 5] },
      steps: [
        { t: R("בשער יש שני כדורים. בעטו לתוכו עוד שניים. כמה כדורים יש עכשיו?", "There are two balls in the goal. Two more are kicked in. How many balls are there now?") },
        { t: R("מה היה בהתחלה? שני כדורים.", "What was there at the start? Two balls.") },
        { t: R("מה השתנה? הגיעו עוד שניים.", "What changed? Two more came.") },
        { t: R("סופרים את כולם: אחת, שתיים, שלוש, ארבע.", "Count them all: one, two, three, four."), reveal: true },
        { t: R("זאת הדרך: מדמיינים את הסיפור. מה היה, ומה השתנה.", "That is the way: picture the story. What was there, and what changed."), reveal: true }
      ]
    },
    game: {
      type: "fill",
      title: R("ממלאים את השער", "Fill the goal"),
      wrong: R("עוד לא המספר הנכון. ספרו את הכדורים בשער.", "Not the right number yet. Count the balls in the goal."),
      done: R("בדיוק המספר הנכון!", "Exactly the right number!"),
      check: R("ספרתי, זה מוכן", "I counted, it is ready"),
      rounds: [
        { have: 2, target: 5, intro: R("בשער יש שני כדורים. צריך שיהיו בו חמישה. הוסיפו כדורים.", "There are two balls in the goal. It needs five. Add balls.") },
        { have: 6, target: 4, intro: R("בשער יש שישה כדורים. צריך שיהיו בו רק ארבעה. הוציאו כדורים.", "There are six balls in the goal. It needs only four. Take balls out.") },
        { have: 3, target: 8, intro: R("בשער יש שלושה כדורים. צריך שיהיו בו שמונה. הוסיפו כדורים.", "There are three balls in the goal. It needs eight. Add balls.") }
      ]
    },
    items: [
      { id: "S1", level: 1, parts: [G(b, 3), "+", G(b, 2)], opts: [5, 4, 6, 3],
        prompt: R("במגרש יש שלושה כדורים. הביאו עוד שניים. כמה כדורים יש עכשיו?", "There are three balls on the field. Two more are brought. How many balls are there now?"),
        rule: R("שלושה ועוד שניים זה חמישה.", "Three plus two is five.") },
      { id: "S2", level: 1, parts: [G(b, 4), "−", G(b, 1)], opts: [3, 4, 5, 2],
        prompt: R("בשער יש ארבעה כדורים. הוציאו כדור אחד. כמה נשארו?", "There are four balls in the goal. One is taken out. How many are left?"),
        rule: R("ארבעה פחות אחד זה שלושה.", "Four minus one is three.") },
      { id: "S3", level: 1, opts: [G("pl-r", 5), G("pl-b", 3)],
        prompt: R("באיזו קבוצה יש יותר שחקנים?", "Which team has more players?"),
        what: R("יש כאן שתי קבוצות של שחקנים. געו בקבוצה שיש בה יותר.", "Here are two teams of players. Tap the team that has more."),
        rule: R("בקבוצה האדומה חמישה, ובכחולה שלושה. חמש זה יותר משלוש.", "The red team has five and the blue team has three. Five is more than three."),
        hint: R("ספרו את השחקנים בכל קבוצה.", "Count the players in each team.") },
      { id: "S4", level: 1, parts: [G("pl-r", 2), "+", G("pl-b", 2)], opts: [4, 3, 5, 2],
        prompt: R("שני שחקנים אדומים ושני שחקנים כחולים. כמה שחקנים יש יחד?", "Two red players and two blue players. How many players are there together?"),
        rule: R("שניים ועוד שניים זה ארבעה.", "Two plus two is four.") },
      { id: "S5", level: 2, parts: [G(b, 7), "−", G(b, 3)], opts: [4, 5, 3, 10],
        prompt: R("היו שבעה כדורים. שלושה התגלגלו החוצה. כמה נשארו?", "There were seven balls. Three rolled away. How many are left?"),
        rule: R("שבעה פחות שלושה זה ארבעה.", "Seven minus three is four.") },
      { id: "S6", level: 2, parts: [G("pl-r", 5), G(b, 3)], opts: [2, 3, 8, 5],
        prompt: R("כל שחקן צריך כדור אחד. יש חמישה שחקנים ושלושה כדורים. כמה כדורים חסרים?", "Each player needs one ball. There are five players and three balls. How many balls are missing?"),
        rule: R("שלושה שחקנים מקבלים כדור. לשניים אין, אז חסרים שני כדורים.", "Three players get a ball. Two do not, so two balls are missing."),
        hint: R("תנו לכל שחקן כדור אחד. לכמה שחקנים לא נשאר?", "Give each player one ball. How many players are left without one?") },
      { id: "S7", level: 2, parts: ["pl-r", G(b, 4), "pl-b", "?"], opts: [6, 2, 4, 5],
        prompt: R("השחקן האדום הבקיע ארבעה גולים. השחקן הכחול הבקיע שני גולים יותר ממנו. כמה גולים הבקיע הכחול?", "The red player scored four goals. The blue player scored two more than him. How many goals did the blue player score?"),
        rule: R("שניים יותר מארבעה זה שישה.", "Two more than four is six."),
        hint: R("לכחול יש כמו לאדום, ועוד שניים.", "The blue player has the same as the red one, plus two.") },
      { id: "S8", level: 3, parts: [G(b, 3), "+", "?", "=", G(b, 8)], opts: [5, 11, 4, 6],
        prompt: R("בשער היו שלושה כדורים. בעטו לתוכו עוד כמה, ועכשיו יש בו שמונה. כמה כדורים בעטו?", "There were three balls in the goal. Some more were kicked in, and now there are eight. How many were kicked in?"),
        rule: R("משלושה עד שמונה חסרים חמישה.", "From three up to eight is five more."),
        hint: R("התחילו משלוש וספרו עד שמונה. כמה ספרתם?", "Start at three and count up to eight. How many did you count?") },
      { id: "S9", level: 3, parts: [["pl-r", b, b], ["pl-r", b, b], ["pl-r", b, b]], opts: [6, 5, 3, 8],
        prompt: R("יש שלושה שחקנים. לכל שחקן שני כדורים. כמה כדורים יש בסך הכול?", "There are three players. Each player has two balls. How many balls are there in all?"),
        rule: R("שניים ועוד שניים ועוד שניים זה שישה.", "Two plus two plus two is six."),
        hint: R("ספרו שניים לכל שחקן: שתיים, ארבע…", "Count two for each player: two, four…") },
      { id: "S10", level: 3, parts: [G(b, 8), "go-g", "go-g"], opts: [4, 6, 2, 10],
        prompt: R("שמונה כדורים מתחלקים שווה בשווה בין שני שערים. כמה כדורים יש בכל שער?", "Eight balls are shared equally between two goals. How many balls are in each goal?"),
        rule: R("ארבעה לשער אחד וארבעה לשני. יחד שמונה.", "Four in one goal and four in the other. Eight together."),
        hint: R("שימו כדור אחד בכל שער, שוב ושוב, עד שנגמרים הכדורים.", "Put one ball in each goal, again and again, until the balls run out.") }
    ],
    transfer: [
      { id: "TS1", level: 1, opts: [{ parts: [G(b, 2), "+", G(b, 3)] }, { parts: [G(b, 3), "−", G(b, 2)] }, { parts: [G(b, 2), "+", G(b, 2)] }],
        prompt: R("היו שני כדורים, והגיעו עוד שלושה. איזה ציור מתאים לסיפור?", "There were two balls, and three more came. Which picture fits the story?"),
        what: R("הקשיבו לסיפור. למטה שלושה ציורים. בחרו את הציור שמספר את אותו סיפור.", "Listen to the story. There are three pictures below. Pick the picture that tells the same story."),
        rule: R("שניים, ועוד שלושה. זה הציור עם סימן הפלוס.", "Two, and three more. That is the picture with the plus sign.") },
      { id: "TS2", level: 2, parts: ["?", "+", G(b, 2), "=", G(b, 6)], opts: [4, 8, 2, 6],
        prompt: R("בעטו שני כדורים לשער, ועכשיו יש בו שישה. כמה כדורים היו בו בהתחלה?", "Two balls were kicked into the goal, and now it has six. How many balls were in it at the start?"),
        rule: R("שישה פחות השניים שנוספו זה ארבעה.", "Six minus the two that were added is four."),
        hint: R("חשבו אחורה: הוציאו את שני הכדורים שנוספו.", "Think backwards: take out the two balls that were added.") },
      { id: "TS3", level: 3, parts: [G(b, 5), "+", G(b, 3), "−", G(b, 2)], opts: [6, 8, 10, 4],
        prompt: R("היו חמישה כדורים. הוסיפו שלושה, ואחר כך הוציאו שניים. כמה כדורים יש עכשיו?", "There were five balls. Three were added, and then two were taken out. How many balls are there now?"),
        rule: R("חמישה ועוד שלושה זה שמונה. שמונה פחות שניים זה שישה.", "Five plus three is eight. Eight minus two is six."),
        hint: R("עשו צעד אחד בכל פעם. קודם מוסיפים, ואחר כך מורידים.", "Take one step at a time. First add, then take away.") }
    ]
  };

  /* ───────── Unit 6 (logic): ordering ───────── */
  var r = "pl-r", bl = "pl-b", g = "pl-g", y = "pl-y", p = "pl-p";
  C.units.order = {
    kind: "choice",
    icon: [r, bl, g],
    title: R("מי ראשון?", "Who is first?"),
    strategy: R("מסדרים את כולם בשורה בראש, לפי הרמזים.", "Line everyone up in your head, using the clues."),
    prompt: R("הקשיבו לרמזים ובחרו תשובה.", "Listen to the clues and pick an answer."),
    what: R("הקשיבו לרמזים על השחקנים. אחר כך געו בשחקן שעונה על השאלה.", "Listen to the clues about the players. Then tap the player who answers the question."),
    hint: R("ציירו בראש שורה. מי עומד לפני מי?", "Draw a line in your head. Who stands before whom?"),
    talk: R("ספרו בקול: באיזה סדר הם עומדים?", "Say it out loud: in what order do they stand?"),
    demo: {
      task: { opts: [g, y, p] },
      steps: [
        { t: R("הירוק מהיר מהצהוב. הצהוב מהיר מהסגול. מי הכי מהיר?", "Green is faster than yellow. Yellow is faster than purple. Who is the fastest?") },
        { t: R("נסדר אותם בשורה. הירוק לפני הצהוב.", "Let's line them up. Green goes before yellow."), parts: [{ row: [g, y] }] },
        { t: R("הצהוב לפני הסגול. אז השורה היא: ירוק, צהוב, סגול.", "Yellow goes before purple. So the line is: green, yellow, purple."), parts: [{ row: [g, y, p] }] },
        { t: R("הירוק ראשון בשורה. הוא הכי מהיר.", "Green is first in line. He is the fastest."), parts: [{ row: [g, y, p] }], reveal: true },
        { t: R("זאת הדרך: מסדרים את כולם בשורה בראש, לפי הרמזים.", "That is the way: line everyone up in your head, using the clues."), parts: [{ row: [g, y, p] }], reveal: true }
      ]
    },
    game: {
      type: "podium",
      title: R("מסדרים את השורה", "Line them up"),
      wrong: R("הסדר לא מתאים לרמזים. הקשיבו שוב ונסו מחדש.", "The order does not match the clues. Listen again and try once more."),
      done: R("השורה מסודרת בדיוק לפי הרמזים!", "The line matches the clues exactly!"),
      rounds: [
        { intro: R("האדום מהיר מהכחול. געו קודם במהיר, ואחר כך באיטי.", "Red is faster than blue. Tap the fast one first, then the slow one."), tokens: [bl, r], order: [r, bl] },
        { intro: R("הירוק מהיר מהאדום. האדום מהיר מהכחול. געו בשחקנים מהמהיר ביותר עד האיטי ביותר.", "Green is faster than red. Red is faster than blue. Tap the players from fastest to slowest."), tokens: [r, bl, g], order: [g, r, bl] },
        { intro: R("הצהוב אחרי הכחול. הירוק לפני הכחול. האדום אחרון. געו בשחקנים מהראשון עד האחרון.", "Yellow is after blue. Green is before blue. Red is last. Tap the players from first to last."), tokens: [y, r, bl, g], order: [g, bl, y, r] }
      ]
    },
    items: [
      { id: "O1", level: 1, opts: [bl, r],
        prompt: R("האדום הגיע לפני הכחול. מי הגיע אחרון?", "Red arrived before blue. Who arrived last?"),
        rule: R("האדום הגיע לפני, אז הכחול אחרון.", "Red came before, so blue is last.") },
      { id: "O2", level: 1, opts: [r, bl, g],
        prompt: R("האדום מהיר מהכחול. הכחול מהיר מהירוק. מי הכי מהיר?", "Red is faster than blue. Blue is faster than green. Who is the fastest?"),
        rule: R("הסדר הוא אדום, כחול, ירוק. האדום הכי מהיר.", "The order is red, blue, green. Red is the fastest.") },
      { id: "O3", level: 1, opts: [r, p, y],
        prompt: R("הצהוב הבקיע יותר גולים מהסגול. הסגול הבקיע יותר מהאדום. מי הבקיע הכי מעט?", "Yellow scored more goals than purple. Purple scored more than red. Who scored the fewest?"),
        rule: R("הסדר הוא צהוב, סגול, אדום. האדום הבקיע הכי מעט.", "The order is yellow, purple, red. Red scored the fewest.") },
      { id: "O4", level: 2, opts: [bl, r, g],
        prompt: R("הכחול מהיר מהירוק. האדום מהיר מהכחול. מי באמצע?", "Blue is faster than green. Red is faster than blue. Who is in the middle?"),
        rule: R("הסדר הוא אדום, כחול, ירוק. הכחול באמצע.", "The order is red, blue, green. Blue is in the middle.") },
      { id: "O5", level: 2, opts: [g, bl, r],
        prompt: R("האדום גבוה מהכחול. הירוק נמוך מהכחול. מי הכי נמוך?", "Red is taller than blue. Green is shorter than blue. Who is the shortest?"),
        rule: R("האדום הכי גבוה, אחריו הכחול, והירוק הכי נמוך.", "Red is the tallest, then blue, and green is the shortest."),
        hint: R("שימו לב: רמז אחד אומר גבוה, והשני אומר נמוך.", "Notice: one clue says taller and the other says shorter.") },
      { id: "O6", level: 2, opts: [bl, "gk-y", r],
        prompt: R("השוער עומד בין השחקן האדום לשחקן הכחול. האדום ראשון בשורה. מי אחרון?", "The goalkeeper stands between the red player and the blue player. Red is first in line. Who is last?"),
        rule: R("האדום ראשון, השוער באמצע, והכחול אחרון.", "Red is first, the goalkeeper is in the middle, and blue is last.") },
      { id: "O7", level: 2, opts: [bl, r, g, y],
        prompt: R("האדום לפני הכחול. הכחול לפני הירוק. הירוק לפני הצהוב. מי השני בשורה?", "Red is before blue. Blue is before green. Green is before yellow. Who is second in line?"),
        rule: R("הסדר הוא אדום, כחול, ירוק, צהוב. הכחול שני.", "The order is red, blue, green, yellow. Blue is second.") },
      { id: "O8", level: 3, opts: [g, r, bl, y],
        prompt: R("האדום מהיר מהכחול. הירוק מהיר מהאדום. הצהוב איטי מהכחול. מי הכי מהיר?", "Red is faster than blue. Green is faster than red. Yellow is slower than blue. Who is the fastest?"),
        rule: R("הסדר הוא ירוק, אדום, כחול, צהוב. הירוק הכי מהיר.", "The order is green, red, blue, yellow. Green is the fastest.") },
      { id: "O9", level: 3, opts: [g, bl, r],
        prompt: R("יש שלושה שחקנים בשורה. הכחול לא ראשון ולא אחרון. האדום אחרי הכחול. מי ראשון?", "Three players stand in a line. Blue is not first and not last. Red is after blue. Who is first?"),
        rule: R("הכחול באמצע, האדום אחריו, אז הירוק ראשון.", "Blue is in the middle, red is after him, so green is first."),
        hint: R("אם הכחול לא ראשון ולא אחרון, איפה הוא עומד?", "If blue is not first and not last, where does he stand?") },
      { id: "O10", level: 3, opts: [bl, r, g, y],
        prompt: R("האדום גבוה מהכחול. הכחול גבוה מהירוק. הצהוב גבוה מהאדום. מי השלישי בגובה?", "Red is taller than blue. Blue is taller than green. Yellow is taller than red. Who is third tallest?"),
        rule: R("הסדר הוא צהוב, אדום, כחול, ירוק. הכחול שלישי.", "The order is yellow, red, blue, green. Blue is third.") }
    ],
    transfer: [
      { id: "TO1", level: 1, opts: [{ row: [r, bl, g] }, { row: [g, bl, r] }, { row: [bl, r, g] }],
        prompt: R("האדום מהיר מהכחול. הכחול מהיר מהירוק. איזו שורה מסודרת מהמהיר עד האיטי?", "Red is faster than blue. Blue is faster than green. Which line goes from fastest to slowest?"),
        what: R("הקשיבו לרמזים. למטה שלוש שורות של שחקנים. בחרו את השורה שמסודרת נכון.", "Listen to the clues. Below are three lines of players. Pick the line that is in the right order."),
        rule: R("המהיר ביותר אדום, אחריו כחול, ואחרון ירוק.", "The fastest is red, then blue, and green is last.") },
      { id: "TO2", level: 2, opts: ["tr-g", "ci-b", "st-y"],
        prompt: R("הכוכב כבד מהעיגול. העיגול כבד מהמשולש. מי הכי קל?", "The star is heavier than the circle. The circle is heavier than the triangle. Which is the lightest?"),
        what: R("הקשיבו לרמזים על הצורות. אחר כך געו בצורה שעונה על השאלה.", "Listen to the clues about the shapes. Then tap the shape that answers the question."),
        rule: R("הסדר הוא כוכב, עיגול, משולש. המשולש הכי קל.", "The order is star, circle, triangle. The triangle is the lightest.") },
      { id: "TO3", level: 3, opts: [{ row: [g, y, r, bl] }, { row: [g, r, y, bl] }, { row: [y, g, r, bl] }, { row: [bl, g, y, r] }],
        prompt: R("הירוק לפני האדום. הצהוב עומד בין הירוק לאדום. הכחול אחרון. איזו שורה נכונה?", "Green is before red. Yellow stands between green and red. Blue is last. Which line is right?"),
        what: R("הקשיבו לרמזים. למטה ארבע שורות של שחקנים. בחרו את השורה שמתאימה לכל הרמזים.", "Listen to the clues. Below are four lines of players. Pick the line that fits all the clues."),
        rule: R("ירוק, אחריו צהוב, אחריו אדום, והכחול אחרון.", "Green, then yellow, then red, and blue is last.") }
    ]
  };

  /* ───────── Unit 7 (logic): clues and elimination ───────── */
  C.units.clues = {
    kind: "choice",
    icon: ["ci-r", "sq-b", "?"],
    title: R("מי אני?", "Who am I?"),
    strategy: R("מוחקים את מי שלא מתאים לרמז, עד שנשאר אחד.", "Cross out whoever does not fit the clue, until one is left."),
    prompt: R("הקשיבו לרמזים ובחרו תשובה.", "Listen to the clues and pick an answer."),
    what: R("הקשיבו לרמזים. געו בצורה שמתאימה לכל הרמזים.", "Listen to the clues. Tap the shape that fits all the clues."),
    hint: R("עברו על הצורות אחת אחת. מי לא מתאימה לרמז הראשון?", "Go over the shapes one by one. Which ones do not fit the first clue?"),
    talk: R("ספרו בקול: את מי מחקתם?", "Say it out loud: who did you cross out?"),
    demo: {
      task: { opts: ["sq-b", "ci-b", "sq-r", "ci-y"] },
      steps: [
        { t: R("אני לא עגול. אני כחול. מי אני?", "I am not round. I am blue. Who am I?") },
        { t: R("רמז ראשון: לא עגול. מוחקים את שני העיגולים.", "First clue: not round. We cross out the two circles."), out: ["ci-b", "ci-y"] },
        { t: R("רמז שני: כחול. מוחקים את הריבוע האדום.", "Second clue: blue. We cross out the red square."), out: ["ci-b", "ci-y", "sq-r"] },
        { t: R("נשאר רק הריבוע הכחול.", "Only the blue square is left."), out: ["ci-b", "ci-y", "sq-r"], reveal: true },
        { t: R("זאת הדרך: מוחקים את מי שלא מתאים לרמז, עד שנשאר אחד.", "That is the way: cross out whoever does not fit the clue, until one is left."), out: ["ci-b", "ci-y", "sq-r"], reveal: true }
      ]
    },
    game: {
      type: "sort",
      title: R("מתאים או לא מתאים?", "Fits or does not fit?"),
      wrong: R("בדקו שוב את הרמז. הצורה הזאת שייכת לשער השני.", "Check the clue again. That shape belongs in the other goal."),
      done: R("כל הצורות בשער הנכון!", "Every shape is in the right goal!"),
      rounds: [
        { intro: R("הרמז הוא: אני שחקן. מיינו: מי מתאים לרמז, ומי לא.", "The clue is: I am a player. Sort them: who fits the clue, and who does not."), is: { s: "pl" }, yes: R("מתאים", "Fits"), no: R("לא מתאים", "Does not fit"), tokens: ["pl-r", "ba-b", "pl-g", "go-y", "ci-r", "pl-b"] },
        { intro: R("הרמז הוא: אני ריק. מיינו: מי מתאים לרמז, ומי לא.", "The clue is: I am empty. Sort them: who fits the clue, and who does not."), is: { f: "o" }, yes: R("מתאים", "Fits"), no: R("לא מתאים", "Does not fit"), tokens: ["ci-r-o", "sq-b", "tr-g-o", "st-y", "di-p-o", "ci-g"] },
        { intro: R("הפעם שני רמזים: אני אדום, וגם אני גדול. מיינו: מי מתאים לשני הרמזים, ומי לא.", "This time two clues: I am red, and I am big. Sort them: who fits both clues, and who does not."), is: { c: "r", z: "l" }, yes: R("מתאים", "Fits"), no: R("לא מתאים", "Does not fit"), tokens: ["ci-r-f-l", "ci-r-f-s", "sq-b-f-l", "pl-r-f-l", "ba-r-f-s", "tr-g-f-s"] }
      ]
    },
    items: [
      { id: "K1", level: 1, opts: ["ci-r", "ci-b", "sq-r", "tr-y"],
        prompt: R("אני עגול. אני אדום. מי אני?", "I am round. I am red. Who am I?"),
        rule: R("רק העיגול האדום גם עגול וגם אדום.", "Only the red circle is both round and red.") },
      { id: "K2", level: 1, opts: ["go-g", "ba-r", "ba-b", "ba-y"],
        prompt: R("אני לא כדור. מי אני?", "I am not a ball. Who am I?"),
        rule: R("שלושה מהם כדורים. רק השער הוא לא כדור.", "Three of them are balls. Only the goal is not a ball.") },
      { id: "K3", level: 1, opts: ["tr-b", "sq-b", "tr-r", "ci-g"],
        prompt: R("אני כחול. אני לא ריבוע. מי אני?", "I am blue. I am not a square. Who am I?"),
        rule: R("יש שתי צורות כחולות. אחת ריבוע, אז נשאר המשולש הכחול.", "Two shapes are blue. One is a square, so the blue triangle is left.") },
      { id: "K4", level: 1, opts: ["pl-g", "pl-r", "ba-g", "go-g"],
        prompt: R("אני שחקן. החולצה שלי ירוקה. מי אני?", "I am a player. My shirt is green. Who am I?"),
        rule: R("יש שני שחקנים, ורק לאחד חולצה ירוקה.", "There are two players, and only one has a green shirt.") },
      { id: "K5", level: 2, opts: ["sq-b-f-l", "sq-b-f-s", "ci-b-f-l", "sq-r-f-l"],
        prompt: R("אני לא אדום. אני לא עגול. אני גדול. מי אני?", "I am not red. I am not round. I am big. Who am I?"),
        rule: R("מוחקים את האדום, את העגול ואת הקטן. נשאר הריבוע הכחול הגדול.", "Cross out the red one, the round one and the small one. The big blue square is left.") },
      { id: "K6", level: 2, opts: ["pl-b", "pl-r-f-s", "pl-r-f-l", "pl-r-f-m"],
        prompt: R("כל השחקנים בקבוצה שלי לובשים אדום. מי לא בקבוצה שלי?", "All the players on my team wear red. Who is not on my team?"),
        rule: R("השחקן הכחול לא לובש אדום, אז הוא לא בקבוצה.", "The blue player does not wear red, so he is not on the team."),
        hint: R("הגודל לא חשוב כאן. מה אמר הרמז?", "Size does not matter here. What did the clue say?") },
      { id: "K7", level: 2, opts: ["st-y", "st-b", "ci-y", "sq-y"],
        prompt: R("כל הכוכבים אצלנו צהובים. אני כוכב. מי אני?", "All our stars are yellow. I am a star. Who am I?"),
        rule: R("אני כוכב, וכל הכוכבים צהובים. אז אני הכוכב הצהוב.", "I am a star, and all the stars are yellow. So I am the yellow star.") },
      { id: "K8", level: 3, opts: ["ba-b-f-m", "ba-b-f-s", "ba-b-f-l"],
        prompt: R("אני לא הכי גדול, ולא הכי קטן. מי אני?", "I am not the biggest, and not the smallest. Who am I?"),
        rule: R("מוחקים את הגדול ואת הקטן. נשאר הכדור הבינוני.", "Cross out the big one and the small one. The middle ball is left.") },
      { id: "K9", level: 3, opts: ["ci-r", "ci-r-o", "tr-r", "ci-g"],
        prompt: R("אני לא ריק. אני לא משולש. אני לא ירוק. מי אני?", "I am not empty. I am not a triangle. I am not green. Who am I?"),
        rule: R("מוחקים את הריק, את המשולש ואת הירוק. נשאר העיגול האדום המלא.", "Cross out the empty one, the triangle and the green one. The full red circle is left.") },
      { id: "K10", level: 3, opts: ["ba-r", "gk-r", "ba-y", "pl-r"],
        prompt: R("אני שוער או כדור. אני לא צהוב. אני לא שוער. מי אני?", "I am a goalkeeper or a ball. I am not yellow. I am not a goalkeeper. Who am I?"),
        rule: R("לא שוער, אז אני כדור. לא צהוב, אז אני הכדור האדום.", "Not a goalkeeper, so I am a ball. Not yellow, so I am the red ball.") }
    ],
    transfer: [
      { id: "TK1", level: 1, opts: ["sq-b", "sq-r", "ci-r", "tr-r"],
        prompt: R("הרמז הוא: אני אדום. שלוש צורות מתאימות לרמז. מי לא מתאימה?", "The clue is: I am red. Three shapes fit the clue. Which one does not?"),
        what: R("הקשיבו לרמז. שלוש מהצורות מתאימות לו. געו בצורה היחידה שלא מתאימה.", "Listen to the clue. Three of the shapes fit it. Tap the only shape that does not."),
        rule: R("הריבוע הכחול לא אדום, אז הוא לא מתאים לרמז.", "The blue square is not red, so it does not fit the clue.") },
      { id: "TK2", level: 2, parts: ["ci-r", "sq-b", "tr-g", "st-r", "di-y"], opts: [3, 2, 4, 5],
        prompt: R("הרמז הוא: אני לא אדום. כמה מהצורות למעלה עדיין יכולות להיות אני?", "The clue is: I am not red. How many of the shapes on top could still be me?"),
        what: R("הקשיבו לרמז. מחקו בראש את הצורות שלא מתאימות, וספרו כמה נשארו.", "Listen to the clue. Cross out in your head the shapes that do not fit, and count how many are left."),
        rule: R("מוחקים את שתי האדומות. נשארות שלוש צורות.", "Cross out the two red ones. Three shapes are left.") },
      { id: "TK3", level: 3, parts: ["ba-r-f-l", "pl-b-f-l", "go-g-f-s", "gk-y-f-l", "ba-b-f-s"], opts: [2, 3, 1, 4],
        prompt: R("הרמזים הם: אני גדול, ואני לא כדור. כמה מהצורות למעלה עדיין יכולות להיות אני?", "The clues are: I am big, and I am not a ball. How many of the shapes on top could still be me?"),
        what: R("הקשיבו לרמזים. מחקו בראש את הצורות שלא מתאימות, וספרו כמה נשארו.", "Listen to the clues. Cross out in your head the shapes that do not fit, and count how many are left."),
        rule: R("גדולים ולא כדורים: השחקן והשוער. נשארו שניים.", "Big and not balls: the player and the goalkeeper. Two are left.") }
    ]
  };

  /* ───────── open all three domains ───────── */
  C.domains = [
    { id: "patterns", title: R("דפוסים וחשיבה חזותית", "Patterns and visual thinking"), units: ["repeat", "change", "odd"] },
    { id: "quant", title: R("חשיבה כמותית", "Quantitative thinking"), units: ["nums", "story"] },
    { id: "logic", title: R("היסק לוגי", "Logical reasoning"), units: ["order", "clues"] }
  ];
})();
