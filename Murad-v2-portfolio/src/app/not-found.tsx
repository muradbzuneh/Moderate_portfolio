import Link from "next/link";

export default function NotFound() {
  return <main className="grid min-h-screen place-items-center bg-[#f6f7f9] px-6 pt-16 text-center dark:bg-[#090b10] lg:ml-[22rem]"><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">404</p><h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950 dark:text-white">That project page does not exist.</h1><Link href="/" className="mt-7 inline-flex rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white dark:bg-white dark:text-slate-950">Return home</Link></div></main>;
}
