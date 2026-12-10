import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:py-20">
      <h1 className="mt-4 font-serif text-4xl font-medium leading-tight text-foreground">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        주소가 바뀌었거나 삭제된 페이지입니다.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex text-sm text-foreground underline underline-offset-4"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
