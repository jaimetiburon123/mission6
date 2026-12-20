import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t-8 border-lime bg-pitch-950 py-10 text-chalk">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-gutter text-center md:flex-row md:justify-between md:text-left">
        <Logo />
        <p className="text-sm text-pitch-100">
          The weekend five-a-side league · Web Development I · U-tad · Mission M6 “Final Boss”
        </p>
      </div>
    </footer>
  );
}
