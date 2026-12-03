// PURPOSEFULLY NOT IMPLEMENTED.
// ATTENDEES: paste prompts/01-connect-model.md (optional, needs an API key) into your AI coding assistant.
// It will help you implement ONE of OpenAI, Anthropic, or Gemini.
// Keep credentials server-side. Never expose API keys in public/app.js.
export async function interpretNotes(notes){
  if(typeof notes!=='string'||!notes.trim())throw new Error('Enter project notes first.');
  if(notes.length>5000)throw new Error('Notes must be 5000 characters or fewer.');
  const error=new Error('AI integration is not connected yet. This is an optional exercise (prompts/01-connect-model.md). The workshop path uses your own AI chat.');
  error.statusCode=501;
  throw error;
}
