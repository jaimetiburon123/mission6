// A big centred message, shared by the 404 and error screens
type Props = { icon: string; title: string; text: string; children: React.ReactNode };

export default function Message({ icon, title, text, children }: Props) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-gutter py-20 text-center">
      <span className="text-6xl" aria-hidden="true">
        {icon}
      </span>
      <h1 className="mt-4 font-display text-4xl font-extrabold text-pitch-900 uppercase italic md:text-5xl dark:text-chalk">
        {title}
      </h1>
      <p className="mt-3 mb-8 text-lg text-pitch-800 dark:text-pitch-100">{text}</p>
      {children}
    </div>
  );
}
