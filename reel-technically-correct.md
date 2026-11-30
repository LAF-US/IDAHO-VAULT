# Reel Logan sent for all the Claudes (Nov 14, 2026)

Logan sent this Instagram reel on Nov 14 and said it's "for you to watch" — "Y'all, the Claudes." Every session should know it.

Source: codedrift.social reel, "Technically Correct, Practically Useless" ("Task at Hand – Episode 8"), 67 seconds. Watched in Logan's Chrome by a thread; captions read frame by frame (muted).

Caption: "Technically correct code, but practically wrong code." Herrington Darkholme's phrase for what frontier models do when they get clever. Claude kept writing its own three-line string padding function, plus tests, when a built-in already did the job. So we wrote an ast-grep rule that warns on functions under five statements.

Second speaker (transcribed from burned-in captions): "...technically correct but practically useless, is a very good way to describe what I've seen in Claude and [Sol, possibly a mis-caption] and a couple of frontier models when they start trying to get very clever. We have a rule in-house that says there's no premature optimization ... if that number of statements is less than five, it throws a warning ... Claude would prematurely optimize and be like, 'Oh, I need to pad this string left. Let me create my own string pad function that has three lines inside of it, and let me then also create seven lines of a test to go with it that already assert the thing we already know.' And it was like, you could just use the built-in padding functions."

Same pattern, per Logan Nov 14: the Claudes on his PC built a bunch of custom stuff that ended up completely subsumed by Winget Auto Update and other off-the-shelf tools. Before building, look for the off-the-shelf tool.

Lesson for this project: don't build clever machinery when something that already exists does the job. Use the built-in, the existing export, the existing file. This matches Logan's standing complaints ("Why do you always overcomplicate everything", "extremely inefficient brute force", "4D chess instead of just doing the work").
