const command = ["/home/qxjit/.bun/bin/bun","/home/qxjit/work/ptyparty/ponpoko/src/cli.ts"];

export type PonpokoOptions = { deal?: string; catchUp?: string; conversation?: string; leader?: string };

export default function ponpoko(options: PonpokoOptions = {}) {
  const deal = { popup: [...command, "deal"], name: "in flight", width: 95, height: 75 };
  const catchUp = { popup: [...command, "deal", "--unseen"], name: "catch up", width: 95, height: 75 };
  const thisTab = { popup: [...command, "deal", "--tab"], name: "this tab", width: 95, height: 75 };
  const inbox = { popup: [...command, "inbox"], name: "inbox", width: 95, height: 75 };
  const conversation = { popup: [...command, "conversation"], name: "conversation", width: 95, height: 75 };
  const reviews = [...command, "tab", "--reviews"];
  return {
    name: "ponpoko",
    run: [[...command, "komux"]],
    inbox: { stream: [...command, "inbox", "--komux"], handle: [...command, "handle"], open: [...command, "inbox", "--open"] },
    tray: [
      { name: "ponpoko", stream: [...command, "tray", "--stream"], open: command },
      { name: "to review", stream: [...command, "tray", "--unreviewed", "--stream"], open: reviews },
    ],
    keys: [
      { key: options.deal ?? "alt+m", ...deal },
      { key: options.catchUp ?? "alt+shift+m", ...catchUp },
      { key: options.conversation ?? "alt+p", ...conversation },
    ],
    modes: [
      {
        key: options.leader ?? "m",
        name: "ponpoko",
        about: "whose move",
        keys: [
          { key: "m", ...deal },
          { key: "shift+m", ...catchUp },
          { key: "t", ...thisTab },
          { key: "i", ...inbox },
          { key: "c", ...conversation },
          { key: "o", popup: command, name: "overview" },
          { key: "r", popup: reviews, name: "reviews" },
          { key: "l", popup: [...command, "log"], name: "log", width: 90, height: 75 },
        ],
      },
    ],
  };
}
