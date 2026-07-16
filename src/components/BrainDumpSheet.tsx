import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store/store";
import { todayKey } from "../lib/dates";
import { Sheet } from "./Sheet";
import { TaskSheet } from "./TaskSheet";
import { TrashIcon } from "./Icons";

interface Props {
  open: boolean;
  onClose: () => void;
}

/** The Pensieve: dump any thought instantly, promote to a task later. */
export function BrainDumpSheet({ open, onClose }: Props) {
  const { state, dispatch } = useStore();
  const [text, setText] = useState("");
  const [promote, setPromote] = useState<{ id: string; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 350);
  }, [open]);

  const add = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: "addDump", text: trimmed });
    setText("");
    inputRef.current?.focus();
  };

  return (
    <>
      <Sheet open={open && !promote} onClose={onClose} label="Brain dump">
        <h2>Brain Dump</h2>
        <p className="muted" style={{ marginTop: -10, marginBottom: 14, fontSize: 14 }}>
          Empty your mind into the pensieve. Sort it out later — or never.
        </p>
        <div className="row" style={{ marginBottom: 16 }}>
          <input
            ref={inputRef}
            className="input"
            style={{ flex: 1 }}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="A thought, worry, idea…"
            aria-label="New thought"
            enterKeyHint="send"
          />
          <button className="btn btn--gold" onClick={add} disabled={!text.trim()} aria-label="Capture thought">
            💭
          </button>
        </div>

        {state.dump.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🫙</div>
            <p>The pensieve is empty. Whatever's buzzing in your head — pour it in here.</p>
          </div>
        ) : (
          <div className="stack" style={{ maxHeight: "42dvh", overflowY: "auto" }}>
            <AnimatePresence initial={false}>
              {state.dump.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 40 }}
                  className="task-row"
                  data-p="0"
                >
                  <div className="task-main">
                    <div className="task-title" style={{ fontWeight: 500 }}>{item.text}</div>
                  </div>
                  <button
                    className="chip"
                    onClick={() => setPromote({ id: item.id, text: item.text })}
                    aria-label={`Turn “${item.text}” into a task`}
                  >
                    ✨ Plan it
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => dispatch({ type: "deleteDump", id: item.id })}
                    aria-label={`Discard “${item.text}”`}
                  >
                    <TrashIcon size={18} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </Sheet>

      <TaskSheet
        open={promote !== null}
        onClose={() => setPromote(null)}
        onSaved={() => {
          if (promote) dispatch({ type: "deleteDump", id: promote.id });
        }}
        task={null}
        defaultDate={todayKey()}
        seedTitle={promote?.text}
      />
    </>
  );
}
