import Button from '../components/ui/Button.jsx'

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 pt-40 pb-24 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-500">404</p>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">This plate is empty</h1>
      <p className="mt-3 text-slate-400">
        The page you're looking for doesn't exist or has moved.
      </p>
      <Button to="/" className="mt-8">
        Back to home
      </Button>
    </section>
  )
}
