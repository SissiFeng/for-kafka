const reddit = (label, url) => ({ label, type: "Reddit", url });
const goodreads = (label, url) => ({ label, type: "Goodreads", url });

export const collections = [
  {
    id: "kafka",
    number: "01",
    shortTitle: "KAFKA",
    title: "The Unfinished Shelf",
    subtitle: "Franz Kafka · Prague · 1883—1924",
    mark: "K",
    accent: "#8f2d27",
    glow: "#7a1717",
    footer: "THE ORIGINAL CABINET · TWELVE ROOMS WITHOUT AN EXIT",
    description:
      "Twelve works left open by Kafka: novels, stories, letters, and notebooks that still make readers argue with the door.",
    volumes: [
      {
        id: "kafka-metamorphosis",
        number: "01",
        title: "The Metamorphosis",
        author: "Franz Kafka",
        original: "Die Verwandlung",
        date: "1912 / 1915",
        written: "1912",
        genre: "Novella",
        status: "Published in his lifetime",
        motif: "Door / room / body",
        themes: ["USEFULNESS", "FAMILY", "ALTERED BODY"],
        color: "#8f2d27",
        foil: "#e9c88c",
        summary:
          "Gregor changes once. Everyone around him keeps changing until care, work, and kinship have acquired a new price.",
        body: [
          "Gregor Samsa wakes from uneasy dreams to find his body transformed into an unnameable insect-like creature. The story grants no cause and wastes no time on astonishment. Gregor worries first about the train, the office, and the debt his wages are meant to repay. The impossible arrives, but the household continues to speak the practical language of schedules and money.",
          "The room becomes sickroom, storage room, and finally a place the family would rather not acknowledge. Gregor loses speech before he loses understanding, so the reader remains trapped inside a mind that can still love people who increasingly discuss him as a burden. Kafka turns horror into domestic bookkeeping: who earns, who feeds, who is allowed to occupy space.",
        ],
        note:
          "The title can describe more than Gregor. His father returns to work, his sister moves from caretaker to accuser, and the family discovers an economic future that excludes him. The most unsettling transformation may be the speed with which affection reorganizes itself around usefulness.",
        discussion: [
          {
            label: "THE FAMILY CHANGES TOO",
            text:
              "Many Reddit readers resist treating Gregor as the only metamorphosis. They track how each family member becomes more capable as he weakens, which makes the ending feel both like liberation and an indictment.",
          },
          {
            label: "A BODY THAT CANNOT WORK",
            text:
              "Across Goodreads and Reddit, readers repeatedly connect Gregor's treatment to disability, burnout, illness, and the fear that a person valued for productivity will become disposable when productivity ends.",
          },
        ],
        question: "If a person can no longer work, are they still permitted to remain a person?",
        sources: [
          goodreads("Book page and reader reviews", "https://www.goodreads.com/book/show/424055"),
          reddit(
            "What readers struggle with in The Metamorphosis",
            "https://www.reddit.com/r/books/comments/jshp4d/what_part_of_kafkas_the_metamorphosis_did_you/",
          ),
        ],
      },
      {
        id: "kafka-trial",
        number: "02",
        title: "The Trial",
        author: "Franz Kafka",
        original: "Der Process",
        date: "1914–15 / 1925",
        written: "1914",
        genre: "Unfinished novel",
        status: "Published posthumously",
        motif: "Court / staircase / guilt",
        themes: ["BUREAUCRACY", "SELF-ACCUSATION", "INVISIBLE LAW"],
        color: "#222725",
        foil: "#c7b996",
        summary:
          "No charge is named and no verdict is delivered, yet the proceedings spread until Josef K. can imagine no life outside them.",
        body: [
          "Josef K. is arrested on his thirtieth birthday but remains free to go to work. That contradiction defines the novel: the court restricts him most effectively by refusing to locate itself. Its offices hide in airless attics and tenements; its agents mingle with clients, lovers, painters, and priests. Every attempted appeal produces another corridor inside the institution.",
          "K. insists on innocence, but the accusation colonizes his attention. He begins to perform the case for the court, rehearsing defenses no one has requested and neglecting the ordinary life he claims the court has interrupted. The system never needs to prove its authority because the accused supplies the time, fear, and imagination that keep it operating.",
        ],
        note:
          "Kafka left separate chapter bundles rather than a final ordered manuscript. Max Brod assembled the familiar sequence after Kafka's death. That unfinished construction matters: readers enter not a solved allegory but a proceeding whose missing rules and missing pieces resemble one another.",
        discussion: [
          {
            label: "THE SYSTEM AS CREATURE",
            text:
              "A recurring Reddit reading treats the court as a machine that absorbs everyone, including its officials. Its menace comes less from a single tyrant than from a system whose participants accept procedure as necessity.",
          },
          {
            label: "THE DOOR MAY BE OPEN",
            text:
              "Other readers focus on the parable Before the Law and ask whether obedience is partly self-imposed: the gatekeeper delays entry, but the waiting man turns that delay into an entire life.",
          },
        ],
        question: "When the rules are invisible, do we volunteer to become our own wardens?",
        sources: [
          goodreads("Book page and reader reviews", "https://www.goodreads.com/book/show/17690.The_Trial"),
          reddit(
            "Readers unpack bureaucracy, guilt, and Before the Law",
            "https://www.reddit.com/r/Kafka/comments/18vovas/just_finished_my_first_kafka_the_trial_trying_to/",
          ),
        ],
      },
      {
        id: "kafka-castle",
        number: "03",
        title: "The Castle",
        author: "Franz Kafka",
        original: "Das Schloss",
        date: "1922 / 1926",
        written: "1922",
        genre: "Unfinished novel",
        status: "Published posthumously",
        motif: "Snow / telephone / distance",
        themes: ["BELONGING", "INTERMEDIARIES", "UNREACHABLE CENTER"],
        color: "#3c4a3f",
        foil: "#d9d0ae",
        summary:
          "The castle is visible above the village and impossible to reach. K. advances by accumulating messengers, explanations, and exhaustion.",
        body: [
          "K. arrives in a snowbound village claiming that the castle has hired him as a land surveyor. No one can confirm his position, yet every villager is entangled in the castle's authority. Telephones distort voices, letters contradict appointments, and officials are accessible only through servants who themselves depend on rumor.",
          "Unlike Josef K., this K. is an aggressive applicant. He wants recognition and repeatedly uses other people as routes toward it. The closer he presses, the less trustworthy he appears. Kafka makes the outsider's exclusion painful without making the outsider innocent, turning belonging into a struggle that deforms both guest and village.",
        ],
        note:
          "The manuscript stops mid-sentence. The absence of an ending denies readers the admission, rejection, or revelation they have been trained to expect. The castle remains both a place and a projection: administration, adulthood, grace, community, or the center invented by endless waiting.",
        discussion: [
          {
            label: "A THRESHOLD INTO ADULTHOOD",
            text:
              "One r/Kafka discussion reads the castle as an inaccessible adult world, with K. stranded in a permanent rite of passage: summoned toward authority but never recognized by it.",
          },
          {
            label: "CAN K. BE TRUSTED?",
            text:
              "Readers also debate the protagonist's conduct. As K. becomes manipulative and dismissive toward people without status, the novel complicates the fantasy that he is merely a reasonable man confronting absurd officials.",
          },
        ],
        question: "Does the center we hope to enter exist, or is it made entirely from our waiting?",
        sources: [
          goodreads(
            "Book page and reader reviews",
            "https://www.goodreads.com/book/show/333538.The_Castle",
          ),
          reddit(
            "A reader interprets the castle as an inaccessible adult world",
            "https://www.reddit.com/r/Kafka/comments/1ac5p7y/my_interpretation_of_the_castle/",
          ),
        ],
      },
      {
        id: "kafka-missing-person",
        number: "04",
        title: "The Missing Person",
        author: "Franz Kafka",
        original: "Der Verschollene / Amerika",
        date: "1911–14 / 1927",
        written: "1911",
        genre: "Unfinished novel",
        status: "Published posthumously as Amerika",
        motif: "Ship / hotel / theatre",
        themes: ["EXILE", "LABOR", "PERPETUAL ARRIVAL"],
        color: "#233e50",
        foil: "#e3c18c",
        summary:
          "A writer who never visited America invents one as an enormous stage where every welcome already contains an expulsion.",
        body: [
          "Seventeen-year-old Karl Rossmann is sent to America after a family scandal. A ship, an uncle's mansion, a country house, and a vast hotel each promise a beginning. Each place then subjects Karl to a new hierarchy of favors, misunderstandings, and sudden dismissal.",
          "Kafka's America is not geographic reporting. It is assembled from travel writing, photographs, lectures, and fantasy. Its scale enlarges the comedy and danger of modern labor: elevators never stop, roads stretch without horizon, and the Oklahoma Theatre advertises that everyone is wanted even as its recruitment process sorts each applicant.",
        ],
        note:
          "Kafka called the work Der Verschollene, the person who has gone missing. The better-known title Amerika was Max Brod's. That difference shifts the focus from a continent to a condition: Karl does not simply travel abroad; he repeatedly disappears inside roles offered by other people.",
        discussion: [
          {
            label: "KAFKA'S FUNNIEST NOVEL",
            text:
              "Readers often stress how comic and fast-moving this novel feels beside The Trial or The Castle. The humor does not remove coercion; it lets disaster arrive with the buoyancy of another opportunity.",
          },
          {
            label: "A PROMISE THAT KEEPS MOVING",
            text:
              "Goodreads reviews frequently frame Karl's journey as a dream of reinvention that never stabilizes. America functions less as destination than as the permanent next chance advertised after the previous one collapses.",
          },
        ],
        question: "Is distance a chance to begin again, or simply a wider form of being lost?",
        sources: [
          goodreads("Amerika editions and reader reviews", "https://www.goodreads.com/book/show/223878.Amerika"),
          reddit(
            "Readers compare entry points into Kafka's novels",
            "https://www.reddit.com/r/Kafka/comments/17be0sf/how_to_read_kafka_i_mean_where_to_start_sequence/",
          ),
        ],
      },
      {
        id: "kafka-father",
        number: "05",
        title: "Letter to His Father",
        author: "Franz Kafka",
        original: "Brief an den Vater",
        date: "1919 / 1952",
        written: "1919",
        genre: "Undelivered letter",
        status: "Never reached its addressee",
        motif: "Table / voice / scale",
        themes: ["FEAR", "FAMILY POWER", "SELF-DEFENSE"],
        color: "#69564b",
        foil: "#ead6b5",
        summary:
          "A son answers the question 'Why are you afraid of me?' across a hundred pages that his father will never read.",
        body: [
          "Kafka begins with a question posed by Hermann Kafka and builds an inventory of fear: the dinner table, the family shop, rules enforced and then ignored by the person who made them. The letter is precise enough to feel forensic, yet it repeatedly admits that memory, temperament, and the son's own choices complicate the charge.",
          "No simple villain emerges. Hermann appears enormous because the child experiences him as the measure of the world; Franz appears both injured and relentless in analysis. The letter tries to construct a courtroom where witness, defendant, prosecutor, and clerk are the same person.",
        ],
        note:
          "Kafka gave the letter to his mother, hoping she would pass it on. She returned it instead. Modern readers therefore encounter an intimate document whose intended reader did not, a fact that adds an ethical unease to its extraordinary candor.",
        discussion: [
          {
            label: "CONFESSION OR LITERATURE?",
            text:
              "Goodreads readers often describe the discomfort of reading a private letter never delivered. Others argue that its careful architecture exceeds autobiography and illuminates the emotional scale of Kafka's fiction.",
          },
          {
            label: "READ IT EARLY",
            text:
              "In r/Kafka reading-order discussions, many recommend the letter near the beginning because it makes recurring fathers, judges, rules, shame, and disproportionate authority newly visible across the stories.",
          },
        ],
        question: "If a letter is never read by its addressee, can it still complete its purpose?",
        sources: [
          goodreads(
            "Bilingual edition and reader reviews",
            "https://www.goodreads.com/book/show/23995376-letter-to-the-father-brief-an-den-vater",
          ),
          reddit(
            "Readers discuss where the letter belongs in a Kafka reading path",
            "https://www.reddit.com/r/Kafka/comments/17be0sf/how_to_read_kafka_i_mean_where_to_start_sequence/",
          ),
        ],
      },
      {
        id: "kafka-hunger",
        number: "06",
        title: "A Hunger Artist",
        author: "Franz Kafka",
        original: "Ein Hungerkünstler",
        date: "1922 / 1924",
        written: "1922",
        genre: "Short story",
        status: "Proofread in his final illness",
        motif: "Cage / audience / hunger",
        themes: ["ART", "COMPULSION", "ATTENTION"],
        color: "#5d3946",
        foil: "#ddc69e",
        summary:
          "The audience loses interest. The performer continues fasting, pursuing a perfection that no witness can confirm.",
        body: [
          "Public fasting was once popular entertainment, but fashion changes. The hunger artist resents the forty-day limit imposed by his impresario because it ends a performance just when, he claims, fasting becomes easy. When the crowds disappear, he joins a circus and continues beyond counting.",
          "The story places artistic devotion beside spectacle, self-erasure, and compulsion. The artist wants perfect recognition while insisting that no audience can understand him. His last explanation changes the work again: perhaps his celebrated discipline was also an inability to find nourishment.",
        ],
        note:
          "Kafka corrected proofs for the collection while tuberculosis made eating increasingly difficult. Biography does not solve the story, but it makes the combination of black comedy, bodily extremity, and artistic self-suspicion especially difficult to separate.",
        discussion: [
          {
            label: "VALIDATION IN A SHORT ATTENTION AGE",
            text:
              "Recent Reddit readers find the story uncannily modern: an artist turns deprivation into content while an audience continually demands a new spectacle. The cage resembles both platform and trap.",
          },
          {
            label: "DEVOTION OR COMPULSION?",
            text:
              "Another discussion asks whether the artist is misunderstood or simply unable to do otherwise. That reading shifts attention from society's failure to appreciate art toward the artist's failure to understand his own hunger.",
          },
        ],
        question: "If no one watches and no one believes, must art continue proving itself?",
        sources: [
          goodreads("Story page and reader reviews", "https://www.goodreads.com/book/show/24326197-a-hunger-artist"),
          reddit(
            "Readers discuss validation, obsession, and the ending",
            "https://www.reddit.com/r/Kafka/comments/1rehiyv/discussion_on_hunger_artist/",
          ),
        ],
      },
      {
        id: "kafka-diaries",
        number: "07",
        title: "Diaries & Fragments",
        author: "Franz Kafka",
        original: "Tagebücher & Fragmente",
        date: "1909–23 / POSTH.",
        written: "1909",
        genre: "Diaries and fragments",
        status: "Edited and translated posthumously",
        motif: "Night / notebook / interruption",
        themes: ["DRAFTING", "SELF-SCRUTINY", "UNFINISHED FORM"],
        color: "#73522f",
        foil: "#edd5a1",
        summary:
          "Dreams, theatre notes, complaints, jokes, and abandoned openings reveal a desk where literature is always beginning again.",
        body: [
          "The diaries are not a continuous autobiography. They move between daily observation, travel, dreams, reading, anxiety, and attempts at fiction. A sentence may record an evening with friends and then tilt into a story whose destination Kafka does not yet know.",
          "Earlier editions were shaped by Max Brod's selection and censorship. Newer complete translations restore names, roughness, repetitions, and intimate material that had been removed. The result is less a polished monument than a working surface: literature forming beside fatigue, desire, employment, and doubt.",
        ],
        note:
          "Reading the notebooks changes the meaning of 'unfinished.' Fragments are not merely ruins of absent masterpieces; they show interruption as Kafka's recurring method. A beginning can be exact, alive, and complete in its refusal to become a conventional whole.",
        discussion: [
          {
            label: "THE UNPOLISHED KAFKA",
            text:
              "Goodreads readers of the uncensored translation value its rough edges and vulnerability, while others find the mundane entries difficult. The disagreement is useful: a diary is not obliged to behave like a novel.",
          },
          {
            label: "A WRITER WATCHING HIMSELF WRITE",
            text:
              "Readers often approach the diaries as a creative laboratory. What fascinates them is not a hidden key to the fiction, but the repeated spectacle of Kafka testing a sentence, doubting it, and beginning again.",
          },
        ],
        question: "Is a text without an ending a failed work, or a door still waiting for us?",
        sources: [
          goodreads(
            "Complete uncensored diaries and reader reviews",
            "https://www.goodreads.com/en/book/show/55836585-the-diaries-of-franz-kafka",
          ),
          goodreads(
            "Earlier diary editions and reception",
            "https://www.goodreads.com/en/book/show/17686",
          ),
        ],
      },
      {
        id: "kafka-judgment",
        number: "08",
        title: "The Judgment",
        author: "Franz Kafka",
        original: "Das Urteil",
        date: "1912 / 1913",
        written: "1912",
        genre: "Short story",
        status: "Published in his lifetime",
        motif: "Letter / father / bridge",
        themes: ["PATERNAL LAW", "DOUBLED SELF", "SUDDEN SENTENCE"],
        color: "#77422f",
        foil: "#e2bd81",
        summary:
          "A quiet conversation between father and son accelerates until a sentence becomes a verdict and a verdict becomes an action.",
        body: [
          "Georg Bendemann has written to a friend abroad about his engagement. When he enters his father's room, ordinary questions about the letter turn into an unstable contest over memory, loyalty, business, and strength. The apparently feeble father rises into terrifying authority.",
          "The story moves with dream logic but never abandons domestic detail. Accusations arrive without evidence and are accepted with catastrophic speed. Georg's distant friend can be read as rival, abandoned self, or invention; the father can be parent, judge, or the voice that converts guilt into command.",
        ],
        note:
          "Kafka wrote the story in a single overnight session and later described the experience as a breakthrough. Its velocity remains visible: the narrative does not gradually explain a conflict but discovers its judgment while racing toward it.",
        discussion: [
          {
            label: "A STORY THAT ATTACKS",
            text:
              "Goodreads readers repeatedly emphasize the physical force and abruptness of the ending. Many experience the tale less as a puzzle to decode than as a demonstration of how an inherited voice can seize control.",
          },
          {
            label: "THE FATHER EXPANDS",
            text:
              "Readers connect the father's sudden enlargement to Letter to His Father: authority does not need consistent evidence when the child has already accepted its power to define the world.",
          },
        ],
        question: "At what moment does another person's accusation become our own command?",
        sources: [
          goodreads(
            "Story page and reader reviews",
            "https://www.goodreads.com/en/book/show/12361530-the-judgement",
          ),
          reddit(
            "Kafka readers compare the major short stories",
            "https://www.reddit.com/r/Kafka/comments/ue0ssq/any_recommendations_on_which_short_story_to_read/",
          ),
        ],
      },
      {
        id: "kafka-penal-colony",
        number: "09",
        title: "In the Penal Colony",
        author: "Franz Kafka",
        original: "In der Strafkolonie",
        date: "1914 / 1919",
        written: "1914",
        genre: "Short story",
        status: "Published in his lifetime",
        motif: "Machine / inscription / sentence",
        themes: ["PUNISHMENT", "TECHNOLOGY", "OBEDIENCE"],
        color: "#4e322b",
        foil: "#d7b783",
        summary:
          "A machine writes the broken law into a prisoner's body. Its operator calls the process beautiful.",
        body: [
          "An explorer visits a penal colony and is invited to witness an execution. The condemned man does not know his sentence and has had no chance to defend himself. An officer enthusiastically explains an apparatus designed to inscribe the violated command into the prisoner's flesh over twelve hours.",
          "The old commandant's ritual has fallen out of favor, but nobody directly dismantles it. The explorer's detached disapproval, the officer's devotion, and the prisoner's confusion expose different ways people coexist with institutional violence. Procedure makes cruelty legible while making responsibility difficult to locate.",
        ],
        note:
          "Kafka drafted the story as mechanized warfare transformed Europe. He also worked with industrial accident reports. The apparatus therefore joins legal, religious, bureaucratic, and industrial languages without collapsing into a single allegory.",
        discussion: [
          {
            label: "TRADITION LOVES ITS MACHINE",
            text:
              "Reddit readers often focus on the officer's intimate attachment to the apparatus. He defends not only a punishment but the identity and belonging the old system gave him.",
          },
          {
            label: "WHO WILL OBJECT FIRST?",
            text:
              "Another thread reads the colony as a study of collective hesitation: many dislike the ritual, yet change becomes possible only when someone with sufficient authority makes dissent safe.",
          },
        ],
        question: "Can a procedure distribute responsibility so widely that no one feels responsible?",
        sources: [
          goodreads("Story page and reader reviews", "https://www.goodreads.com/book/show/581552.In_the_Penal_Colony"),
          reddit(
            "Readers debate the machine, tradition, and institutional violence",
            "https://www.reddit.com/r/Kafka/comments/1jaqn6q/i_just_read_in_the_penal_colonywhy/",
          ),
        ],
      },
      {
        id: "kafka-country-doctor",
        number: "10",
        title: "A Country Doctor",
        author: "Franz Kafka",
        original: "Ein Landarzt",
        date: "1917 / 1919",
        written: "1916",
        genre: "Story collection",
        status: "Published in his lifetime",
        motif: "Snow / wound / impossible duty",
        themes: ["CARE", "IMPOSSIBLE DEMAND", "EXPOSURE"],
        color: "#31515a",
        foil: "#d8c59a",
        summary:
          "A doctor is summoned through a blizzard, arrives by impossible horses, and discovers that professional duty offers no protection.",
        body: [
          "A country doctor cannot reach a patient ten miles away until a mysterious groom produces two horses. The miraculous transport creates another danger at home, where the groom remains with the doctor's servant Rosa. At the patient's bedside, the doctor first finds no illness and then discovers an enormous wound.",
          "The village demands a cure while treating the healer as part of the ritual. Undressed and placed beside the patient, the doctor becomes exposed, implicated, and powerless. His return journey stretches into an endless failure, with duty behind him and home no longer recoverable.",
        ],
        note:
          "The collection moves through advocates, messengers, animals, doctors, and emperors. Again and again a role promises authority but delivers helplessness. Expertise exists, yet the world asks it to repair conditions no expertise can contain.",
        discussion: [
          {
            label: "A PROFESSIONAL NIGHTMARE",
            text:
              "Goodreads readers often approach the central story as a dream of impossible responsibility: the doctor is blamed for arriving late, for failing to cure, and for accepting the call at all.",
          },
          {
            label: "MORBID AND COMIC",
            text:
              "Kafka readers recommend the collection for the combination that summaries miss: grotesque wounds and bureaucratic dread arrive with slapstick timing, as though catastrophe has perfect comic rhythm.",
          },
        ],
        question: "What happens when care is demanded as a miracle rather than offered as a human limit?",
        sources: [
          goodreads("Collection page and reader reviews", "https://www.goodreads.com/book/show/221524.A_Country_Doctor"),
          reddit(
            "Readers recommend and compare Kafka's short fiction",
            "https://www.reddit.com/r/Kafka/comments/ue0ssq/any_recommendations_on_which_short_story_to_read/",
          ),
        ],
      },
      {
        id: "kafka-before-law",
        number: "11",
        title: "Before the Law",
        author: "Franz Kafka",
        original: "Vor dem Gesetz",
        date: "1914 / 1915",
        written: "1914",
        genre: "Parable",
        status: "Published in his lifetime",
        motif: "Gate / waiting / permission",
        themes: ["ACCESS", "DELAY", "AUTHORITY"],
        color: "#403c37",
        foil: "#c9b88f",
        summary:
          "A man waits his whole life at an entrance made only for him. The door closes when he can no longer use it.",
        body: [
          "A man from the country asks a doorkeeper for admission to the law. He is told that entry is not possible now. The door remains open; the man receives a stool and waits. He asks questions, offers bribes, studies the doorkeeper, and spends the rest of his life converting 'not now' into permanent obedience.",
          "At the end he learns that the entrance was intended only for him. The revelation can make the gatekeeper cruel, the man passive, the law inaccessible, or all three at once. Kafka's smallest architecture generates an inexhaustible argument about permission.",
        ],
        note:
          "Kafka published the parable independently and later placed it near the center of The Trial. Inside the novel, a priest and Josef K. debate its interpretation without resolving it. The text contains its own warning against a final explanation.",
        discussion: [
          {
            label: "THE GATEKEEPER NEVER MOVES",
            text:
              "Some Reddit readers emphasize that the guard does not physically stop the man. The parable then becomes a terrifying account of authority working through anticipation rather than force.",
          },
          {
            label: "A CATCH WITHOUT AN EXIT",
            text:
              "Goodreads readers divide among legal, religious, existential, and bureaucratic readings. Their common experience is circularity: every explanation seems to recreate the doorway it hoped to pass.",
          },
        ],
        question: "How long can 'not yet' govern us before it becomes indistinguishable from 'never'?",
        sources: [
          goodreads("Parable page and reader reviews", "https://www.goodreads.com/book/show/36275000-before-the-law"),
          reddit(
            "Readers debate the parable inside The Trial",
            "https://www.reddit.com/r/Kafka/comments/18vovas/just_finished_my_first_kafka_the_trial_trying_to/",
          ),
        ],
      },
      {
        id: "kafka-burrow",
        number: "12",
        title: "The Burrow",
        author: "Franz Kafka",
        original: "Der Bau",
        date: "1923–24 / 1931",
        written: "1923",
        genre: "Unfinished story",
        status: "Published posthumously",
        motif: "Tunnel / hiss / defense",
        themes: ["SECURITY", "PARANOIA", "PRIVATE WORLD"],
        color: "#554538",
        foil: "#d6c099",
        summary:
          "A creature perfects its shelter until maintaining safety becomes the most complete form of danger.",
        body: [
          "An unnamed burrowing creature has built an elaborate underground system with false entrances, food stores, and a fortified central chamber. It admires the construction, leaves to inspect it from outside, then cannot return without imagining that an enemy is watching.",
          "A faint sound begins. Every tunnel becomes evidence, every defensive choice a possible mistake. The creature's intelligence cannot distinguish precaution from panic because the burrow magnifies both. A home engineered to eliminate vulnerability becomes an instrument for hearing threat everywhere.",
        ],
        note:
          "The surviving manuscript breaks off rather than concludes. That interruption is uniquely cruel here: the expected invader never appears, and anxiety receives neither confirmation nor relief. The burrow remains perfect only as a system for producing vigilance.",
        discussion: [
          {
            label: "THE INTERNAL WORLD",
            text:
              "One r/Kafka analysis treats the tunnels as an inner life defended against the outside. The larger and more intricate that protected self becomes, the harder it is to inhabit without fear.",
          },
          {
            label: "SECURITY AS A STATE OF MIND",
            text:
              "Goodreads readers connect the creature to primordial fear, political fortification, and private anxiety. They disagree about the threat but agree that complete safety has become the creature's consuming predator.",
          },
        ],
        question: "When does protection stop sheltering a life and begin replacing it?",
        sources: [
          goodreads("Story page and reader reviews", "https://goodreads.com/book/show/16168254.The_Burrow"),
          reddit(
            "A reader analyzes the burrow as an internal world",
            "https://www.reddit.com/r/Kafka/comments/pfq4ot/my_analysis_of_kafkas_the_burrow/",
          ),
        ],
      },
    ],
  },
  {
    id: "after-kafka",
    number: "02",
    shortTitle: "AFTER KAFKA",
    title: "Strange New Worlds",
    subtitle: "Ten contemporary echoes · 2007—2023",
    mark: "A",
    accent: "#47766f",
    glow: "#2d625e",
    footer: "THE PARALLEL CABINET · TEN NEW WAYS TO FEEL THE WALLS MOVE",
    description:
      "Ten newer books selected through Goodreads reception and reader discussion: work, bodies, systems, artificial minds, and beautiful rooms that will not let us leave.",
    volumes: [
      {
        id: "after-convenience-store-woman",
        number: "01",
        title: "Convenience Store Woman",
        author: "Sayaka Murata",
        original: "Konbini Ningen",
        date: "2016 / ENG. 2018",
        written: "2016",
        genre: "Novel",
        status: "Translated by Ginny Tapley Takemori",
        motif: "Manual / uniform / store",
        themes: ["WORK", "NORMALITY", "SELF-INVENTION"],
        color: "#d36c52",
        foil: "#f6e7bd",
        summary:
          "Keiko understands the convenience store perfectly. The world outside keeps insisting that happiness must look like something else.",
        body: [
          "At thirty-six, Keiko Furukura has worked in the same Tokyo convenience store for eighteen years. The store supplies clear scripts for greeting, dress, movement, and care. Outside it, family and friends treat her unmarried life and part-time job as symptoms requiring a cure.",
          "Murata's deadpan comedy refuses a simple opposition between authentic self and corporate conformity. Keiko borrows voices and clothes from coworkers, yet the store is also the place where she experiences competence, equality, and sensory belonging. A prescribed role can be both shelter and machine.",
        ],
        note:
          "This is the most direct bridge from Gregor Samsa to the parallel shelf. Both protagonists expose the way employment organizes personhood. The difference is crucial: Keiko can speak, choose, and return to the role that others consider beneath a proper life.",
        discussion: [
          {
            label: "SELF-ACCEPTANCE",
            text:
              "Many Reddit readers see Keiko as neurodivergent-coded and read the ending as an affirmation that a modest, unconventional life can be fulfilling on its own terms.",
          },
          {
            label: "OR SELF-ERASURE?",
            text:
              "Other readers are unsettled by the same ending. If the store supplies Keiko's voice, body, schedule, and purpose, they ask whether she rejects conformity or perfects a corporate version of it.",
          },
        ],
        question: "Can a system be both the place that uses us and the place where we feel most ourselves?",
        sources: [
          goodreads("Book page and 55,000+ reader reviews", "https://www.goodreads.com/book/show/58040270-convenience-store-woman"),
          reddit(
            "Readers debate fulfillment, neurodivergence, and labor",
            "https://www.reddit.com/r/books/comments/1qkm0k7/has_anyone_read_convinience_store_woman_what_are/",
          ),
        ],
      },
      {
        id: "after-factory",
        number: "02",
        title: "The Factory",
        author: "Hiroko Oyamada",
        original: "Kōjō",
        date: "2010 / ENG. 2019",
        written: "2010",
        genre: "Novella",
        status: "Translated by David Boyd",
        motif: "Moss / paper / campus",
        themes: ["MEANINGLESS WORK", "SCALE", "DISSOLVING REALITY"],
        color: "#b95f68",
        foil: "#f3d9b2",
        summary:
          "Three workers perform tiny tasks inside an organization so large that factory, city, and world become impossible to separate.",
        body: [
          "One worker shreds documents, another proofreads text nobody seems to read, and a third studies moss across a sprawling industrial campus. Their jobs are specific but their purposes remain inaccessible. Time passes unevenly as the factory expands into housing, transit, wildlife, and weather.",
          "Oyamada writes corporate alienation with a flat, comic precision that lets strangeness seep in gradually. Birds evolve, identities blur, and years may have passed without the narrators noticing. The factory does not imprison them by force; it absorbs the distinction between employment and life.",
        ],
        note:
          "Goodreads and the publisher both place the novella in a Kafkaesque lineage, but its contemporary horror is distinct: outsourced tasks, temporary contracts, and harmless busywork make the institution feel less like a court than an ecosystem.",
        discussion: [
          {
            label: "HILARIOUSLY RELATABLE",
            text:
              "Reddit readers with corporate experience often call the absurd tasks funny because their lack of purpose feels recognizable. The surrealism enlarges sensations already present in ordinary office life.",
          },
          {
            label: "DELIBERATELY INDISTINCT",
            text:
              "Other readers are divided by the similar voices and wall-like passages. What frustrates them may be part of the design: individual workers become difficult to distinguish inside standardized work.",
          },
        ],
        question: "Where does the workplace end when it has trained us how to notice everything?",
        sources: [
          goodreads("Book page and reader reviews", "https://www.goodreads.com/en/book/show/43862305-the-factory"),
          reddit(
            "Readers discuss humor, structure, and corporate allegory",
            "https://www.reddit.com/r/books/comments/n1fnn6/the_factory_by_hiroko_oyamada/",
          ),
        ],
      },
      {
        id: "after-severance",
        number: "03",
        title: "Severance",
        author: "Ling Ma",
        original: "Severance",
        date: "2018",
        written: "2018",
        genre: "Novel",
        status: "Published by Farrar, Straus and Giroux",
        motif: "Office / fever / repetition",
        themes: ["ROUTINE", "CAPITAL", "MEMORY"],
        color: "#9b4952",
        foil: "#f0cfab",
        summary:
          "The apocalypse arrives, but Candace keeps reporting to the office. Habit survives longer than the world that assigned it.",
        body: [
          "Candace Chen works in Bible production in Manhattan when Shen Fever empties the city. The infected repeat familiar routines until their bodies fail: setting tables, folding clothes, returning to motions severed from purpose. Candace continues commuting and documenting the abandoned city.",
          "The novel moves between pandemic survival, immigrant memory, global manufacturing, and millennial work. Repetition is not simply oppression; it is also how homes and families are remembered. Ling Ma makes nostalgia both an archive and a contagion.",
        ],
        note:
          "Published before COVID-19, Severance later acquired an eerie topical afterlife. Its deeper connection to Kafka lies not in prediction but in tone: catastrophe is processed through contracts, office attendance, and procedures that continue after their reason has vanished.",
        discussion: [
          {
            label: "CONTEMPLATIVE, NOT PLOT-DRIVEN",
            text:
              "Reddit readers who love the book praise its biting, reflective pace and the way immigrant and millennial experience reshape a familiar dystopian frame.",
          },
          {
            label: "THE COMFORT OF ROUTINE",
            text:
              "Discussion repeatedly returns to the infected rituals. Readers disagree over whether routine is the disease, a coping mechanism, or the fragile material from which identity and memory are built.",
          },
        ],
        question: "If the world ends and the schedule remains, which one was governing us?",
        sources: [
          goodreads("Book page and reader reviews", "https://www.goodreads.com/book/show/40222292-severance"),
          reddit(
            "Readers discuss its contemplative dystopia and immigrant experience",
            "https://www.reddit.com/r/bookofthemonthclub/comments/nw8aus/severance_by_ling_ma/",
          ),
        ],
      },
      {
        id: "after-employees",
        number: "04",
        title: "The Employees",
        author: "Olga Ravn",
        original: "De ansatte",
        date: "2018 / ENG. 2020",
        written: "2018",
        genre: "Workplace novel",
        status: "Translated by Martin Aitken",
        motif: "Statements / objects / ship",
        themes: ["PRODUCTIVITY", "HUMANNESS", "TESTIMONY"],
        color: "#4e6770",
        foil: "#dce3d1",
        summary:
          "Human and humanoid workers give anonymous statements. Management listens for deviations; strange objects teach the crew to desire.",
        body: [
          "Aboard the Six Thousand Ship, a committee records statements from human and humanoid employees after the arrival of mysterious objects from a planet called New Discovery. The testimonies are brief, anonymous, sensual, contradictory, and increasingly resistant to the language of workplace assessment.",
          "The ship classifies bodies by origin and labor value, yet contact with smell, texture, memory, and longing disrupts those categories. Humans miss Earth; constructed workers imagine forms of attachment they were not designed to possess. Management treats every awakening as a workflow problem.",
        ],
        note:
          "The novel grew from text written for an art installation, which helps explain why the objects feel less like plot devices than provocations. Kafka's clerk has become a future employee survey: the institution asks workers to speak, then uses speech to measure their fitness.",
        discussion: [
          {
            label: "A POEM DISGUISED AS HR",
            text:
              "Reddit readers describe the statements as almost poetic. They enjoy assembling character and mutiny from partial reports rather than receiving a continuous, authoritative narrative.",
          },
          {
            label: "WHO GETS TO BE A PERSON?",
            text:
              "Goodreads discussion often centers on the reversal between humans and humanoids. Productivity does not prove humanity; longing, useless attachment, and grief become more persuasive evidence.",
          },
        ],
        question: "What part of a worker becomes dangerous the moment it cannot be measured?",
        sources: [
          goodreads("Book page and reader reviews", "https://www.goodreads.com/book/show/61340209-the-employees"),
          reddit(
            "Readers discuss the anonymous, poetic statements",
            "https://www.reddit.com/r/BookDiscussions/comments/1scpnyv/the_employees/",
          ),
        ],
      },
      {
        id: "after-piranesi",
        number: "05",
        title: "Piranesi",
        author: "Susanna Clarke",
        original: "Piranesi",
        date: "2020",
        written: "2020",
        genre: "Novel",
        status: "Women's Prize winner",
        motif: "House / tide / statues",
        themes: ["LABYRINTH", "MEMORY", "WONDER"],
        color: "#315d62",
        foil: "#e5d3a2",
        summary:
          "An infinite house can be prison, cosmos, and beloved home at once. Its tides erase certainty but not wonder.",
        body: [
          "Piranesi lives in a House of endless halls, statues, clouds, and tides. He records its weather and cares for its dead. Another person visits twice a week and recruits him into a search for secret knowledge. Gradually, the journal reveals absences in Piranesi's memory and evidence of a world beyond the House.",
          "Clarke makes the labyrinth both material and psychological without reducing one to the other. The House is a site of captivity, but Piranesi's attention to birds, stone, and water is not false. Recovering a stolen identity does not require despising the world in which that altered self learned to live.",
        ],
        note:
          "This shelf places Piranesi beside The Castle and The Burrow: three architectures that organize a mind. Clarke's crucial variation is tenderness. The labyrinth contains exploitation, but it also sustains knowledge that cannot be carried out as a simple solution.",
        discussion: [
          {
            label: "THE HOUSE IS A CHARACTER",
            text:
              "Many Reddit readers say atmosphere matters more than explanation. They would happily remain in the halls, treating the book as an experience of wonder rather than a mystery waiting to be solved.",
          },
          {
            label: "DOES THE ANSWER SHRINK THE MAZE?",
            text:
              "Others find the revelation predictable or feel it drains the House of mystery. The disagreement asks whether solving a puzzle completes an imagined world or makes it smaller.",
          },
        ],
        question: "Can we leave a place of captivity without declaring that everything it gave us was unreal?",
        sources: [
          goodreads("Book page and 86,000+ reader reviews", "https://www.goodreads.com/book/show/48317384-piranesi"),
          reddit(
            "A divided discussion of atmosphere, puzzle, and payoff",
            "https://www.reddit.com/r/books/comments/1n2p5eg/piranesi_susanna_clarke_2020/",
          ),
        ],
      },
      {
        id: "after-klara",
        number: "06",
        title: "Klara and the Sun",
        author: "Kazuo Ishiguro",
        original: "Klara and the Sun",
        date: "2021",
        written: "2021",
        genre: "Novel",
        status: "Booker Prize longlist",
        motif: "Window / sun / artificial friend",
        themes: ["CARE", "REPLACEMENT", "BELIEF"],
        color: "#bb6b3f",
        foil: "#f4e1aa",
        summary:
          "Klara observes human love with extraordinary care. Humans observe Klara and wonder how completely care can be copied.",
        body: [
          "Klara is an Artificial Friend waiting in a store to be chosen. Her solar-powered perception divides scenes into boxes, and she develops a private faith in the Sun's nourishment. When she joins the family of an ill teenager, her gift for observation becomes part companionship and part experiment.",
          "Ishiguro withholds much of the world's explanation: genetic lifting, isolated education, and technological displacement appear as clues inside Klara's limited understanding. The central question is not whether a machine can imitate a person, but whether human love resides in an irreplaceable interior or in the people who continue to love.",
        ],
        note:
          "Klara resembles several Kafka narrators in her obedience to a role she did not design. Yet she is not merely trapped. Her belief and devotion produce choices, sacrifices, and interpretations that the humans around her cannot fully predict.",
        discussion: [
          {
            label: "A CARETAKER'S DEVOTION",
            text:
              "Some Reddit readers find the ending beautiful and devastating: Klara completes the purpose she chose and remembers without resentment. They read her as a sensitive portrait of care.",
          },
          {
            label: "A PERFECTLY DISPOSABLE FRIEND",
            text:
              "Others see the same ending as an indictment. Klara's lack of outrage does not make her abandonment gentle; it reveals how easily humans accept devotion from a being designed not to protest.",
          },
        ],
        question: "Does a being's willingness to be used make our use of it less troubling?",
        sources: [
          goodreads("Book page and 52,000+ reader reviews", "https://www.goodreads.com/en/book/show/54120408-klara-and-the-sun"),
          reddit(
            "Readers debate love, faith, care, and the ending",
            "https://www.reddit.com/r/books/comments/m3n0yr/thoughts_on_klara_and_the_sun_by_kazuo_ishiguro/",
          ),
        ],
      },
      {
        id: "after-vegetarian",
        number: "07",
        title: "The Vegetarian",
        author: "Han Kang",
        original: "Chaesikjuuija",
        date: "2007 / ENG. 2015",
        written: "2007",
        genre: "Novel",
        status: "Translated by Deborah Smith",
        motif: "Meat / plant / body",
        themes: ["BODILY AUTONOMY", "PATRIARCHY", "REFUSAL"],
        color: "#47644a",
        foil: "#e2d9ae",
        summary:
          "Yeong-hye refuses meat. Everyone around her treats one private decision as an invitation to occupy her body.",
        body: [
          "After violent dreams, Yeong-hye stops eating meat. Her husband, father, brother-in-law, and sister narrate what follows; Yeong-hye herself is never granted a conventional controlling voice. Her refusal becomes the surface onto which others project shame, desire, diagnosis, art, and duty.",
          "The wish to become plant-like can look like escape, illness, protest, or all at once. Han Kang does not offer a clean heroic liberation. Instead, the novel shows how thoroughly a body can be claimed by family and social order, and how self-erasure may appear when every other form of refusal is overruled.",
        ],
        note:
          "Beside The Metamorphosis, the novel reverses the direction of transformation. Gregor awakens in another body; Yeong-hye moves deliberately away from the category of human that others insist she perform. Both become less audible as interpretation gathers around them.",
        discussion: [
          {
            label: "NOT A BOOK ABOUT DIET",
            text:
              "Reddit discussions repeatedly move beyond vegetarianism toward patriarchy, coercion, and the violence surrounding a woman's attempt to decide what enters her body.",
          },
          {
            label: "WHO IS ALLOWED TO NARRATE HER?",
            text:
              "Goodreads readers are divided by the three-part structure. Some find Yeong-hye's missing viewpoint ethically powerful; others feel the novel repeats the very silencing it depicts.",
          },
        ],
        question: "What form can refusal take when every spoken 'no' is translated by someone else?",
        sources: [
          goodreads("Book page and 63,000+ reader reviews", "https://www.goodreads.com/book/show/24377476-the-vegetarian"),
          reddit(
            "Readers discuss patriarchy, mental illness, and meaning",
            "https://www.reddit.com/r/books/comments/a0aik3/is_there_a_deeper_meaning_to_the_vegetarian_by/",
          ),
        ],
      },
      {
        id: "after-annihilation",
        number: "08",
        title: "Annihilation",
        author: "Jeff VanderMeer",
        original: "Southern Reach · I",
        date: "2014",
        written: "2014",
        genre: "Novel",
        status: "Southern Reach series, volume I",
        motif: "Border / tower / spores",
        themes: ["ECOLOGY", "TRANSFORMATION", "UNKNOWING"],
        color: "#244d46",
        foil: "#cae0b3",
        summary:
          "Area X will not explain itself in human terms. The biologist's strength may be her willingness to stop asking it to.",
        body: [
          "Four unnamed specialists cross the border into Area X on the twelfth expedition. Their instruments, memories, and commands prove unreliable. The biologist discovers a structure that may be tower or tunnel, living words written along its wall, and a transformation that begins before she can decide whether it is contamination.",
          "VanderMeer withholds stable categories: pristine nature and ecological disaster, self and double, observation and infection. The biologist's distance from other people makes her a difficult partner but an unusually receptive witness. She does not conquer the unknown; she changes the terms on which knowing matters.",
        ],
        note:
          "Kafka's institutions distort language until the individual cannot appeal. Area X distorts the individual and makes appeal irrelevant. Both worlds resist explanation, but Annihilation asks whether the desire to preserve a fixed human boundary is itself part of the failure.",
        discussion: [
          {
            label: "MYSTERY AS THE POINT",
            text:
              "Many Reddit readers love the information VanderMeer chooses not to reveal. They prefer the first novel as a complete encounter with the unknown rather than a problem the later series must solve.",
          },
          {
            label: "STERILE REPORT, INTIMATE SELF",
            text:
              "Readers are drawn to the diary-like scientific voice. Its apparent distance gradually exposes isolation, marriage, and a desire to surrender control to something larger than the self.",
          },
        ],
        question: "Can observation remain neutral when the world we observe is already rewriting us?",
        sources: [
          goodreads("Book page and 39,000+ reader reviews", "https://www.goodreads.com/book/show/17830944-annihilation"),
          reddit(
            "Readers discuss ambiguity, isolation, and ecological awe",
            "https://www.reddit.com/r/books/comments/yfpryl/annihilation_by_jeff_vandermeer/",
          ),
        ],
      },
      {
        id: "after-prophet-song",
        number: "09",
        title: "Prophet Song",
        author: "Paul Lynch",
        original: "Prophet Song",
        date: "2023",
        written: "2023",
        genre: "Novel",
        status: "Booker Prize winner",
        motif: "Door / state / flight",
        themes: ["AUTHORITARIANISM", "FAMILY", "DISBELIEF"],
        color: "#303c46",
        foil: "#ddd0ad",
        summary:
          "The state changes one procedure at a time. Eilish keeps trying to preserve an ordinary family life after ordinary has become impossible.",
        body: [
          "Two officers arrive at Eilish Stack's Dublin home to question her trade-unionist husband. Institutions then narrow around the family: arrest, emergency powers, disappearing neighbors, disrupted schools, checkpoints, and war. Eilish's choices remain domestic and immediate even as the political order collapses.",
          "Long sentences and compressed paragraphs deny the reader comfortable distance. The novel is less interested in explaining a fictional regime than in the lag between evidence and acceptance. A person can understand each new danger while still acting as though the previous world might return.",
        ],
        note:
          "Placed beside The Trial, the novel makes an invisible charge brutally visible. Yet the continuity is the same administrative drift: authority enters through routine contacts, and the victim spends precious time assuming that an institution must still contain a reasonable listener.",
        discussion: [
          {
            label: "FORM AS PRESSURE",
            text:
              "Some Reddit readers feel the paragraphless flow creates breathless entrapment. Others experience it as a gimmick that blocks attachment to the characters.",
          },
          {
            label: "TIMELY OR TOO FAMILIAR?",
            text:
              "Readers agree on the novel's relevance to authoritarianism and displacement but divide over whether its near-future Ireland produces new insight or mainly relocates familiar dystopian history.",
          },
        ],
        question: "How much evidence do we demand before the life we planned becomes the danger we must leave?",
        sources: [
          goodreads("Book page and reader reviews", "https://www.goodreads.com/book/show/158875813-prophet-song"),
          reddit(
            "Readers debate the prose, characters, and political urgency",
            "https://www.reddit.com/r/books/comments/1c31tus/prophet_song/",
          ),
        ],
      },
      {
        id: "after-orbital",
        number: "10",
        title: "Orbital",
        author: "Samantha Harvey",
        original: "Orbital",
        date: "2023",
        written: "2023",
        genre: "Novel",
        status: "Booker Prize winner",
        motif: "Orbit / routine / blue planet",
        themes: ["PERSPECTIVE", "REPETITION", "FRAGILE EARTH"],
        color: "#31516d",
        foil: "#e4d9b7",
        summary:
          "Six people circle Earth sixteen times in one day. Repetition turns confinement into a new scale of attention.",
        body: [
          "Six astronauts and cosmonauts move through one day on a space station: exercise, experiments, dehydrated meals, sleep, messages from home. Beneath them, a typhoon gathers while sixteen sunrises and sunsets reorder any ordinary sense of time.",
          "Harvey's plot is deliberately slight. The drama lies in perspective: borders disappear, weather acquires planetary scale, and private grief travels beside orbital routine. The station is both advanced machinery and a small workplace whose employees must maintain bodies that Earth no longer maintains for them.",
        ],
        note:
          "This final volume opens the cabinet outward. Kafka's characters search for a center they cannot reach; Orbital removes the center from view. Distance does not solve politics or grief, but it reveals how temporary every enclosure looks against a shared planet.",
        discussion: [
          {
            label: "BEAUTY AT MACRO AND MICRO SCALE",
            text:
              "Readers who champion the book praise its imagery and the movement between planetary awe and small bodily routines. Minimal plot becomes a form of sustained attention.",
          },
          {
            label: "NOTHING HAPPENS",
            text:
              "Other Reddit and Goodreads readers find the repetition inert. Their objection clarifies the experiment: can seeing differently constitute an event, or must a novel change the situation it observes?",
          },
        ],
        question: "How far away must we travel before attention itself begins to feel like action?",
        sources: [
          goodreads("Book page and 28,000+ reader reviews", "https://www.goodreads.com/book/show/123314421-orbital"),
          reddit(
            "Readers react to its Booker win, imagery, and minimal plot",
            "https://www.reddit.com/r/books/comments/1gpwq0d/orbital_by_samantha_harvey_wins_the_booker_prize/",
          ),
        ],
      },
    ],
  },
];

export const totalVolumes = collections.reduce(
  (total, collection) => total + collection.volumes.length,
  0,
);
