import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center py-32 px-16 bg-white dark:bg-black sm:items-start">
        <a href="/loan-calculator" className="flex items-center gap-2">
          <Image
            className="w-[100px]"
            src="/app-icons/loan-calculator.svg"
            alt="Next.js logo"
            width={100}
            height={100}
          />
          대환대출 계산기<br />
          DSR 계산기<br />
          중도상환 계산기
        </a>
        <a href="/act-rpg" className="flex items-center gap-2">
          <Image
            className="w-[100px]"
            src="/app-icons/act-rpg.svg"
            alt="Next.js logo"
            width={100}
            height={100}
          />
          4인 협동 액션 RPG 게임
        </a>
        <a href="https://rhea-404523.web.app" className="flex items-center gap-2">
          <Image
            className="w-[100px]"
            src="/app-icons/rhea.png"
            alt="Next.js logo"
            width={100}
            height={100}
          />
          가계부<br />
          (데이터베이스 저장, 로그인 필요)
        </a>
      </main>
    </div>
  );
}
