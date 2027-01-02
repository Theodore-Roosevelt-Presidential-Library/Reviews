/*!
 * Theodore Roosevelt Presidential Library — visitor quotes widget
 * Generated 2027-01-02 by collector/pullquotes.py. Do not edit site/embed.js by hand.
 *
 *   <div data-trpl-quotes data-layout="banner"></div>
 *   <script src="https://reviews.labs.trlibrary.com/embed.js" async></script>
 *
 * Options, all optional, set as data- attributes on the container:
 *   data-layout   banner | card | wall | inline      (default banner)
 *   data-theme    auto | light | dark                (default auto) — names the BACKGROUND:
 *                 "dark" = dark block, white text. If that reads backwards to you, use:
 *   data-text     white | dark                       — names the TEXT. Wins over data-theme.
 *   data-accent   any CSS colour                     (default TRPL red)
 *   data-count    how many to show in wall layout    (default 3)
 *   data-interval seconds between rotations, 0 = off (default 8)
 *   data-align    left | center                      (default center for banner)
 *   data-height   fixed | auto                       (default fixed — no layout shift)
 *   data-topic    outdoors | exhibits | families ... — lead with quotes about this subject.
 *                 Names come from config.json > pullquotes.topics, or use a raw theme name.
 *                 Ranks rather than filters, so a block never renders empty.
 *
 * Design notes worth keeping:
 *
 * Everything renders inside a shadow root. The host site is Drupal with Bootstrap, whose
 * global styles would otherwise reach in and restyle a blockquote; nothing here inherits
 * except the font stack and the resolved text colour, both deliberately.
 *
 * The widget reads its own computed background and picks light or dark text from the
 * luminance it finds. "Any colour block including white" means the block can't assume one.
 * Transparent backgrounds walk up the tree until something opaque is found.
 *
 * Rotation stops when the widget is off screen, when the tab is hidden, when a pointer is
 * over it, and when the visitor has asked for reduced motion. A quote block that keeps
 * animating behind a scrolled-past viewport is wasted battery and, for some readers,
 * genuinely unpleasant.
 */
(function () {
  "use strict";

  var QUOTES = [{"quote":"You feel leaving like you personally know Teddy Roosevelt and feel proud that he was our president and leader, even for a short time.","draw":"personal connection","author":"Shannon K.","source":"google","date":"2027-01-01","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xjd05tZFJXVjh5VFZkZmRVaFJVMHBqWkcxaGJHYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlcwNmdRWV8yTVdfdUhRU0pjZG1hbGc%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"It is Beautiful with so many things from TR with stories of explanations.","draw":"interpretation","author":"Roger J.","source":"google","date":"2026-12-29","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2tSR2NrRlNORFEwYW1ReVFsQk5ObkJDVW1GUlVVRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkRGckFSNDQ0amQyQlBNNnBCUmFRUUE%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"Excellent interactive information on arguably the most interesting president in the US.","draw":"interactive exhibits","author":"Home D.","source":"google","date":"2026-12-27","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21OdFNHRmhURFo0Y3pCdmRuVlFVRTlpWDJscVdtYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmNtSGFhTDZ4czBvdnVQUE9iX2lqWmc%7C%7C?hl=en-US","themes":["interactive_exhibits"]},{"quote":"Very informative and great interactive components for visitors.","draw":"interactive exhibits","author":"Jason T.","source":"google","date":"2026-12-25","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25reFVucDRRMUppU3psbVdXWnlXbmRQVTFkek5WRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnkxUnp4Q1JiSzlmWWZyWndPU1dzNVE%7C%7C?hl=en-US","themes":["interactive_exhibits"]},{"quote":"The interaction with history and the Roosevelt experience makes it a fantastic experience and something you will not forget.","draw":"interactive exhibits","author":"Syd F.","source":"tripadvisor","date":"2026-12-25","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1089963974-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits"]},{"quote":"We had 3 adults and two boys ages 11 and 14 and everyone had a great time interacting with the exhibits, finding the hidden animals, taking pictures and we had great discussions about what we had learned.","draw":"kids stayed engaged","author":"Kristi S.","source":"google","date":"2026-12-22","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xSMGF6QlVkSHBsWHkxNWRHZG5abTQ0ZGtWTFlsRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlR0azBUdHplXy15dGdnZm44dkVLYlE%7C%7C?hl=en-US","themes":["interactive_exhibits","families"]},{"quote":"The building, the grounds, the architectural design is stunning and captivating.","draw":"architecture","author":"Dorothy V.","source":"google","date":"2026-12-20","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2s4MWQxTlZaelV5U0ZSVVZUbERiWEpVYkV3MU1rRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOk81d1NVZzUySFRUVTlDbXJUbEw1MkE%7C%7C?hl=en-US","themes":["architecture"]},{"quote":"Little kids were finding the animals TR saw, big kids enjoyed the experiential parts (the train car! It feels like you're on a train!), and all of us loved our \"passports.","draw":"kids stayed engaged","author":"DocMary1","source":"tripadvisor","date":"2026-12-09","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1088288660-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits","families"]},{"quote":"The exhibits are educational, impressive, and interactive (which pleases both young and adult). It took us 3.5 hours to go through the whole space (including walking the outdoor trails).","draw":"kids stayed engaged","author":"SuriL","source":"tripadvisor","date":"2026-12-04","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1087681561-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits","dwell_time","boardwalk_trails"]},{"quote":"Plan on spending 4 to 5 hours to see the whole library.   Longer if you walk the pa ty hs around the library.   Stunning views of the surrounding landscapes.","draw":"worth the drive","author":"R C.","source":"google","date":"2026-12-02","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pBM1lqRmlkVFp1YW1oTGEzVjJkV1J1TTBsZllYYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOjA3YjFidTZuamhLa3V2dWRuM0lfYXc%7C%7C?hl=en-US","themes":["dwell_time","landscape"]},{"quote":"Stunning museum and library. Bucket list destination in North Dakota. Fully immersive and wonderfully presented.","draw":"fully immersive","author":"Michael C.","source":"google","date":"2026-11-24","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xGMlJqaHZhR2t0ZEVRM1VUWk9hSEZOUlhwRVVVRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlF2RjhvaGktdEQ3UTZOaHFNRXpEUUE%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"The best library/museum experience I’ve had in some time!  So much thought put into this gem!","draw":"thoughtful exhibits","author":"Kristen R.","source":"google","date":"2026-11-24","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xacFpVdGZibVZ0ZUdOM1JFbDFNblZ1VkZWc1UxRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlZpZUtfbmVteGN3REl1MnVuVFVsU1E%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"The library does a remarkable job of blending architecture, landscape and technology with history.","draw":"architecture and landscape","author":"Kirit L.","source":"google","date":"2026-11-22","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT205S1pGWmlURXBFYnpSbU9ITlVUbWR3TkVsNFEyYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOm9KZFZiTEpEbzRmOHNUTmdwNEl4Q2c%7C%7C?hl=en-US","themes":["architecture","landscape","interactive_exhibits"]},{"quote":"I spent much of my time outdoors, walking the trails and checking out the green roof.","draw":"the badlands view","author":"Kim C.","source":"google","date":"2026-11-22","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xwR1pUa3liRWxIWkVNMVVWRTJMWGR6TlZsS1RFRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlpGZTkybElHZEM1UVE2LXdzNVlKTEE%7C%7C?hl=en-US","themes":["landscape","architecture","boardwalk_trails","rooftop"]},{"quote":"There are beautiful vistas on the outside walkway and the buildings are built to LEED specifications.","draw":"the badlands view","author":"Alicia","source":"google","date":"2026-11-20","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25SVmJsaHRXbUZKUlZoWWJWaE5OVkZDWjBKNVlVRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnRVblhtWmFJRVhYbVhNNVFCZ0J5YUE%7C%7C?hl=en-US","themes":["architecture","landscape","rooftop"]},{"quote":"The writing for the exhibits was displayed for easy reading without having to bend over or use my bifocals to read the information.","draw":"accessible exhibits","author":"Jeff B.","source":"google","date":"2026-11-15","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xOZk5TMVFPQzFFYURSSlp6aHJlazh3WkVGUlQyYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlNfNS1QOC1EaDRJZzhrek8wZEFRT2c%7C%7C?hl=en-US","themes":["interpretation","accessibility"]},{"quote":"The history from birth to death of a great man that did great things and admitted to his mistakes was so worth the trip.","draw":"comprehensive history","author":"Tom M.","source":"google","date":"2026-11-14","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2t4UlRFMTVObnB3U0RScGExRXpRVXhIV2xoSlVFRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkxRTE15NnpwSDRpa1EzQUxHWlhJUEE%7C%7C?hl=en-US","themes":["interpretation","historical_balance","drive_market"]},{"quote":"The exhibits employing AI and immersive visual stories stand out among the other excellent exhibits describing the life of a unique individual.","draw":"ai and immersive exhibits","author":"Tom F.","source":"google","date":"2026-11-13","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xSRWRHZDFWREZyWVVFNVgxUkNlRXBST1c5SGFXYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlREdGd1VDFrYUE5X1RCeEpROW9HaWc%7C%7C?hl=en-US","themes":["interactive_exhibits","ai_criticism","interpretation"]},{"quote":"The building itself is incredible to see and tour. The exhibits are amazing. Many are interactive.","draw":"architecture and interactive exhibits","author":"Heidi S.","source":"google","date":"2026-11-13","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pOSVlsSTVZVXhpTlVKNE0zaGlTMmRJVTBaVWJuYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOjNIYlI5YUxiNUJ4M3hiS2dIU0ZUbnc%7C%7C?hl=en-US","themes":["architecture","interactive_exhibits"]},{"quote":"We enjoyed both the displays, the interactive options, the short videos and the opportunities to view ourselves in the contexts that defined the life of Roosevelt.","draw":"interactive and immersive exhibits","author":"Steve R.","source":"google","date":"2026-11-13","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2sxVGVVRnZhR28zYm0xNFdtUkhiMlZpV2xRNWNVRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOk1TeUFvaGo3bm14WmRHb2ViWlQ5cUE%7C%7C?hl=en-US","themes":["interactive_exhibits","interpretation"]},{"quote":"All should enjoy the remembrance of the life well lived by TR.","draw":"historical appeal","author":"Brian B.","source":"google","date":"2026-11-12","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2t0TmRHOXVNMDR5ZVdocFh6ZzJNRGM1TTBsSmRsRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOktNdG9uM04yeWhpXzg2MDc5M0lJdlE%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"The interactive exhibits and AI was really cool, we even got to virtually talk with TR in the Oval Office.","draw":"interactive ai exhibit","author":"Justin U.","source":"google","date":"2026-11-11","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21oWVZrbHJlVFp1VERobE1XTnhibVJUVmtkUWJFRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmhYVklreTZuTDhlMWNxbmRTVkdQbEE%7C%7C?hl=en-US","themes":["interactive_exhibits"]},{"quote":"The AI integration of your picture into different settings is incredible.","draw":"interactive_exhibits","author":"Blake W.","source":"google","date":"2026-11-10","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2twdVVVcEdkV2gwV1ZRMlducHVUbVJwTFdReVpXYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkpuUUpGdWh0WVQ2WnpuTmRpLWQyZWc%7C%7C?hl=en-US","themes":["interactive_exhibits"]},{"quote":"I was very impressed with the depth of information and the interactiveness of the exhibitions.","draw":"depth and interactiveness","author":"Jamie H.","source":"google","date":"2026-11-09","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25sU05HazVjVnB0TVUxeFRXRjVaSEJOYzFwdFRIYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnlSNGk5cVptMU1xTWF5ZHBNc1ptTHc%7C%7C?hl=en-US","themes":["interpretation","interactive_exhibits"]},{"quote":"So many facets of his life portrayed in engaging exhibits.  The many visual/media presentations were both entertaining & enlightening.","draw":"engaging exhibits","author":"joe C.","source":"google","date":"2026-11-09","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25kNVVGOXhiMVZVYzJrM04zUXRiSFJSUjNKaE5sRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnd5UF9xb1VUc2k3N3QtbHRRR3JhNlE%7C%7C?hl=en-US","themes":["interactive_exhibits","interpretation"]},{"quote":"The walking trail along the roof is awesome and gives a great preview of the Badlands magical scenery!","draw":"the badlands view","author":"judith K.","source":"tripadvisor","date":"2026-11-02","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1084172540-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["rooftop","landscape"]},{"quote":"you literally walk through his life and experience the trials and tributes with him","draw":"immersive experience","author":"Becky M.","source":"google","date":"2026-11-02","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2t4bGFrRXdlRmMwYzNkVFJucGhTelZMWTJNeGNVRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkxlakEweFc0c3dTRnphSzVLY2MxcUE%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"In a beautiful setting with architect to match and content to inspire, we walked away telling everyone it is worth the trip!","draw":"worth the drive","author":"Cheryl L.","source":"google","date":"2026-11-01","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xORE56bENiMjVEY1hWb1VuQk5MWE5tTFhSNlJYYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlNDNzlCb25DcXVoUnBNLXNmLXR6RXc%7C%7C?hl=en-US","themes":["architecture","drive_market"]},{"quote":"The incredible architecture, total acceptance of a sustainable and living building concept on this large of a scale are mind boggling and exemplary.","draw":"architecture","author":"Rolf H.","source":"google","date":"2026-11-01","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25kWmMxUkhYMFZLTW5OSk0zaFdTRXBPVW5ZMmRHYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOndZc1RHX0VKMnNJM3hWSEpOUnY2dGc%7C%7C?hl=en-US","themes":["architecture"]},{"quote":"The interactive parts are a lot of fun and the presidential room where you can ask him questions was just astoundingly cool!! The badlands are just beyond words.","draw":"interactive_exhibits","author":"Katie B.","source":"google","date":"2026-11-01","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25GZk5WTk1lV0ptWW1zM2RXZHZZVlZIWlhCU1ZtYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnFfNVNMeWJmYms3dWdvYVVHZXBSVmc%7C%7C?hl=en-US","themes":["interactive_exhibits","landscape"]},{"quote":"Tremendous interaction with the visitor and TR’s varies stages of his life using technology.","draw":"interactive_exhibits","author":"J S.","source":"google","date":"2026-11-01","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2toRE0wcEtWWFY2TkdaeVF6RklWR3hxTWxOc01FRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkhDM0pKVXV6NGZyQzFIVGxqMlNsMEE%7C%7C?hl=en-US","themes":["interactive_exhibits"]},{"quote":"Wonderful, fun and educational place to spend the day! Second visit for us and noticed lots of new and interesting things.","draw":"dwell_time","author":"Danny P.","source":"google","date":"2026-11-01","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2pSNWRuYzJlak13TVhKNmNrbGpWVTh0TFVGcFgyYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOjR5dnc2ejMwMXJ6ckljVU8tLUFpX2c%7C%7C?hl=en-US","themes":["families"]},{"quote":"The museum does a fantastic job of telling the story of TR and his life, times, and American values.","draw":"interpretation","author":"Jt S.","source":"google","date":"2026-10-30","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25saWVqWmtjWG96Y214eVRqUnpaMmh3YWxkRmExRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnliejZkcXozcmxyTjRzZ2hwaldFa1E%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"The Theodore Roosevelt Presidential Library itself is massive and subtle, and exquisite. The architecture alone is worth the trip!","draw":"architecture","author":"Martha S.","source":"google","date":"2026-10-30","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25KVE0yNXNiakJ5Y21GT1Z6TmZSVXRETVZaQmVXYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnJTM25sbjBycmFOVzNfRUtDMVZBeWc%7C%7C?hl=en-US","themes":["architecture"]},{"quote":"Adults & children are pulled into becoming personally involved through the senses of sight & touch.","draw":"interactive exhibits engage all ages","author":"Jerry M.","source":"google","date":"2026-10-30","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25oa1dtZG9RVnA2U200Mk1FVmxkalZFVTNoMllrRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnhkWmdoQVp6Sm42MEVldjVEU3h2YkE%7C%7C?hl=en-US","themes":["interactive_exhibits","families"]},{"quote":"Information was in depth and presented in a variety of creative formats.","draw":"creative presentation","author":"Lori N.","source":"google","date":"2026-10-29","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21aYU1tSkpVRlpxWjJnMGQxcGpOMVJmYjFGa1dHYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmZaMmJJUFZqZ2g0d1pjN1Rfb1FkWGc%7C%7C?hl=en-US","themes":["interpretation"]},{"quote":"LOVED the architecture!!  Exhibits were plentiful and recommend planning to stay for several hours.","draw":"architecture and exhibits","author":"Denise W.","source":"google","date":"2026-10-29","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xCSU9ISTRjUzE0YjB0dFUwd3RVVE0zT1dNMFUzYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlBIOHI4cS14b0ttU0wtUTM3OWM0U3c%7C%7C?hl=en-US","themes":["architecture","dwell_time"]},{"quote":"Simply a fantastic experience- educational, entertaining, and, above all, inspiring.","draw":"inspiring experience","author":"Tim M.","source":"google","date":"2026-10-28","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2paUlJUTmxkVzVsYkRKS01tTnJhV0ZCTVVaVVVFRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOjZRRTNldW5lbDJKMmNraWFBMUZUUEE%7C%7C?hl=en","themes":["interpretation"]},{"quote":"Kids and adults had so much fun. We could have spent another 2 hours there if we wanted!","draw":"dwell time","author":"Scott W.","source":"google","date":"2026-10-28","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21KUVNFOVpjblZmTUVkRFFtcFFiMVZzZDBsMGRYYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmJQSE9ZcnVfMEdDQmpQb1Vsd0l0dXc%7C%7C?hl=en-US","themes":["dwell_time","families"]},{"quote":"My favorite spot in the museum was visiting Teddy in his office and asking him questions!","draw":"interactive exhibit highlight","author":"MNSDMOSD","source":"tripadvisor","date":"2026-10-28","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1083506539-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits"]},{"quote":"Being an elderly couple, we appreciated the placement of sitting spaces to rest a bit before continuing the journey.","draw":"places to rest","author":"Eileen B.","source":"google","date":"2026-10-27","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2kxTlFXWjNXWGs0UkdGR0xWODVibmN5TlMxNGNHYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOi1NQWZ3WXk4RGFGLV85bncyNS14cGc%7C%7C?hl=en","themes":["accessibility","dwell_time"]},{"quote":"Unbelievable technology and history lesson. Very interactive for adults and kids. The architecture is amazing and the views can’t be matched.","draw":"interactive exhibits and architecture","author":"Kathy W.","source":"tripadvisor","date":"2026-10-27","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1083347384-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits","architecture","landscape"]},{"quote":"The Library was great and we also enjoyed driving through TR Natl Park.","draw":"drive market","author":"benson F.","source":"google","date":"2026-10-27","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21ORWNYZFhWRFpKVmw5NFdsQXdia2cyZEdWTlpHYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmNEcXdXVDZJVl94WlAwbkg2dGVNZGc%7C%7C?hl=en","themes":["drive_market","landscape"]},{"quote":"My favorite exhibit, which was a film, was of his trip down the Amazon.","draw":"named exhibit","author":"Kathleen P.","source":"google","date":"2026-10-26","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT205d1VEbFhTM2hsVEhwaVJWbG1ibGx1VUhWak5sRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOm9wUDlXS3hlTHpiRVlmblluUHVjNlE%7C%7C?hl=en","themes":["interpretation"]},{"quote":"The TR library is so interesting with lots of history to learn about TR.","draw":"lots to learn","author":"Marlys R.","source":"google","date":"2026-10-26","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21sT09VWkpjRFpWVDNCa1RYaDBiek4yZUUxNE9VRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmlOOUZJcDZVT3BkTXh0bzN2eE14OUE%7C%7C?hl=en","themes":["interpretation"]},{"quote":"I love how interactive it is, giving all ages a way to participate in the experience.","draw":"interactive exhibits engage all ages","author":"pkochert","source":"tripadvisor","date":"2026-10-26","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1083315232-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits","families"]},{"quote":"I loved how interactive it was and the scenery put it even more over the top.","draw":"interactive exhibits and landscape","author":"Belinda P.","source":"yelp","date":"2026-10-26","url":"https://www.yelp.com/biz/theodore-roosevelt-presidential-library-medora-2?hrid=TfrQ1NuLbc0AWPyMbTaDDQ","themes":["interactive_exhibits","landscape"]},{"quote":"Great exhibits, interactive displays, etc ..  Planned to stop for just a couple of hrs but stayed for 3.","draw":"dwell time","author":"Jeffrey B.","source":"google","date":"2026-10-25","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT201eE5XdFVaa2hNYm5OV1NtWkJSMlpOWTFadWMyYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOm5xNWtUZkhMbnNWSmZBR2ZNY1Zuc2c%7C%7C?hl=en","themes":["interactive_exhibits","dwell_time"]},{"quote":"A lot of interactive fun with American history in a beautiful facility. It's worth the trip!","draw":"worth the drive","author":"Jay S.","source":"google","date":"2026-10-25","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25wWmFVNTJjVk0yYjNWaVUycEhNa2R6YTBGZlRuYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnpZaU52cVM2b3ViU2pHMkdza0FfTnc%7C%7C?hl=en","themes":["interactive_exhibits","architecture"]},{"quote":"It is so full of information. Was like the best history lesson ever.","draw":"worth the visit","author":"Esther R.","source":"google","date":"2026-10-24","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2t4UWJYbFdNbFJqTldGblZVczVlamcyVW5aSE4zYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkxQbXlWMlRjNWFnVUs5ejg2UnZHN3c%7C%7C?hl=en","themes":["interpretation"]},{"quote":"The exterior boardwalk and views of the park are breathtaking.","draw":"boardwalk trails","author":"Mary S.","source":"google","date":"2026-10-24","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT21kQ01IQllUM0JFVW10ME5HOUtTVkpqTlc5d09YYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOmdCMHBYT3BEUmt0NG9KSVJjNW9wOXc%7C%7C?hl=en","themes":["boardwalk_trails","landscape"]},{"quote":"An incredibly interactive presidential library experience-state of the art and appealing to all ages!","draw":"interactive for all ages","author":"sydney E.","source":"google","date":"2026-10-23","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2t0SExVVjBXVkV0UW1aZlJuSnFTbkpwTkZsRE1rRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOktHLUV0WVEtQmZfRnJqSnJpNFlDMkE%7C%7C?hl=en","themes":["interactive_exhibits","families"]},{"quote":"Architecture is incredible. Exhibits are fun and engaging and interactive.","draw":"architecture and interactive","author":"Ladd C.","source":"google","date":"2026-10-23","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25WVlIyOXFhMWx1V25wRlJ6ZEZVa2xSTWpBd1QwRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnVVR29qa1luWnpFRzdFUklRMjAwT0E%7C%7C?hl=en","themes":["architecture","interactive_exhibits"]},{"quote":"Have visited almost all the Presidential Libraries and Museums, and the new TR Library is far and away the best of them all.","draw":"peer comparison","author":"Michael K.","source":"google","date":"2026-10-23","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2xwQ1JFbEJkbGhXUld4WlMydFRhMkY1ZVZSak5XYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOlpCRElBdlhWRWxZS2tTa2F5eVRjNWc%7C%7C?hl=en","themes":["peer_comparison"]},{"quote":"The historical preservation of Theodore Roosevelts undertakings and accomplishments are remembered and brought back to life, in an emotional but yet fun and interactive way -for all ages.","draw":"fun and interactive","author":"Shauntae J.","source":"google","date":"2026-10-23","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2todFpGaDFkMXBEUTJGbWMyTTFaR1JUZERKb09IYxAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOkhtZFh1d1pDQ2Fmc2M1ZGRTdDJoOHc%7C%7C?hl=en","themes":["interpretation","interactive_exhibits","families"]},{"quote":"The setting, the architecture, the AI experience with the Transport journal & the photo ops,& the walking path was so perfect.","draw":"perfect setting and ai experience","author":"Kathleen N.","source":"google","date":"2026-10-22","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT205V1YwSnpVR1F0WDNkTGIwMXpOek5tUVVaVlprRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOm9WV0JzUGQtX3dLb01zNzNmQUZVZkE%7C%7C?hl=en","themes":["architecture","interactive_exhibits","boardwalk_trails"]},{"quote":"We spent about 3 and 1/2 hours there and still didn't see it all.","draw":"dwell_time","author":"Doug P.","source":"google","date":"2026-10-22","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2prM2MxOTJWelF3YlVaUk4yZExlRUpDVVdwc1lrRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOjk3c192VzQwbUZRN2dLeEJCUWpsYkE%7C%7C?hl=en","themes":["dwell_time"]},{"quote":"Definitely give yourself 3-4 hours and take in everything it has to offer","draw":"dwell time","author":"Amy A.","source":"google","date":"2026-10-19","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT25CUWQwVXpPVEkyWTFwSE0yaFBiMjFZVW5scmJVRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOnBQd0UzOTI2Y1pHM2hPb21YUnlrbUE%7C%7C?hl=en","themes":["dwell_time"]},{"quote":"It was interactive and it kept me interested. Museums can sometime be boring but this one was not! There are plenty of things to engage kids as well.","draw":"interactive and engaging for kids","author":"Mom777","source":"tripadvisor","date":"2026-10-19","url":"https://www.tripadvisor.com/ShowUserReviews-g60973-d34391224-r1082407677-Theodore_Roosevelt_Presidential_Library-Medora_North_Dakota.html","themes":["interactive_exhibits","families"]},{"quote":"I've visited many presidential libraries and this is by far the best.","draw":"peer comparison","author":"J.C. A.","source":"google","date":"2026-10-18","url":"https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sCi9DQUlRQUNvZENodHljRjlvT2psclVXRTFjM1Z6VTI1SVp6SjJZMGR5V25SSWJrRRAB!2m1!1s0x0:0x588995e798312048!3m1!1s2@1:CAIQACodChtycF9oOjlrUWE1c3VzU25IZzJ2Y0dyWnRIbkE%7C%7C?hl=en","themes":["peer_comparison"]}];
  var TOPICS = {"visit":["dwell_time","interactive_exhibits","families","peer_comparison","value_for_money"],"exhibits":["interactive_exhibits","interpretation","historical_balance","guided_tours"],"outdoors":["boardwalk_trails","landscape","rooftop","conservation_message"],"hiking":["boardwalk_trails","landscape","rooftop"],"biking":["boardwalk_trails","landscape"],"architecture":["architecture","landscape","rooftop"],"landscape":["landscape","conservation_message","boardwalk_trails"],"itineraries":["dwell_time","landscape","drive_market"],"planner":["dwell_time","families","value_for_money"],"families":["families","age_tiers","interactive_exhibits"],"groups":["families","age_tiers","guided_tours"],"tours":["guided_tours","interpretation"],"shopping":["retail","retail_pricing"],"eat":["food_beverage"],"directions":["drive_market","landscape"],"tickets":["value_for_money","timed_entry","dwell_time"],"membership":["value_for_money","dwell_time","peer_comparison"],"accessibility":["accessibility","staff"]};
  var GENERATED = "2027-01-02";
  if (!QUOTES.length) return;

  // The business's own accent, written in at build time from
  // config.json > entities.<slug>.brand.accent. It is only ever a *fallback*: an explicit
  // data-accent on the embed still wins, and pickAccent below will drop it for the
  // foreground colour if it fails contrast against whatever background it lands on.
  //
  // The Library's bundle substitutes its existing #8B2E1F, so embed.js — which is already
  // in script tags across trlibrary.com — comes out byte-identical to before this change.
  var BRAND = "#8B2E1F";
  var BRAND_DARK = "#E8927C";
  var SOURCE_LABEL = { google: "Google", tripadvisor: "TripAdvisor",
                       yelp: "Yelp", facebook: "Facebook" };

  // ---------------------------------------------------------------- utilities

  function parseColor(value) {
    var m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?/i.exec(value || "");
    if (!m) return null;
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  }

  /**
   * What is actually behind this widget?
   *
   * Returns { color, media }. `media` means an ancestor is painted with an image, gradient
   * or video, so the colour is a guess and shouldn't be trusted.
   *
   * Reading background-color alone is what broke this on trlibrary.com. The homepage is
   * built from sections backed by photographs and a video banner; every one of them reports
   * background-color: rgba(0,0,0,0). The walk sailed past them to <body>, found white,
   * chose near-black text — and put it on a dark picture of the Badlands.
   */
  function backdrop(el) {
    var node = el, media = false;
    while (node && node.nodeType === 1 && node !== document.documentElement) {
      var cs = getComputedStyle(node);
      if (cs.backgroundImage && cs.backgroundImage !== "none") media = true;
      // A <video> or full-bleed <img> positioned behind the content is the same problem
      // wearing different markup — very common in Drupal hero sections.
      if (!media && node.querySelector) {
        var bleed = node.querySelector(":scope > video, :scope > img, :scope > picture");
        if (bleed) {
          var r = bleed.getBoundingClientRect(), n = node.getBoundingClientRect();
          if (r.width >= n.width * 0.9 && r.height >= n.height * 0.9) media = true;
        }
      }
      var c = parseColor(cs.backgroundColor);
      if (c && c.a > 0.1) return { color: c, media: media };
      node = node.parentElement;
    }
    return { color: { r: 255, g: 255, b: 255, a: 1 }, media: media };
  }

  /** WCAG relative luminance. Decides light text vs dark, nothing else. */
  function luminance(c) {
    var f = [c.r, c.g, c.b].map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
  }

  function contrast(a, b) {
    var l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  /**
   * An accent that survives the background it landed on.
   *
   * Light/dark alone isn't enough: the brand red is dark, so a dark block gets the clay
   * accent — but on the brand red block itself that clay sits at 3.5:1 against its own
   * parent and the stars nearly vanish. Anything that fails is dropped for the foreground
   * colour, which is guaranteed to read because it is what the quote is set in.
   */
  function pickAccent(requested, bg, fg) {
    // BRAND on light blocks, BRAND_DARK on dark ones. Both are written in per business
    // at build time: a flat brand red that reads on paper is usually too dark to clear
    // 3:1 on the same brand's black, so the dark variant is a lightened version of the
    // same hue rather than a different colour.
    var candidates = [requested, luminance(bg) < 0.45 ? BRAND_DARK : BRAND, fg];
    for (var i = 0; i < candidates.length; i++) {
      if (!candidates[i]) continue;
      var probe = document.createElement("span");
      probe.style.color = candidates[i];
      document.body.appendChild(probe);
      var resolved = parseColor(getComputedStyle(probe).color);
      document.body.removeChild(probe);
      if (resolved && contrast(resolved, bg) >= 3) return candidates[i];
    }
    return fg;
  }

  /**
   * The first gold that actually reads on this background.
   *
   * Same shape as pickAccent, deliberately: one contrast rule, applied twice, rather than
   * two colour policies that can disagree. `bg` is resolved by the caller.
   */
  function pickStar(candidates, fg, bg) {
    candidates = candidates.concat([fg]);
    for (var i = 0; i < candidates.length; i++) {
      if (!candidates[i]) continue;
      var probe = document.createElement("span");
      probe.style.color = candidates[i];
      document.body.appendChild(probe);
      var resolved = parseColor(getComputedStyle(probe).color);
      document.body.removeChild(probe);
      if (resolved && contrast(resolved, bg) >= 3) return candidates[i];
    }
    return fg;
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }

  /**
   * Order the pool for a page topic.
   *
   * A topic ranks, it never filters to nothing. The Shopping page has one quote mentioning
   * the store and the Eat page has two; hard filtering would leave those blocks empty or
   * showing a lone quote in a three-column grid, which looks broken rather than targeted.
   * On-topic quotes come first in random order, then everything else in random order, so a
   * page always fills and always leads with what it is about.
   *
   * data-topic takes one or more names from config.json > pullquotes.topics, or raw theme
   * names straight from data/themes.json if you want to be specific.
   */
  function rankForTopic(pool, topicAttr) {
    if (!topicAttr) return shuffle(pool);
    var wanted = {};
    topicAttr.toLowerCase().split(/[,\s]+/).filter(Boolean).forEach(function (name) {
      (TOPICS[name] || [name]).forEach(function (theme) { wanted[theme] = true; });
    });
    var on = [], off = [];
    pool.forEach(function (q) {
      var hit = (q.themes || []).some(function (t) { return wanted[t]; });
      (hit ? on : off).push(q);
    });
    return shuffle(on).concat(shuffle(off));
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ------------------------------------------------------------------ styles

  function styles(dark, ac, align, media, bg) {
    // Plain white on dark, not the cream used elsewhere in the brand. Over a photograph the
    // cream reads as dirty; white reads as intentional.
    var fg = dark ? "#FFFFFF" : "#241C17";
    var muted = dark ? "rgba(255,255,255,.78)" : "rgba(36,28,23,.58)";
    var rule = dark ? "rgba(255,255,255,.28)" : "rgba(36,28,23,.14)";
    var chip = dark ? "rgba(255,255,255,.16)" : "rgba(36,28,23,.05)";
    // Stars get their own colour, not the accent. A rating reads as a rating when it is
    // gold — brand red on a red block was both invisible and unfamiliar. Deepened on light
    // backgrounds, where bright gold falls under 3:1 against white.
    //
    // Picked by contrast rather than by the light/dark flag alone. A mid-tone background
    // can be "light" by luminance and still sit far too close to the deep gold: Salt +
    // Scoria's warm sand (#D1CCBD) put the stars at 2.03:1, under the 3:1 floor for
    // non-text, while passing the dark check. The Library's own #F1EBE0 was failing at
    // 2.74:1 for the same reason.
    //
    // #8A6508 exists for exactly those mid-tones: the shallowest gold that clears 3:1 on
    // every background either brand uses. It matters that the fallback is another gold
    // rather than the foreground colour — a rating reads as a rating when it is gold, so
    // dropping to near-black would fix the contrast and lose the meaning. The foreground
    // stays last in the chain for a background no gold survives.
    var star = pickStar(dark ? ["#FFC24A", "#B8860B"] : ["#B8860B", "#8A6508"], fg, bg);
    // Text on an image needs a halo or it dissolves wherever the picture works against it.
    // The halo has to follow the text colour, not merely the presence of an image: keying it
    // to `media` alone put a black glow behind near-black text whenever someone forced
    // data-theme="light" over a photo, which is precisely when they would — on a pale image.
    // Dark text gets a white halo, which is the same trick inverted.
    var shadow = !media ? "none"
      : dark ? "0 1px 12px rgba(0,0,0,.55),0 1px 3px rgba(0,0,0,.45)"
             : "0 1px 10px rgba(255,255,255,.9),0 1px 3px rgba(255,255,255,.75)";
    return [
      ':host{all:initial;display:block;contain:content}',
      '*{box-sizing:border-box;margin:0;padding:0}',
      '.w{font-family:"Source Serif 4",Georgia,"Times New Roman",serif;color:' + fg + ';',
      '  text-align:' + (align === "left" ? "left" : "center") + ';line-height:1.5;',
      '  text-shadow:' + shadow + '}',
      '.w.l-wall,.w.l-inline{text-align:left}',
      'blockquote{font-size:clamp(1.15rem,2.4vw,1.6rem);font-weight:400;letter-spacing:-.01em;',
      '  quotes:none;position:relative}',
      '.l-banner blockquote{max-width:44ch;margin:0 auto}',
      '.l-banner.a-left blockquote{margin:0}',
      // Lighter backgrounds can carry a faint mark; on dark it disappears at .4.
      '.mark{display:block;font-size:2.6em;line-height:.6;color:' + ac + ';',
      '  opacity:' + (dark ? '.75' : '.4') + ';',
      '  margin-bottom:.16em;font-family:Georgia,serif}',
      '.cite{margin-top:1rem;font-family:Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",',
      '  Helvetica,Arial,sans-serif;font-size:.8125rem;font-style:normal;color:' + muted + ';',
      '  display:flex;gap:.5rem;align-items:center;flex-wrap:wrap;',
      '  justify-content:' + (align === "left" ? "flex-start" : "center") + '}',
      '.l-wall .cite,.l-inline .cite{justify-content:flex-start}',
      '.who{font-weight:600;color:' + fg + '}',
      '.stars{color:' + star + ';letter-spacing:.09em;font-size:.8125rem;text-shadow:none}',
      '.via{padding:.1rem .4rem;border-radius:3px;background:' + chip + ';font-size:.6875rem;',
      '  letter-spacing:.03em;text-transform:uppercase;text-shadow:none}',
      // Rotation is a cross-fade with a small lift. Both are suppressed under
      // prefers-reduced-motion, where the quote simply changes.
      // Measured off-screen at the real width, with the real styles, so the number it
      // yields is the height the quote will actually occupy. visibility:hidden rather than
      // display:none — a display:none element has no layout and measures zero.
      '.probe{position:absolute;left:0;top:0;width:100%;visibility:hidden;',
      '  pointer-events:none;z-index:-1}',
      '.stage-host{position:relative}',
      // Centred in the reserved box, not pinned to its top. Reserving the tallest quote's
      // height means a short one would otherwise sit high with a hole beneath it, which
      // looks like a rendering fault rather than a deliberate space.
      '.slide{opacity:1;transform:translateY(0);transition:opacity .5s ease,transform .5s ease;',
      '  display:flex;flex-direction:column;justify-content:center}',
      '.slide.out{opacity:0;transform:translateY(-6px)}',
      '@media (prefers-reduced-motion:reduce){.slide{transition:none}}',
      // wall
      '.grid{display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}',
      '.grid blockquote{font-size:1rem;line-height:1.6;padding:1.15rem 1.25rem;',
      '  border:1px solid ' + rule + ';border-radius:6px;height:100%}',
      '.grid .mark{font-size:1.8em}',
      '.grid .cite{margin-top:.75rem;font-size:.75rem}',
      // inline
      '.l-inline blockquote{font-size:1rem;line-height:1.65;padding-left:1rem;',
      '  border-left:3px solid ' + ac + '}',
      '.l-inline .mark{display:none}',
      // card
      '.l-card .box{padding:1.6rem 1.75rem;border:1px solid ' + rule + ';border-radius:8px;',
      '  background:' + (dark ? "rgba(247,243,236,.04)" : "rgba(255,255,255,.55)") + '}',
      '.l-card blockquote{font-size:1.1rem;line-height:1.6}',
      // controls
      '.dots{display:flex;gap:.4rem;margin-top:1.1rem;',
      '  justify-content:' + (align === "left" ? "flex-start" : "center") + '}',
      '.dot{width:6px;height:6px;border-radius:50%;border:0;padding:0;cursor:pointer;',
      '  background:' + rule + ';transition:background .2s,width .2s}',
      '.dot[aria-current="true"]{background:' + ac + ';width:18px;border-radius:3px}',
      '.dot:focus-visible{outline:2px solid ' + ac + ';outline-offset:3px}',
      // Over a photograph this line sat at .75 opacity on a busy background and vanished.
      // Full strength and the shared shadow when there is an image behind it.
      '.foot{margin-top:1rem;font-family:Inter,system-ui,sans-serif;font-size:.625rem;',
      '  letter-spacing:.04em;text-transform:uppercase;color:' + muted + ';',
      '  opacity:' + (media ? "1" : ".75") + '}',
      '.foot a{color:inherit;text-underline-offset:2px}'
    ].join("");
  }

  // ------------------------------------------------------------------ render

  function stars(n) { return n ? "★★★★★".slice(0, n) : ""; }

  function quoteHtml(q, opts) {
    var via = SOURCE_LABEL[q.source] || q.source;
    // Marks a fragment as a fragment. Adds no words, changes none — the quote is still
    // exactly what the visitor typed, it just stops looking like a complete sentence that
    // someone forgot to punctuate.
    var text = q.quote + (/[.!?…"'’”]$/.test(q.quote) ? "" : "…");
    return '<blockquote><span class="mark" aria-hidden="true">“</span>' +
      esc(text) +
      '<footer class="cite"><span class="who">' + esc(q.author) + '</span>' +
      (opts.showStars !== false ? '<span class="stars" aria-label="5 out of 5 stars">' +
        stars(q.rating || 5) + '</span>' : '') +
      '<span class="via">' + esc(via) + '</span></footer></blockquote>';
  }

  /**
   * Reserve the height of the tallest quote so rotation never moves the page.
   *
   * Quotes vary from one line to five. Left alone the block resizes every eight seconds and
   * shoves everything below it up and down — the worst kind of layout shift, because it
   * happens while someone is reading further down the page rather than only at load.
   *
   * Measured rather than guessed: a character-count estimate breaks the moment the font,
   * the column width or the viewport changes. This renders every quote into a hidden probe
   * that sits inside the same container and inherits the same rules, takes the largest
   * height, and pins the stage to it.
   */
  function reserveHeight(container, stage, pool) {
    var probe = document.createElement("div");
    probe.className = "probe";
    container.appendChild(probe);
    var tallest = 0;
    for (var n = 0; n < pool.length; n++) {
      probe.innerHTML = quoteHtml(pool[n], {});
      tallest = Math.max(tallest, probe.getBoundingClientRect().height);
    }
    container.removeChild(probe);
    if (tallest > 0) stage.style.minHeight = Math.ceil(tallest) + "px";
  }

  /** Re-measure when the width changes or a webfont finally lands. */
  function keepReserved(host, container, stage, pool) {
    var pending = null;
    function remeasure() {
      clearTimeout(pending);
      pending = setTimeout(function () {
        stage.style.minHeight = "";      // release before measuring, or it only ever grows
        reserveHeight(container, stage, pool);
      }, 120);
    }
    reserveHeight(container, stage, pool);

    // Source Serif 4 arrives after first paint. Measuring in the fallback font gives the
    // wrong answer and the reserved box ends up short by a line on narrow screens.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(remeasure).catch(function () {});
    }
    if (window.ResizeObserver) {
      var first = true;
      new ResizeObserver(function () {
        if (first) { first = false; return; }   // the observer fires once on attach
        remeasure();
      }).observe(host);
    } else {
      window.addEventListener("resize", remeasure);
    }
  }

  function mount(host) {
    var layout = (host.getAttribute("data-layout") || "banner").toLowerCase();
    // data-theme names the BACKGROUND: "dark" means a dark block, therefore white text.
    // That reads backwards to most people — it was set to "light" on trlibrary.com by
    // someone who wanted light-coloured text and got near-black on a dark section. So
    // data-text is accepted as an unambiguous alias and wins when both are present:
    // data-text="white" says what you actually want to see.
    var themeAttr = (host.getAttribute("data-theme") || "auto").toLowerCase();
    var textAttr = (host.getAttribute("data-text") || "").toLowerCase();
    if (textAttr) {
      themeAttr = /^(white|light)$/.test(textAttr) ? "dark"
                : /^(black|dark|ink)$/.test(textAttr) ? "light" : themeAttr;
    }
    // Spell it out the other way too, for anyone who finds these clearer.
    if (themeAttr === "on-dark") themeAttr = "dark";
    if (themeAttr === "on-light") themeAttr = "light";
    var accent = host.getAttribute("data-accent") || "";
    var align = (host.getAttribute("data-align") || "").toLowerCase();
    var count = Math.max(1, parseInt(host.getAttribute("data-count") || "3", 10));
    var interval = host.hasAttribute("data-interval")
      ? parseFloat(host.getAttribute("data-interval")) * 1000 : 8000;

    var back = backdrop(host);
    var bg = back.color;
    var dark = themeAttr === "dark";
    if (themeAttr === "auto") {
      // Over a photograph or video the measured colour means nothing. Light text with a
      // soft shadow is the safe read on almost any image; dark text on an unknown picture
      // is a coin flip, and this one landed wrong on the Library's own homepage.
      dark = back.media ? true : luminance(bg) < 0.45;
    }
    if (back.media && dark) bg = { r: 40, g: 36, b: 32, a: 1 };  // assume a dark-ish image

    // When the caller forces a theme, the measured background is no longer the one the text
    // is designed against — so the accent must not be picked against it either. On
    // trlibrary.com the homepage section paints no background at any level, so the widget
    // measured white, chose brand red as a perfectly good accent for white, and then set the
    // text to white because data-theme="dark" said so. Result: a red quote mark at 40%
    // opacity on dark blue. Text colour followed the override; the accent didn't.
    if (themeAttr !== "auto" && (luminance(bg) < 0.45) !== dark) {
      bg = dark ? { r: 26, g: 32, b: 48, a: 1 } : { r: 255, g: 255, b: 255, a: 1 };
    }

    var ac = pickAccent(accent, bg, dark ? "#FFFFFF" : "#241C17");

    var root = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
    var pool = rankForTopic(QUOTES, host.getAttribute("data-topic"));

    var sheet = document.createElement("style");
    sheet.textContent = styles(dark, ac, align, back.media, bg);
    root.appendChild(sheet);

    var wrap = document.createElement("div");
    wrap.className = "w l-" + layout + (align === "left" ? " a-left" : "");
    root.appendChild(wrap);

    // A wall shows several at once and does not rotate: motion in a grid is noise.
    if (layout === "wall") {
      wrap.innerHTML = '<div class="grid">' +
        pool.slice(0, count).map(function (q) { return quoteHtml(q, {}); }).join("") +
        "</div>" + footer();
      return;
    }

    var i = 0;
    var stage = document.createElement("div");
    stage.className = "slide";
    // The probe has to be measured inside whatever box constrains the real quote, or a
    // padded card measures at the wrong width and reserves too little.
    var container = wrap;
    if (layout === "card") {
      var box = document.createElement("div");
      box.className = "box stage-host";
      box.appendChild(stage);
      wrap.appendChild(box);
      container = box;
    } else {
      wrap.classList.add("stage-host");
      wrap.appendChild(stage);
    }

    var dots = null;
    if (pool.length > 1 && interval > 0) {
      dots = document.createElement("div");
      dots.className = "dots";
      dots.setAttribute("role", "tablist");
      dots.setAttribute("aria-label", "Choose a visitor quote");
      pool.slice(0, Math.min(pool.length, 6)).forEach(function (_, n) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "dot";
        b.setAttribute("aria-label", "Quote " + (n + 1));
        b.onclick = function () { show(n, true); };
        dots.appendChild(b);
      });
      wrap.appendChild(dots);
    }
    wrap.insertAdjacentHTML("beforeend", footer());

    // The quote is not an alert; a screen reader should find it on its own terms rather
    // than have every rotation announced over whatever the visitor is reading.
    stage.setAttribute("aria-live", "off");
    stage.setAttribute("role", "region");
    stage.setAttribute("aria-label", "What visitors say");

    var reduce = window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function paint(n) {
      stage.innerHTML = quoteHtml(pool[n], {});
      if (dots) {
        Array.prototype.forEach.call(dots.children, function (d, k) {
          d.setAttribute("aria-current", k === n % dots.children.length ? "true" : "false");
        });
      }
    }

    function show(n, manual) {
      i = (n + pool.length) % pool.length;
      if (reduce) { paint(i); }
      else {
        stage.classList.add("out");
        setTimeout(function () { paint(i); stage.classList.remove("out"); }, 320);
      }
      if (manual) restart();
    }

    var timer = null;
    function restart() {
      clearInterval(timer);
      if (interval > 0 && pool.length > 1) {
        timer = setInterval(function () { show(i + 1); }, interval);
      }
    }
    function stop() { clearInterval(timer); timer = null; }

    paint(0);
    if (dots) dots.children[0].setAttribute("aria-current", "true");

    // Opt out with data-height="auto" if a block genuinely wants to hug its content.
    if ((host.getAttribute("data-height") || "fixed").toLowerCase() !== "auto") {
      keepReserved(host, container, stage, pool);
    }
    restart();

    host.addEventListener("mouseenter", stop);
    host.addEventListener("focusin", stop);
    host.addEventListener("mouseleave", restart);
    host.addEventListener("focusout", restart);
    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : restart();
    });
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        entries[0].isIntersecting ? restart() : stop();
      }, { threshold: 0.05 }).observe(host);
    }
  }

  // One quiet line. The generated date lives in the tooltip, not on the page: a visible
  // date on a marketing block reads as a system artifact, and goes stale visibly if the
  // pipeline ever stops.
  function footer() {
    return '<div class="foot" title="Updated ' + esc(GENERATED) + '">' +
      'Excerpts from verified visitor reviews</div>';
  }

  function init() {
    var hosts = document.querySelectorAll("[data-trpl-quotes]:not([data-trpl-ready])");
    Array.prototype.forEach.call(hosts, function (h) {
      h.setAttribute("data-trpl-ready", "1");
      try { mount(h); } catch (e) { /* never take the page down over a quote block */ }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  // Exposed so the preview page can show which page topics actually have material behind
  // them. A topic with nothing on it still renders — it just isn't targeted, and whoever is
  // placing the embed deserves to know that before they put it on a page.
  window.TRPLQuotes = {
    refresh: init,
    count: QUOTES.length,
    topics: TOPICS,
    coverage: function () {
      var out = {};
      Object.keys(TOPICS).forEach(function (name) {
        var want = {};
        TOPICS[name].forEach(function (t) { want[t] = true; });
        out[name] = QUOTES.filter(function (q) {
          return (q.themes || []).some(function (t) { return want[t]; });
        }).length;
      });
      return out;
    }
  };
})();
