import { useEffect, useId, useRef } from "react";

interface DialogProps {
  title: string;
  text: string;
  yes?: string; // without it there is only an OK button
  onYes?: () => void;
  onClose: () => void;
}

const button = "flex-auto rounded-full border px-3 py-3 text-[0.95rem] transition-colors";

// Shown for as long as it is rendered. The browser handles Escape, the keyboard focus and blocking the page behind.
export default function Dialog({ title, text, yes, onYes, onClose }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => { if (!ref.current?.open) ref.current?.showModal(); }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}title`}
      aria-describedby={`${id}text`}
      onClose={e => { onClose(); if (e.currentTarget.returnValue === "yes") onYes?.(); }}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onKeyDown={e => e.stopPropagation()} // Escape would also close the chat
      className="m-auto w-[calc(100%-2.5rem)] max-w-[calc(400rem/17)] rounded-[22px] border border-card-border bg-bg-panel text-left text-text-main shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm animate-in fade-in zoom-in-95 duration-200 motion-reduce:animate-none"
    >
      <form method="dialog" className="p-7">
        <h2 id={`${id}title`} className="font-serif text-[1.8rem] leading-tight text-balance">{title}</h2>
        <p id={`${id}text`} className="mt-2 leading-relaxed text-text-muted">{text}</p>
        <div className="mt-7 flex gap-3">
          <button className={`${button} border-card-border text-text-muted hover:text-text-main hover:border-text-dim`}>{yes ? "Cancel" : "OK"}</button>
          {yes && <button value="yes" className={`${button} border-rose bg-rose/10 text-rose hover:bg-rose/20`}>{yes}</button>}
        </div>
      </form>
    </dialog>
  );
}
