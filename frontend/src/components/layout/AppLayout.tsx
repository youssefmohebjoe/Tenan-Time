import type { PropsWithChildren } from 'react';
import Header from './Header';

const AppLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-6">{children}</main>
    </div>
  );
};

export default AppLayout;

