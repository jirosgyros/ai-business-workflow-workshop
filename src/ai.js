// PURPOSEFULLY NOT IMPLEMENTED.
// ATTENDEES: paste prompts/01-connect-model.md into your AI coding assistant.
// It will help you implement ONE of OpenAI, Anthropic, or Gemini.
// Keep credentials server-side. Never expose API keys in public/app.js.
export async function interpretNotes(notes){
  if(typeof notes!=='string'||!notes.trim())throw new Error('Enter project notes first.');
  if(notes.length>5000)throw new Error('Notes must be 5000 characters or fewer.');
  const error=new Error('AI integration is not connected yet. Complete Prompt 01.');
  error.statusCode=501;
  throw error;
}
