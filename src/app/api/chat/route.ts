import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { messages } = body;
    const lastMessage = messages[messages.length - 1].content.toLowerCase();

    // In a production environment, you would use an LLM API here (e.g., OpenAI or Google Gemini).
    // Example:
    // const response = await openai.chat.completions.create({ ... })
    // return NextResponse.json({ role: 'assistant', content: response.choices[0].message.content });

    // For this demo, we use a robust simulated response based on keywords to keep it lightweight.
    let reply = "I am the ElectoLearn assistant. I can help you understand the election process. Ask me about voter registration, EVMs, campaigning, or government formation!";
    
    if (lastMessage.includes("evm") || lastMessage.includes("machine") || lastMessage.includes("vote")) {
      reply = "EVM stands for Electronic Voting Machine. They are used in India to cast and record votes electronically, replacing paper ballots. They are strictly standalone machines with no internet connectivity, ensuring they cannot be hacked remotely. They are accompanied by VVPATs so you can verify your vote.";
    } else if (lastMessage.includes("vvpat")) {
      reply = "VVPAT stands for Voter Verifiable Paper Audit Trail. When you cast your vote on the EVM, the VVPAT prints a slip of paper showing the candidate you voted for. It is visible behind a glass screen for 7 seconds before it drops into a sealed box. This ensures your vote was recorded correctly!";
    } else if (lastMessage.includes("mcc") || lastMessage.includes("code of conduct") || lastMessage.includes("campaign")) {
      reply = "The Model Code of Conduct (MCC) is a set of guidelines issued by the Election Commission of India for the conduct of political parties and candidates during elections mainly with respect to speeches, polling day, polling booths, portfolios, election manifestos, processions, and general conduct. It ensures a level playing field.";
    } else if (lastMessage.includes("president") || lastMessage.includes("prime minister") || lastMessage.includes("form")) {
      reply = "In India, the party or coalition that secures a majority in the Lok Sabha (at least 272 out of 543 seats) is invited by the President to form the government. The leader of this party or coalition is sworn in as the Prime Minister.";
    } else if (lastMessage.includes("hello") || lastMessage.includes("hi")) {
      reply = "Hello! I am your ElectoLearn guide. Which part of the election process are you curious about today?";
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({ 
      role: 'assistant', 
      content: reply 
    });
    
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ error: 'Failed to process chat message' }, { status: 500 });
  }
}
