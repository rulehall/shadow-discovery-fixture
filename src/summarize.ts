// Summarizes a support ticket by calling the OpenAI API directly.
// Sample code for a test fixture: it is never run, and the key comes from the environment.
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function summarize(ticket: string): Promise<string> {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: "Summarize the support ticket in one sentence." },
      { role: "user", content: ticket },
    ],
  });
  return response.choices[0]?.message?.content ?? "";
}
