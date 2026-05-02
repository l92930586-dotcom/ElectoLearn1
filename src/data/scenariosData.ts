export type Scenario = {
  id: string;
  title: string;
  description: string;
  options: {
    text: string;
    outcome: string;
    isCorrect: boolean;
  }[];
};

export const scenariosData: Scenario[] = [
  {
    id: "hung-parliament",
    title: "The Hung Parliament",
    description: "The election results are out for the 543 Lok Sabha seats. Party A won 250 seats, Party B won 200 seats, and Party C won 93 seats. The magic number for a majority is 272. No party has reached it. What happens next?",
    options: [
      {
        text: "Party A automatically forms the government because they have the most seats.",
        outcome: "Incorrect. Even though Party A is the single largest party, they do not have a majority (272+). They cannot pass laws or survive a confidence motion alone.",
        isCorrect: false
      },
      {
        text: "The President declares a re-election immediately.",
        outcome: "Incorrect. Re-elections are a last resort because they are extremely expensive and time-consuming. The President will first try to find a viable government.",
        isCorrect: false
      },
      {
        text: "Party A or Party B must form an alliance (coalition) with Party C to reach 272 seats.",
        outcome: "Correct! This is called a Coalition Government. Party A (250) + Party C (93) = 343 seats, or Party B (200) + Party C (93) = 293 seats. Either combination crosses the 272 mark.",
        isCorrect: true
      }
    ]
  },
  {
    id: "resignation",
    title: "The Prime Minister Resigns",
    description: "The Prime Minister, who leads a coalition government, suddenly resigns due to health reasons. What happens to the government?",
    options: [
      {
        text: "The entire Council of Ministers must also resign, and the government falls.",
        outcome: "Correct! The Prime Minister is the head of the Council of Ministers. If the PM resigns or dies, the Council is automatically dissolved. The ruling party/coalition must then elect a new leader to stake claim, or fresh elections might be called.",
        isCorrect: true
      },
      {
        text: "The Deputy Prime Minister automatically takes over for the rest of the term.",
        outcome: "Incorrect. The Indian Constitution does not mandate an automatic succession by a Deputy PM. The ruling party must formally elect a new leader.",
        isCorrect: false
      },
      {
        text: "The opposition party gets a chance to rule.",
        outcome: "Incorrect. The ruling coalition still holds the majority in the house; they just need to choose a new leader.",
        isCorrect: false
      }
    ]
  }
];
