import {ChatGoogleGenerativeAI} from '@langchain/google-genai';
import {StructuredOutputParser} from 'langchain/output_parsers';
import {z} from 'zod';

const parser = StructuredOutputParser.fromZodSchema (
  z.object ({
    offer: z.string ().describe ('The skill the user is offering'),
    want: z.string ().describe ('The skill the user wants in exchange'),
  })
);

const llm = new ChatGoogleGenerativeAI ({
  model: 'gemini-2.5-flash', // available Gemini model
  apiKey: process.env.GOOGLE_API_KEY,
  temperature: 0,
});

export async function extractSkills (query) {
  const prompt = `
  Extract the offered and wanted skills from the user query.

  Query: "${query}"
  
  Return JSON:
  ${parser.getFormatInstructions ()}
  `;

  const res = await llm.invoke (prompt);
  return parser.parse (res.content);
}
