import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

const MemberAvatar = ({ memberId, name, imageUrl, className = "" }) => {
  // member テーブルから、このメンバーのアイコン番号を取得する
  const [avatarNo, setAvatarNo] = useState(null);

  useEffect(() => {
    if (!memberId) return;

    let cancelled = false;

    const load = async () => {
      const { data } = await supabase
        .from("member")
        .select("avatar_no")
        .eq("member_id", memberId)
        .maybeSingle();

      if (!cancelled) {
        setAvatarNo(data?.avatar_no ?? null);
      }
    };

    load();

    // 画面を離れたあとに結果が届いても、古い値で更新しないようにする
    return () => {
      cancelled = true;
    };
  }, [memberId]);

  // 直接画像URLが渡された場合は、それを優先する
  const src = imageUrl || (avatarNo ? `/zamu/zamu${avatarNo}.jpg` : null);

  return (
    <span className={`member-avatar ${className}`} title={name}>
      {src ? (
        <img src={src} alt={name} />
      ) : (
        <span className="member-avatar-initial">{name?.slice(0, 1) || "?"}</span>
      )}
    </span>
  );
};

export default MemberAvatar;