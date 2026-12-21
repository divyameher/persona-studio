import { activePortfolio } from "./app/activePortfolio";
import { ScrollToTop } from "./components/ScrollToTop";
import { EditorialTemplate } from "./templates/editorial/EditorialTemplate";
import { ThemeProvider } from "./theme/ThemeProvider";

function App() {
  return (
    <ThemeProvider
      defaultMode={activePortfolio.presentation.theme.defaultMode}
      accent={activePortfolio.presentation.theme.accent}
      portfolioId={activePortfolio.meta.id}
    >
      <EditorialTemplate portfolio={activePortfolio} />
      <ScrollToTop />
    </ThemeProvider>
  );
}

export default App;