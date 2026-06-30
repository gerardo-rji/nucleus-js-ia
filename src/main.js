import './style.css'
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { streamText } from "ai";

const openRouter = createOpenRouter({
  apiKey: import.meta.env.VITE_OPENROUTER_KEY
})

const app = document.querySelector('#app');
const submitBtn = document.querySelector('#submit');
const form = document.querySelector('#form');

form.addEventListener('submit', async e => {
  e.preventDefault();

  const prompt = document.querySelector('#prompt').value;

  if(prompt.trim() === '') {
    alert('La consulta no puede ir vacía')
    return;
  }

  submitBtn.disabled = true;

  const result = streamText({
    model: openRouter('openai/gpt-oss-120b:free'),
    // model: openRouter('poolside/laguna-m.1:free'),
    // model: openRouter('meta-llama/llama-3.3-70b-instruct:free'),
    // model: openRouter('nvidia/nemotron-3-ultra-550b-a55b:free'),
    // model: openRouter('cohere/north-mini-code:free'),
    prompt,
    // system: 'You are a 3-year-old child',
    // system: 'You are a 90-year-old grandpa',
    system: 'You are a programmer',
    // system: 'You are a cat',
    temperature: 0.5,
  })

  while(app.firstChild) {
    app.removeChild(app.firstChild);
  }

  for await (const text of result.textStream) {
    app.append(text);
  }

  submitBtn.disabled = false;
})