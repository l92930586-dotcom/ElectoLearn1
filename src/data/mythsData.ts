export type Myth = {
  id: string;
  myth: string;
  fact: string;
  explanation: string;
};

export const mythsData: Myth[] = [
  {
    id: "myth-1",
    myth: "You can vote online in general elections.",
    fact: "False. Voting in general elections must be done in person at a polling station or via postal ballot (for specific eligible groups).",
    explanation: "To ensure security, secrecy, and prevent coercion, remote online voting is not currently implemented for general elections in most major democracies like India, the US, or the UK."
  },
  {
    id: "myth-2",
    myth: "If you don't vote, your citizenship can be revoked.",
    fact: "False. Voting is a right and a civic duty, but it is not legally mandatory to maintain citizenship.",
    explanation: "While some countries (like Australia) have compulsory voting and issue fines for not voting, democracies like India, the US, and the UK do not penalize citizens for not casting a ballot."
  },
  {
    id: "myth-3",
    myth: "EVMs can be easily hacked using Bluetooth or Wi-Fi.",
    fact: "False. Indian EVMs are standalone machines and do not have any wireless communication capabilities.",
    explanation: "The Election Commission of India has repeatedly demonstrated that EVMs are calculators with no network interface (no Bluetooth, Wi-Fi, or internet). This physical isolation makes remote hacking impossible."
  },
  {
    id: "myth-4",
    myth: "NOTA (None Of The Above) can dismiss all candidates and force a re-election.",
    fact: "False. NOTA is a way to register a protest vote, but it does not change the election outcome.",
    explanation: "Even if NOTA gets the highest number of votes in a constituency, the candidate with the second-highest votes (the highest among actual candidates) is declared the winner."
  }
];
