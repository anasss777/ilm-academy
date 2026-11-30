"use client";

import { useEffect, useRef, useState } from "react";
import { User } from "../ui/icons";
import { LocaleSwitcher } from "../locale-switcher";
import { ThemeToggle } from "../theme-toggle";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";

type Props = {
  user: {
    fullName: string;
    isStaff?: boolean | undefined;
    unread?: number | undefined;
  } | null;
  signOut: string;
  signIn: string;
  register: string;
};

const AccountDropdown = ({ user, signOut, signIn, register }: Props) => {
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const locale = useLocale();
  const isArabic = locale === "ar";

  const AccountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        AccountRef.current &&
        !AccountRef.current.contains(event.target as Node)
      ) {
        setIsAccountOpen(false);
      }
    };

    if (isAccountOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAccountOpen]);

  return (
    <div
      ref={AccountRef}
      className={`relative cursor-pointer p-1 bg-primary/5 dark:bg-white/5 rounded-full border border-muted/40`}
    >
      <span onClick={() => setIsAccountOpen(!isAccountOpen)}>{User}</span>

      <div
        className={`border border-gray-200 dark:border-gray-500/30 w-fit rounded-xl px-2 pb-2 transition-[top] duration-500
            bg-white dark:bg-surface absolute shadow-lg dark:shadow-gray-900 vFlex gap-2 ${
              isAccountOpen
                ? "visible top-7 opacity-100 scale-100"
                : "invisible top-4 opacity-0 scale-0"
            } ${isArabic ? "left-0 lg:left-0" : "right-0 lg:right-0"}}`}
      >
        <div className={`hFlex gap-4`}>
          <LocaleSwitcher />
          <ThemeToggle />
        </div>

        {user ? (
          <>
            <span className="max-w-40 truncate text-sm text-muted">
              {user.fullName}
            </span>
            <form action="/auth/signout" method="post">
              <button type="submit" className="btn-outline btn-sm">
                {signOut}
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="btn-ghost btn-sm">
              {signIn}
            </Link>
            <Link href="/register" className="btn-primary btn-sm">
              {register}
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default AccountDropdown;
