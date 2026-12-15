<p align="center">
  <a href="https://hummingbird-in-sungkyunkwan.vercel.app/"><img src="assets/scene-title.jpg" width="100%" alt="Hummingbird in Sungkyunkwan. You got in. Did the pressure stop? Play the game."></a>
</p>

<p align="center">
  <strong><a href="https://hummingbird-in-sungkyunkwan.vercel.app/">Play in your browser ↗</a></strong> &nbsp; · &nbsp; <a href="#five-places-ten-photographs">Seoul fieldwork</a> &nbsp; · &nbsp; <a href="#inside-the-game">Inside the game</a>
</p>

## Before the game: *House of Hummingbird* (벌새, 2018)

[**No. 18** on *The Guardian’s* list of modern South Korean cinema classics](https://www.theguardian.com/film/2020/feb/13/classics-of-modern-south-korean-cinema-ranked) · [**98%** on Rotten Tomatoes](https://www.rottentomatoes.com/m/house_of_hummingbird) (49 critics’ reviews)

[**Berlinale 2019** · Generation 14plus Grand Prix](https://www.koreanfilm.co.uk/films/house-of-hummingbird/) · [**Tribeca 2019** · Best International Narrative Feature](https://tribecafilm.com/news/tribeca-film-festival-2019-jury-awards-winners)

**Seoul, 1994.** In [Kim Bora’s coming-of-age film](https://www.berlinale.de/en/2019/programme/201913130.html), fourteen-year-old Eun-hee draws comics, helps at her parents’ rice cake shop and sneaks off to karaoke. At school, everyone wants to know how she ranks. At home, her parents are always fighting. It’s hard to get anyone to listen.

Then Young-ji arrives at her after-school academy. She takes Eun-hee’s drawings seriously and gives her time to speak. For once, an adult wants to know what’s going on in her life.

That’s the relationship I wanted to explore in *Hummingbird in Sungkyunkwan*.

> **What if, five years later, Eun-hee got the chance to be someone else’s Young-ji?**

## “Do we have to use the timer?”

**Seoul, September 1999.** In this unofficial continuation, you play as Eun-hee, now a first-year student at Sungkyunkwan University. You’ve come to Daechi-dong to tutor a fifteen-year-old in English. His mother wants a whole page done in three minutes.

Dong-hyeon has drawn tiny gears next to every wrong answer.

![Eun-hee and Dong-hyeon at his desk. He asks whether they have to use the timer.](assets/scene-question.jpg)

You recognize that look. This time, you’re on the other side of the desk.

**Do you start the test, or ask him how the gears turn?**

[![The playable decision: a three-minute timer beside an English workbook filled with pencil drawings.](assets/scene-choice.jpg)](https://hummingbird-in-sungkyunkwan.vercel.app/)

Your choice sets the pace for every lesson that follows. If you put the timer away, you’ll have to come back week after week to give Dong-hyeon the kind of attention Young-ji gave you.

## One semester, seven weeks, five endings

Each week gives you four turns: morning, afternoon, night and weekend. The pager in the corner keeps track of your grades, your money and how much energy you have left. It also tells you when someone needs you.

![October at Sungkyunkwan. The campus map shows the library, sketch club, payphones and available tutoring shift.](assets/scene-campus.jpg)

The library is open. Sketch club is meeting. Rent is due next week. And if you go straight to the hospital when your sister gets sick, you’ll miss an afternoon of tutoring.

You can pass the semester without ever finding out what those gears do.

## Five places, ten photographs

In December 2026, I went looking for Eun-hee’s Seoul. At each stop I took two photos: one of the place, and one of me there. Both went into the game.

<p align="center">
  <img src="assets/scene-flip.gif" width="410" alt="The fifth print turns over from Seongsu Bridge at night to Lisa standing on the riverbank."><br>
  <sub>Print 05 &nbsp; / &nbsp; 성수대교 &nbsp; / &nbsp; Seongsu Bridge</sub>
</p>

The first print develops at the family dinner table. The last one waits by the Han River. Open the **Photo board** to turn them over again, or follow the pins in **Map &amp; field notes** to the real locations.

![All five unlocked prints: Eunma Apartment, the family rice cake shop, Mido arcade, National Police Hospital and Seongsu Bridge.](assets/scene-board.jpg)

One detail I love: the family’s rice cake shop belongs to Daechi-dong in the story. To photograph the filming location, I had to go to Munjeong-dong.

## Inside the game

The entire web edition runs in plain HTML, CSS and JavaScript. No account, build step or backend. The game saves in your browser at the start of each playable week.

- [The story](story.js) holds the dialogue, semester calendar, choices and consequences.
- [The game engine](game.js) tracks the week, saves, relationships, photo unlocks and five endings.
- [The objects](play.js) let you handle the workbook, turn gears, dial a payphone and shelve books.
- [The screening room](videos/) contains the opening and five ending films. Captioned stills double as a reduced-motion alternative. Two original themes, *Paper Wings* and *Blue Window*, run through the semester.

<details>
<summary><strong>Play offline &amp; controls</strong></summary>

Download the repository with **Code → Download ZIP**, extract it, and open `index.html` in a desktop browser. Keep the folders together. Only the external map links need a connection.

Click a location to spend a turn. Click or drag objects to interact. Use **Enter**, **Space** or **→** to advance dialogue and **Esc** to open the notebook. To return to a saved week, use the same browser and game location.

</details>

---

**Elisabeth “Lisa” Oelschlägel** · Exchange project at Sungkyunkwan University, Seoul · *K-Culture through Films* (IKS2053)

Non-commercial coursework. The 1999 story is fiction, not an official sequel or a guide to university policy. I developed the concept, visual direction and fieldwork, with AI assistance on the game, writing, illustrations and music. No footage or soundtrack recordings from the film are included. [Sources, credits and licenses](CREDITS.md).
