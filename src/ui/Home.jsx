import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';

const highlights = [
  {
    title: 'Naturally Fermented Dough',
    desc: 'Prepared daily for a crisp outer crust and an airy, tender interior.',
    badge: '01',
  },
  {
    title: 'Fresh Ingredients',
    desc: 'Seasoned tomato sauce and carefully selected cheeses on every order.',
    badge: '02',
  },
  {
    title: 'Live Order Tracking',
    desc: 'Follow preparation and delivery status clearly from oven to door.',
    badge: '03',
  },
];

const steps = [
  'Pick your pizza from the menu',
  'Add to cart and customize your order',
  'Track prep and delivery live',
];

function Home() {
  const username = useSelector((state) => state.user.userName);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
      {/* Hero Section */}
      <section className="grid items-center gap-8 rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-2">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold tracking-wide text-yellow-800">
            Wood-Fired Artisan Pizza
          </span>

          <h1 className="mt-4 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
            The best pizza.
            <br />
            <span className="text-yellow-500">
              Straight out of the oven, straight to you.
            </span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
            Fast, direct ordering designed to showcase a modern pizza storefront
            with clear cart flow and order tracking.
          </p>

          <div className="mt-7 flex justify-center md:justify-start">
            {username === '' ? (
              <CreateUser />
            ) : (
              <Button to="/menu" type="primary">
                Continue ordering, {username}
              </Button>
            )}
          </div>
        </div>

        <div className="relative">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80"
              alt="Freshly baked pizza straight from the oven"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-stone-900 px-4 py-3 text-xs text-stone-100 sm:text-sm">
            <span>485°C Stone Oven</span>
            <span className="font-medium text-yellow-400">
              Fresh Daily Batch
            </span>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {highlights.map((item) => (
          <div
            key={item.badge}
            className="rounded-2xl border border-stone-200/80 bg-white p-5 shadow-sm"
          >
            <span className="inline-block rounded-lg bg-yellow-50 px-2.5 py-1 text-xs font-bold text-yellow-700">
              {item.badge}
            </span>
            <h2 className="mt-3 text-base font-semibold text-stone-900">
              {item.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* How it works */}
      <section className="mt-10 rounded-2xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-yellow-600">
              Workflow
            </p>
            <h2 className="text-lg font-bold text-stone-900 sm:text-xl">
              How ordering works
            </h2>
          </div>
        </div>

        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex items-center gap-3 rounded-xl bg-stone-50 p-4 text-sm font-medium text-stone-700"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-xs font-bold text-stone-900">
                {index + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

export default Home;
