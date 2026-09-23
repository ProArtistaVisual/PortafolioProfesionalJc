import { lazy, type ComponentType, type LazyExoticComponent } from "react"
import { Navigate } from "react-router-dom"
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

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route element={<DeckLayout />}>
            <Route path="/" element={<Navigate to={slides[0].route} replace />} />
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
