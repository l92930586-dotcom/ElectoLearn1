export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type ElectionStage = {
  id: string;
  title: string;
  shortDescription: string;
  fullExplanation: string;
  realWorldExample: string;
  goDeeper: string;
  quiz: QuizQuestion;
};

export const indiaStages: ElectionStage[] = [
  {
    id: "registration",
    title: "Voter Registration",
    shortDescription: "Getting on the electoral roll to be eligible to vote.",
    fullExplanation: "Before you can vote, your name must be on the electoral roll (voter list). Any Indian citizen who is 18 years or older on the qualifying date can register. The Election Commission of India (ECI) manages this list.",
    realWorldExample: "Imagine trying to enter a concert without a ticket. The voter list is the guest list for the election.",
    goDeeper: "You can register online via the NVSP portal or by filling Form 6 offline. You will receive an EPIC (Elector's Photo Identity Card), commonly known as a Voter ID.",
    quiz: {
      question: "What is the minimum age to be eligible to vote in India?",
      options: ["16", "18", "21", "25"],
      correctAnswer: 1,
      explanation: "Any Indian citizen who has attained the age of 18 years is eligible to vote."
    }
  },
  {
    id: "constituencies",
    title: "Constituencies & Candidates",
    shortDescription: "Dividing the country into voting areas and nominating candidates.",
    fullExplanation: "The country is divided into electoral districts called constituencies. For the Lok Sabha (Parliament), there are 543 constituencies. Each constituency elects one representative (Member of Parliament or MP).",
    realWorldExample: "Think of the country as a large school, and constituencies are the different classrooms. Each classroom elects a class monitor.",
    goDeeper: "Candidates are nominated by political parties or can run independently. They must submit an affidavit detailing their assets, liabilities, and criminal records (if any).",
    quiz: {
      question: "How many elected constituencies are there in the Lok Sabha?",
      options: ["250", "543", "545", "400"],
      correctAnswer: 1,
      explanation: "There are 543 constituencies for the Lok Sabha. (Previously 545, but the 2 Anglo-Indian nominated seats were abolished)."
    }
  },
  {
    id: "campaigning",
    title: "Campaigning & Model Code of Conduct",
    shortDescription: "Parties rally for votes while following strict rules.",
    fullExplanation: "Candidates and parties campaign to convince voters. The ECI enforces the Model Code of Conduct (MCC)—a set of guidelines ensuring free and fair elections. It prevents the ruling party from using government resources for campaigning.",
    realWorldExample: "It's like rules in a sports match. The MCC ensures no team gets an unfair advantage, like the referee making sure the game is played fairly.",
    goDeeper: "The MCC comes into effect the moment the election schedule is announced and stays until the results are declared. Campaigning must stop 48 hours before polling begins.",
    quiz: {
      question: "What does MCC stand for in the context of Indian elections?",
      options: ["Major Candidate Code", "Model Code of Conduct", "Minimum Campaign Cost", "Member of City Council"],
      correctAnswer: 1,
      explanation: "MCC stands for Model Code of Conduct, which ensures a level playing field for all parties."
    }
  },
  {
    id: "voting",
    title: "Voting Process",
    shortDescription: "Casting votes using EVMs and VVPATs.",
    fullExplanation: "On polling day, registered voters go to their designated polling booth. India uses Electronic Voting Machines (EVMs). A voter presses the button next to the candidate's symbol.",
    realWorldExample: "Like selecting an item from a vending machine, but instead of a snack, you are choosing a representative.",
    goDeeper: "To ensure transparency, EVMs are accompanied by a VVPAT (Voter Verifiable Paper Audit Trail) machine, which prints a paper slip showing the voter's choice for 7 seconds before dropping it into a sealed box.",
    quiz: {
      question: "What does VVPAT do?",
      options: ["Counts the final votes automatically", "Prints a paper slip verifying the vote cast", "Registers new voters", "Identifies the voter using biometrics"],
      correctAnswer: 1,
      explanation: "VVPAT prints a paper slip that allows the voter to verify that their vote was recorded correctly."
    }
  },
  {
    id: "counting",
    title: "Counting & Results",
    shortDescription: "Opening the EVMs and tallying the votes.",
    fullExplanation: "After voting is complete across all phases, the EVMs are brought to highly secure counting centers. Votes are counted under the supervision of ECI officials and candidate representatives.",
    realWorldExample: "It's the finale of a talent show where the public's votes are finally revealed to declare the winner.",
    goDeeper: "The candidate with the highest number of votes in a constituency wins. This system is called 'First-Past-The-Post'. They do not need an absolute majority, just more votes than anyone else.",
    quiz: {
      question: "Which voting system determines the winner in an Indian Lok Sabha constituency?",
      options: ["Proportional Representation", "First-Past-The-Post", "Ranked Choice", "Electoral College"],
      correctAnswer: 1,
      explanation: "India uses the First-Past-The-Post system, where the candidate with the most votes wins, even if it's not over 50%."
    }
  },
  {
    id: "formation",
    title: "Government Formation",
    shortDescription: "The winning party or coalition forms the government.",
    fullExplanation: "To form the central government, a party or a coalition of parties must win a majority of seats in the Lok Sabha (at least 272 out of 543). The leader of the majority party/coalition becomes the Prime Minister.",
    realWorldExample: "If a pizza needs 8 slices to be complete, a party needs to collect at least 5 slices to own the pizza and decide the toppings.",
    goDeeper: "If no single party gets 272 seats, it's called a 'Hung Parliament'. Parties must then form alliances (coalitions) to cross the halfway mark.",
    quiz: {
      question: "What is the magic number of seats required for a simple majority in the Lok Sabha?",
      options: ["200", "272", "300", "543"],
      correctAnswer: 1,
      explanation: "A majority requires more than 50% of the 543 seats, which is 272."
    }
  }
];

export const countries = {
  india: {
    name: "India",
    stages: indiaStages
  }
};
