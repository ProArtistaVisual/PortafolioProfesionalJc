import { lazy, type ComponentType, type LazyExoticComponent } from "react"
import { ThemeProvider } from "next-themes"
import { BrowserRouter, Route, Routes } from "./lib/router"
import DeckLayout from "./components/deck/DeckLayout"
import { overviewRoute, slides } from "./data/slides"
import { pageLoaders, prefetchPage } from "./data/pageLoaders"
import NotFound from "./pages/NotFound"

const pages: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.keys(pageLoaders).map((id) => [id, lazy(() => prefetchPage(id))]),
)
const OverviewPage = pages.overview
const CoverPage = pages[slides[0].id]

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<DeckLayout />}>
            <Route path="/" element={<CoverPage />} />
            {slides.map((slide) => {
              const Page = pages[slide.id]
              return <Route key={slide.id} path={slide.route} element={<Page />} />
            })}
            <Route path={overviewRoute} element={<OverviewPage />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}
