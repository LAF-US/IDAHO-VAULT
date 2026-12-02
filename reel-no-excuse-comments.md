# Why we banned 99% of code comments

Source: https://www.instagram.com/reel/DgGfIhmk316/
Instagram reel posted Nov 23, 2026 by Better AI Engineer (@betteraiengineer), about 50 seconds. A clip from Lauren Tan's talk "All Code Is Slop (Except Mine)" at AI Engineer Code Summit (presented by Google DeepMind). Logan sent it Nov 25. Watched muted; captions read from frames, audio not heard.

Caption: "Agents will write a comment justifying a quick fix instead of actually fixing it. Then that comment sits there forever as the excuse nobody checks." It says that on Tan's team, timers spread everywhere and app performance tanked, while comments explaining why it was "fine" piled up and nobody read them. The agents used those comments as an escape hatch, and humans skipped them anyway. Comments can't be enforced, so telling the next agent not to repeat a mistake never sticks. It ends by asking viewers for the worst excuse-comment they've seen.

On screen: Tan on stage, captioned "Lauren Tan / Principal Engineer" with a SpaceX logo. Headline throughout: "Why we banned 99% of code comments." Three slides:
1. "stop agents from writing unsolicited markdown": a robot saying "I made it up" while a person asks "Source?"
2. "quick fixes considered harmful": a timeline. Sep 9, an agent adds a setTimeout with the comment "release later, in case it comes back"; the slide says it "fixes a flicker," and the agent's note says "it would be a larger change." Oct 3, that code has been copied into a shared module. Oct 17, the count has reached 183 timers.
3. "comments are liabilities": a bar chart dropping from 65,824 comments on Jul 31 to 1,227 "today." A footnote points to a "/no-comments" command in a Cursor plugins repo.
