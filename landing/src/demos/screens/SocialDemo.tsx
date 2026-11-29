// Social tab (app/src/app/(tabs)/social.tsx + components/social/Podium.tsx + LeaderboardRow.tsx + Social.dc.html):
// the "Amigos" ranking by total XP, podium #2 / #1 / #3 with the user marked by the green border, then an Android
// heads-up notification for a friend request (text from the push trigger,
// supabase/migrations/20261128100000_push_notifications.sql) slides down over the screen.
import { AnimatePresence, motion } from "motion/react";
import { PhoneFrame } from "../PhoneFrame";
import { useDemoScript, useReducedMotionMedia } from "../useDemoScript";
import { Icon } from "../ui/Icon";
import { FRIENDS, USER } from "../data";
import { EASE_OUT, TabBar, enter } from "./shared";
import { useI18n } from "../../i18n/I18n";

const STEPS = [
  { id: "enter", ms: 1500 },
  { id: "push", ms: 2600 },
  { id: "hold", ms: 2200 },
] as const;

type Entry = {
  name: string;
  username: string;
  level: number;
  totalXp: number;
  isMe: boolean;
};

// Friends scope: you + your friends, ordered by total XP.
const ENTRIES: Entry[] = [
  ...FRIENDS.map((f) => ({
    name: f.name,
    username: f.username,
    level: f.level,
    totalXp: f.totalXp,
    isMe: false,
  })),
  {
    name: USER.name,
    username: USER.username,
    level: USER.level,
    totalXp: USER.totalXp,
    isMe: true,
  },
].sort((a, b) => b.totalXp - a.totalXp);

const SLOTS = [
  { index: 1, bg: "var(--blue)", height: 150, avatar: 52 },
  { index: 0, bg: "var(--yellow)", height: 176, avatar: 56 },
  { index: 2, bg: "var(--coral)", height: 136, avatar: 48 },
] as const;

/** app Avatar fallback (no photo): first letter on the card colour. */
function Initial({ name, size }: { name: string; size: number }) {
  return (
    <span
      className="ds-initial"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {(name[0] ?? "?").toUpperCase()}
    </span>
  );
}

// Gymward "W" mark (app/assets/images/icon-w.svg), as the notification's monochrome small icon.
function WMark() {
  return (
    <svg
      width={20}
      height={12}
      viewBox="0 -0.1 371 217.4"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="var(--on-accent)">
        <path d="M0.563 -0.072H48.532L125.752 216.554H79.727Z" />
        <path d="M205.411 0.814H162.352L105.799 160.585L125.744 216.59Z" />
        <path d="M209.686 128.693L231.627 66.785L265.396 160.672L245.339 217.209Z" />
        <path d="M370.527 0.572H322.558L245.338 217.199H291.363Z" />
      </g>
    </svg>
  );
}

function AndroidNotification() {
  const { t } = useI18n();
  const c = t.demo.social;
  return (
    <div className="ds-notif">
      <span className="ds-notif__icon">
        <WMark />
      </span>
      <span className="ds-notif__texts">
        <span className="ds-notif__header">{c.notifHeader}</span>
        <span className="ds-notif__title">{c.notifTitle}</span>
        <span className="ds-notif__body">{c.notifBody}</span>
      </span>
      <span className="ds-notif__expand">
        <svg
          width={16}
          height={16}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  );
}

export function SocialDemo() {
  const { index, ref } = useDemoScript(STEPS);
  const reduced = useReducedMotionMedia();
  const { t, num } = useI18n();
  const c = t.demo.social;
  const showPush = index >= 1;
  const top3 = ENTRIES.slice(0, 3);
  const rest = ENTRIES.slice(3);

  return (
    <div ref={ref}>
      <PhoneFrame>
        <div className="ds-screen ds-social">
          <motion.div className="ds-social__header" {...enter(reduced)}>
            <span className="ds-display ds-social__title">{c.title}</span>
            <span className="ds-social__iconBtn">
              <Icon name="search" size={20} color="var(--text)" />
            </span>
            <span className="ds-social__iconBtn">
              <Icon name="users" size={20} color="var(--text)" />
            </span>
          </motion.div>

          <motion.div className="ds-seg" {...enter(reduced, 0.04)}>
            <span className="ds-seg__thumb" />
            <span className="ds-seg__label">{c.global}</span>
            <span className="ds-seg__label is-active">{c.friends}</span>
          </motion.div>

          <div className="ds-podium">
            {SLOTS.map((slot, i) => {
              const e = top3[slot.index];
              return (
                <motion.div
                  key={e.username}
                  className="ds-podium__card"
                  style={{
                    background: slot.bg,
                    borderColor: e.isMe ? "var(--green)" : slot.bg,
                    height: slot.height,
                  }}
                  {...enter(reduced, 0.1 + i * 0.05)}
                >
                  {slot.index === 0 ? (
                    <Icon name="crown" size={22} color="var(--on-accent)" />
                  ) : null}
                  <Initial name={e.name} size={slot.avatar} />
                  <span className="ds-podium__name ds-ellipsis">{e.name}</span>
                  <span className="ds-display ds-podium__meta">
                    {c.rank(num(slot.index + 1), num(e.level))}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="ds-board">
            {rest.map((e, i) => (
              <motion.div
                key={e.username}
                className={`ds-board__row${e.isMe ? " is-me" : ""}`}
                {...enter(reduced, 0.26 + i * 0.05)}
              >
                <span className="ds-display ds-board__rank">{num(i + 4)}</span>
                <Initial name={e.name} size={40} />
                <span className="ds-board__info">
                  <span className="ds-board__name ds-ellipsis">{e.name}</span>
                  <span className="ds-board__username ds-ellipsis">
                    @{e.username}
                  </span>
                </span>
                <span className="ds-board__right">
                  <span className="ds-display ds-board__level">
                    {c.lv(num(e.level))}
                  </span>
                  <span className="ds-board__xp">{c.xp(num(e.totalXp))}</span>
                </span>
              </motion.div>
            ))}
          </div>

          <TabBar active="trophy" />

          <AnimatePresence initial={!reduced}>
            {showPush ? (
              <motion.div
                key="push"
                className="ds-notif__wrap"
                initial={reduced ? false : { y: -130, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: { duration: 0 } }
                    : {
                        y: -130,
                        opacity: 0,
                        transition: { duration: 0.25, ease: EASE_OUT },
                      }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", visualDuration: 0.42, bounce: 0.12 }
                }
              >
                <AndroidNotification />
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </PhoneFrame>
    </div>
  );
}
