import { useState } from 'react';
import './index.css';
import { Header } from './components/layout/Header';
import { InputSection } from './components/features/InputSection';
import { ResultsView } from './components/features/ResultsView';
import type { ExplanationResult } from './components/features/ResultsView';
import { AIChat } from './components/features/AIChat';
import type { ExplanationLevel } from './components/ui/LevelSelector';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ExplanationResult | null>(null);

  const handleExplain = async (text: string, level: ExplanationLevel) => {
    setIsLoading(true);
    setResult(null);

    // Mock API call simulation
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock response based on level
    const mockResult: ExplanationResult = {
      overview: `Here is the explanation for a ${level}-year-old: ${text.substring(0, 50)}... basically, this means that things are simpler than they appear. Imagine a big box of legos where every piece fits perfectly.`,
      bulletPoints: [
        "First, understanding the basics is key.",
        "Second, don't worry about the complex jargon.",
        "Finally, remember that everything connects together."
      ],
      realWorldExample: "Think of it like riding a bicycle. You don't need to know physics to balance, you just feel it.",
      keyTakeaway: "Complexity is just simple things stacked together."
    };

    setResult(mockResult);
    setIsLoading(false);
  };

  const handleOpenChat = () => {
    // Logic to open chat if we want to trigger it from the result view
    // For now, the chat widget creates its own state, but we could lift it up if needed.
    // We'll leave it controlled by the widget for simplicity, or dispatch a custom event.
    const chatBtn = document.querySelector('.chat-toggle-btn') as HTMLButtonElement;
    if (chatBtn) chatBtn.click();
  };

  return (
    <div className="app-container">
      <div className="background-gradient" />

      <Header />

      <main className="main-content">
        <section className="hero-section">
          <InputSection onExplain={handleExplain} isLoading={isLoading} />
        </section>

        <section className="results-section">
          <ResultsView result={result} onAskFollowUp={handleOpenChat} />
        </section>
      </main>

      <AIChat />
    </div>
  );
}

export default App;

