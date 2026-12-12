import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import "./MemberAvatar.css";

const MemberAvatar = ({
  memberId,
  name = "",
  avatarNo,
  className = "",
  title,
}) => {
  const [loadedAvatarNo, setLoadedAvatarNo] = useState(avatarNo ?? null);
  const [displayName, setDisplayName] = useState(name);

  useEffect(() => {
    if (avatarNo !== undefined) {
      setLoadedAvatarNo(avatarNo);
      setDisplayName(name);
      return;
    }

    if (!memberId) return;

    let cancelled = false;

    const loadMember = async () => {
      const { data, error } = await supabase
        .from("member")
        .select("member_name, avatar_no")
        .eq("member_id", memberId)
        .maybeSingle();

      if (error) {
        console.error("プロフィール取得エラー:", error);
        return;
      }

      if (!cancelled && data) {
        setLoadedAvatarNo(data.avatar_no);
        setDisplayName(data.member_name || name);
      }
    };

    // 初回表示時に取得
    loadMember();

    // プロフィール更新イベントを受け取る
    const handleProfileUpdate = (event) => {
      if (event.detail?.memberId === memberId) {
        loadMember();
      }
    };

    window.addEventListener("member-profile-updated", handleProfileUpdate);

    return () => {
      cancelled = true;
      window.removeEventListener("member-profile-updated", handleProfileUpdate);
    };
  }, [memberId, avatarNo, name]);

  const initial = displayName?.trim()?.charAt(0) || "?";

  return (
    <span
      className={`member-avatar-image ${className}`.trim()}
      title={title || displayName || "メンバー"}
      aria-label={displayName || "メンバー"}
    >
      {loadedAvatarNo ? (
        <img
          src={`/zamu/zamu${loadedAvatarNo}.jpg`}
          alt={`${displayName}のプロフィール画像`}
        />
      ) : (
        <span>{initial}</span>
      )}
    </span>
  );
};

export default MemberAvatar;
