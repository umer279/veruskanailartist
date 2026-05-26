import { lazy, Suspense, type ComponentType } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

const HomePage = lazy(() =>
  import('@/pages/HomePage').then((m) => ({ default: m.HomePage })),
)
const CurriculumPage = lazy(() =>
  import('@/pages/CurriculumPage').then((m) => ({ default: m.CurriculumPage })),
)
const PortfolioPage = lazy(() =>
  import('@/pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage })),
)
const BookOnlinePage = lazy(() =>
  import('@/pages/BookOnlinePage').then((m) => ({ default: m.BookOnlinePage })),
)
const BlogPage = lazy(() =>
  import('@/pages/BlogPage').then((m) => ({ default: m.BlogPage })),
)
const BlogPostPage = lazy(() =>
  import('@/pages/BlogPostPage').then((m) => ({ default: m.BlogPostPage })),
)
const BookingPage = lazy(() =>
  import('@/pages/BookingPage').then((m) => ({ default: m.BookingPage })),
)
const BookingSuccessPage = lazy(() =>
  import('@/pages/BookingSuccessPage').then((m) => ({
    default: m.BookingSuccessPage,
  })),
)
const BookingCancelPage = lazy(() =>
  import('@/pages/BookingCancelPage').then((m) => ({
    default: m.BookingCancelPage,
  })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-rose-gold border-t-transparent"
        role="status"
        aria-label="Caricamento"
      />
    </div>
  )
}

function withSuspense(Component: ComponentType) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: withSuspense(HomePage) },
      { path: 'curriculum', element: withSuspense(CurriculumPage) },
      { path: 'portfolio', element: withSuspense(PortfolioPage) },
      { path: 'book-online', element: withSuspense(BookOnlinePage) },
      { path: 'prenota/conferma', element: withSuspense(BookingSuccessPage) },
      { path: 'prenota/annullata', element: withSuspense(BookingCancelPage) },
      { path: 'prenota/:serviceId', element: withSuspense(BookingPage) },
      { path: 'blog', element: withSuspense(BlogPage) },
      { path: 'blog/:slug', element: withSuspense(BlogPostPage) },
      { path: '*', element: withSuspense(NotFoundPage) },
    ],
  },
])
