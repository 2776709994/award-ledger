async function startAssistant() {
  const status=document.getElementById('assistant-status');
  try {
    const base=new URL('./',import.meta.url).href;
    const {boot}=await import('./runtime/index.js');
    const {engine}=await boot('#agent-app',{originUrl:base,sandboxWorkerUrl:new URL('runtime/sandbox-worker.js',base).href});
    status.textContent=engine.byokKey&&engine.byokKey!=='demo'?'Assistant connected.':'Choose your model provider and key in the assistant settings to send a question.';
  } catch (error) {
    status.textContent='Assistant unavailable. The challenge list and source links are available above.';
    console.error(error);
  }
}
startAssistant();
