<p align="center">
  <a href="https://hummingbird-in-sungkyunkwan.vercel.app/"><img src="assets/scene-title.jpg" width="100%" alt="Hummingbird in Sungkyunkwan. You got in. Did the pressure stop? Play the game."></a>
</p>

<p align="center">
  <strong><a href="https://hummingbird-in-sungkyunkwan.vercel.app/">Play in your browser ↗</a></strong> &nbsp; · &nbsp; <a href="#five-places-ten-photographs">Seoul fieldwork</a> &nbsp; · &nbsp; <a href="#inside-the-game">Inside the game</a>
</p>

## Before the game: *House of Hummingbird* (벌새, 2018)

[**No. 18** · *The Guardian’s* modern South Korean cinema classics](https://www.theguardian.com/film/2020/feb/13/classics-of-modern-south-korean-cinema-ranked) · [**98%** on Rotten Tomatoes](https://www.rottentomatoes.com/m/house_of_hummingbird)

[**Berlinale 2019** · Generation 14plus Grand Prix](https://www.koreanfilm.co.uk/films/house-of-hummingbird/) · [**Tribeca 2019** · Best International Narrative Feature](https://tribecafilm.com/news/tribeca-film-festival-2019-jury-awards-winners)

**Seoul, 1994.** In [Kim Bora’s film](https://www.berlinale.de/en/2019/programme/201913130.html), fourteen-year-old Eun-hee feels invisible at home and judged by her grades at school. Then Young-ji, her new teacher, takes an interest in her comics and listens.

> **Five years later, can Eun-hee be someone else’s Young-ji?**

## “Do we have to use the timer?”

**Seoul, 1999.** You’re Eun-hee, a first-year student at Sungkyunkwan University. You tutor fifteen-year-old Dong-hyeon in Daechi-dong. His mother wants a page of English exercises done in three minutes.

Dong-hyeon has drawn tiny gears next to every wrong answer.

![Eun-hee and Dong-hyeon at his desk. He asks whether they have to use the timer.](assets/scene-question.jpg)

Now you’re on the other side of the desk.

**Do you start the test, or ask him how the gears turn?**

[![The playable decision: a three-minute timer beside an English workbook filled with pencil drawings.](assets/scene-choice.jpg)](https://hummingbird-in-sungkyunkwan.vercel.app/)

Your choice shapes every lesson that follows.

## One semester, seven weeks, five endings

Each week gives you four turns: morning, afternoon, night and weekend. The pager in the corner keeps track of your grades, your money and how much energy you have left. It also tells you when someone needs you.

![October at Sungkyunkwan. The campus map shows the library, sketch club, payphones and available tutoring shift.](assets/scene-campus.jpg)

The library is open. Sketch club is meeting. Rent is due next week. And if you go straight to the hospital when your sister gets sick, you’ll miss an afternoon of tutoring.

You can pass the semester without ever finding out what those gears do.

## Same campus, 27 years apart

In 1999, Eun-hee sketches the ginkgo trees outside Myeongnyundang. In fall 2026, I spent my exchange semester on that same Seoul campus. That’s what makes the map and photo cards so personal to me.

Eun-hee majors in Confucian and Oriental Studies. I took *Learning and Experiencing Confucian Culture*, where we practiced calligraphy and took part in a tea ceremony.

SKKU isn’t one of Korea’s “Big Three” (SKY), but it was Eun-hee’s first choice. In the 2027 *Times Higher Education* rankings, it placed [No. 1 among South Korea’s private universities](https://eng.skku.edu/skku/campus/skk_comm/press.do?article.offset=10&articleLimit=10&articleNo=140225&mode=view).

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
