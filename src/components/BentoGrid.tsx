"use client";

import React from "react";
import InstagramCard from "./InstagramCard";
import GitHubCard from "./GitHubCard";
import LinkCard from "./LinkCard";
import GoalsCard from "./GoalsCard";
import HeadingCard from "./HeadingCard";
import ImageCard from "./ImageCard";
import LabelCard from "./LabelCard";
import ChessCard from "./ChessCard";

export default function BentoGrid() {
  return (
    <div className="own-grid-container px-4 sm:px-0 pb-16">
      {/* 1. Instagram Link */}
      <InstagramCard
        desktopX={0}
        desktopY={0}
        desktopW={4}
        desktopH={2}
        mobileX={0}
        mobileY={0}
        mobileW={4}
        mobileH={2}
      />

      {/* 2. GitHub Contributions */}
      <GitHubCard
        desktopX={4}
        desktopY={0}
        desktopW={4}
        desktopH={2}
        mobileX={0}
        mobileY={2}
        mobileW={4}
        mobileH={2}
      />

      {/* 3. Peerlist Link */}
      <LinkCard
        url="https://peerlist.io/aj18s"
        title="Peerlist"
        favicon="https://favicon.vemetric.com/peerlist.io"
        appleIcon="https://peerlist.io/favicon_512.png"
        desktopX={0}
        desktopY={2}
        desktopW={2}
        desktopH={1}
        mobileX={0}
        mobileY={4}
        mobileW={2}
        mobileH={1}
      />

      {/* 4. Goals Tracker */}
      <GoalsCard
        desktopX={2}
        desktopY={2}
        desktopW={6}
        desktopH={4}
        mobileX={0}
        mobileY={5}
        mobileW={4}
        mobileH={4}
      />

      {/* 5. LinkedIn Link */}
      <LinkCard
        url="https://linkedin.com/in/aj18s"
        title="LinkedIn"
        appleIcon="https://own.page/platform-icons/linkedin.svg"
        desktopX={0}
        desktopY={3}
        desktopW={2}
        desktopH={1}
        mobileX={0}
        mobileY={9}
        mobileW={2}
        mobileH={1}
      />

      {/* 6. ProductHunt Link */}
      <LinkCard
        url="https://www.producthunt.com/@alpha_jolt"
        title="ProductHunt"
        favicon="https://favicon.vemetric.com/www.producthunt.com"
        appleIcon="https://own.page/platform-icons/producthunt.svg"
        desktopX={0}
        desktopY={4}
        desktopW={2}
        desktopH={1}
        mobileX={2}
        mobileY={9}
        mobileW={2}
        mobileH={1}
      />

      {/* 7. Portfolio Link */}
      <LinkCard
        url="https://aj-18s.github.io/Portfolio/"
        title="Portfolio"
        favicon="https://aj-18s.github.io/Portfolio/assets/chatbot.gif"
        desktopX={0}
        desktopY={5}
        desktopW={2}
        desktopH={1}
        mobileX={0}
        mobileY={10}
        mobileW={2}
        mobileH={1}
      />

      {/* 8. Heading JobHunter */}
      <HeadingCard
        content="JobHunter - Land your next Job on Autopilot Mode"
        desktopX={0}
        desktopY={6}
        desktopW={8}
        desktopH={1}
        mobileX={0}
        mobileY={11}
        mobileW={4}
        mobileH={1}
      />

      {/* 9. JobHunter Link */}
      <LinkCard
        url="https://www.myjobhunter.in"
        title="JobHunter — Land Your Next Job on Autopilot"
        favicon="https://favicon.vemetric.com/www.myjobhunter.in"
        desktopX={0}
        desktopY={7}
        desktopW={2}
        desktopH={2}
        mobileX={0}
        mobileY={12}
        mobileW={2}
        mobileH={2}
      />

      {/* 10. JobHunter Screenshot */}
      <ImageCard
        src="https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzGW6t85BoJmNuvXq6DeXmMFfoKEaXfQoWJXJxnxD2KVVv.png"
        desktopX={2}
        desktopY={7}
        desktopW={6}
        desktopH={2}
        mobileX={0}
        mobileY={14}
        mobileW={4}
        mobileH={2}
      />

      {/* 11. JobHunter Logo */}
      <ImageCard
        src="https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzHCTkD45mYLByDYo3iUSTgwF6NTsfXU6EnibNvJ3jFx2E.png"
        url="https://www.myjobhunter.in"
        caption="JobHunter"
        desktopX={0}
        desktopY={9}
        desktopW={2}
        desktopH={2}
        mobileX={0}
        mobileY={16}
        mobileW={2}
        mobileH={2}
      />

      {/* 12. Mail Bridge Logo */}
      <ImageCard
        src="https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzBmroXPdLPHHgGxv5juHYg89QozLFB7QLUCcBfr9ijXy4.png"
        caption="Mail Bridge"
        desktopX={2}
        desktopY={9}
        desktopW={2}
        desktopH={2}
        mobileX={2}
        mobileY={16}
        mobileW={2}
        mobileH={2}
      />

      {/* 13. JobHunter description */}
      <LabelCard
        htmlContent="<p><strong>JobHunter</strong> is one of its kind where you don't need to spend hours searching for Job Listing.</p><p><br></p><p><strong>Focus on Interview Preparation </strong>for your desire role and let us find you a job that suites your vibe</p>"
        desktopX={4}
        desktopY={9}
        desktopW={4}
        desktopH={2}
        mobileX={0}
        mobileY={18}
        mobileW={4}
        mobileH={2}
      />

      {/* 14. Heading VSRN */}
      <HeadingCard
        content="The Journey of VSRN"
        desktopX={0}
        desktopY={11}
        desktopW={8}
        desktopH={1}
        mobileX={0}
        mobileY={20}
        mobileW={4}
        mobileH={1}
      />

      {/* 15. VSRN Link */}
      <LinkCard
        url="https://www.vsrn.in"
        title="VSRN - Enterprise AI & Software Engineering"
        favicon="https://favicon.vemetric.com/www.vsrn.in"
        desktopX={0}
        desktopY={12}
        desktopW={2}
        desktopH={2}
        mobileX={0}
        mobileY={21}
        mobileW={2}
        mobileH={2}
      />

      {/* 16. VSRN Description */}
      <LabelCard
        htmlContent="<p><strong>VSRN Tech</strong> is the company started by a group of friends hoping to make life easier through innovations like <strong>TalkBetter</strong> and <strong>WorkHub</strong></p>"
        desktopX={2}
        desktopY={12}
        desktopW={4}
        desktopH={2}
        mobileX={0}
        mobileY={23}
        mobileW={4}
        mobileH={2}
      />

      {/* 17. TalkBetter Logo */}
      <ImageCard
        src="https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzubUoi5jFCTKM8fKfM2t98TG88kagyHgNzYNeMsZNozLn.jpg"
        url="https://www.talkbetter.cloud"
        caption="TalkBetter"
        desktopX={0}
        desktopY={14}
        desktopW={2}
        desktopH={2}
        mobileX={0}
        mobileY={25}
        mobileW={2}
        mobileH={2}
      />

      {/* 18. WorkHub Logo */}
      <ImageCard
        src="https://images.own.page/6d24e183-16c5-4de5-a9c7-80695a9312f7/Z3V8aUzAHv5j4pFkauWfhHzDMKW6QQQU5XaqmiRFpQxBZxeV8gK.png"
        url="https://www.work-hub.xyz"
        caption="WorkHub"
        desktopX={2}
        desktopY={14}
        desktopW={2}
        desktopH={2}
        mobileX={2}
        mobileY={25}
        mobileW={2}
        mobileH={2}
      />

      {/* 19. Heading Hustle */}
      <HeadingCard
        content="Hustle - Trading at maximum efficiency"
        desktopX={0}
        desktopY={16}
        desktopW={8}
        desktopH={1}
        mobileX={0}
        mobileY={27}
        mobileW={4}
        mobileH={1}
      />

      {/* 20. Hustle Link */}
      <LinkCard
        url="https://hustle.bolt.host/"
        title="Hustle — Trade at the Edge"
        favicon="https://favicon.vemetric.com/hustle.bolt.host"
        desktopX={0}
        desktopY={17}
        desktopW={2}
        desktopH={2}
        mobileX={0}
        mobileY={28}
        mobileW={2}
        mobileH={2}
      />

      {/* 21. Hustle Description */}
      <LabelCard
        htmlContent="<p><strong><em>&quot;</em></strong><em>The All in One Ecosytem for Traders&quot;</em></p><p><strong>Aora: </strong>Charts and Backtesting, Multi Exchange and Broker Connection, Community</p><p><strong>TradeVault:</strong> Journaling & Personalized AI Trader</p><p><strong>Hustle News: </strong>News and Macro Signals</p>"
        desktopX={2}
        desktopY={17}
        desktopW={4}
        desktopH={2}
        mobileX={0}
        mobileY={30}
        mobileW={4}
        mobileH={2}
      />

      {/* 22. Heading Hobbies */}
      <HeadingCard
        content="Hobbies"
        desktopX={0}
        desktopY={19}
        desktopW={8}
        desktopH={1}
        mobileX={0}
        mobileY={32}
        mobileW={4}
        mobileH={1}
      />

      {/* 23. Chess.com Profile */}
      <ChessCard
        desktopX={0}
        desktopY={20}
        desktopW={6}
        desktopH={2}
        mobileX={0}
        mobileY={33}
        mobileW={4}
        mobileH={2}
      />
    </div>
  );
}
