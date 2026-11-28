import { buttonStyles } from "@/components/ui/button";
import { GOOGLE_LOGIN_URL } from "@/lib/api/auth";

export default function ConnectDriveButton({
  className,
}: {
  className?: string;
}) {
  return (
    <a
      href={GOOGLE_LOGIN_URL}
      className={buttonStyles({ size: "sm", className })}
    >
      Connect<span className="hidden sm:inline">&nbsp;Google Drive</span>
    </a>
  );
}
