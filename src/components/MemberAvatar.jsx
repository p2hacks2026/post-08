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
    // avatarNoが直接渡されている場合は取得不要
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

    loadMember();

    return () => {
      cancelled = true;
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
