import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import MyPageEdit from "../components/MyPageEdit";
import MemberAvatar from "../../../components/MemberAvatar";
import "./MyPage.css";

const MyPage = () => {
  const navigate = useNavigate();

  //Supabaseからデータを取得
  const [userId, setUserId] = useState(null);
  const [profile, setProfile] = useState({
    userName: "",
    avatarNo: null, // アイコンの番号（1〜12）
    introduction: "", // 自己紹介
  });
  const [myGroups, setMyGroups] = useState([]); // [{ groupId, title, memberIds }]
  const [totalPoints, setTotalPoints] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isEditOpen, setIsEditOpen] = useState(false);

  //データの読み込み
  const loadData = async () => {
    setLoading(true);
    setError("");

    // ログイン中のユーザーを取得
    const { data: userData } = await supabase.auth.getUser();
    const uid = userData?.user?.id;

    if (!uid) {
      // ログインしていなければログイン画面へ
      setLoading(false);
      navigate("/auth/login");
      return;
    }
    setUserId(uid);

    // プロフィールを取得
    const { data: memberRow, error: memberError } = await supabase
      .from("member")
      .select("member_name, avatar_no, introduction")
      .eq("member_id", uid)
      .maybeSingle();

    if (memberError) {
      setError(memberError.message);
      setLoading(false);
      return;
    }

    setProfile({
      userName: memberRow?.member_name ?? "",
      avatarNo: memberRow?.avatar_no ?? null,
      introduction: memberRow?.introduction ?? "",
    });

    // 自分が参加しているグループを取得
    const { data: myRows, error: myError } = await supabase
      .from("group_members")
      .select("group_id, groups(group_id, group_name)")
      .eq("member_id", uid);

    if (myError) {
      setError(myError.message);
      setLoading(false);
      return;
    }

    // 各グループのメンバーをまとめて取得
    const groupIds = (myRows ?? []).map((row) => row.group_id);
    let allMembers = [];

    if (groupIds.length > 0) {
      const { data: memberData, error: allMemberError } = await supabase
        .from("group_members")
        .select("group_id, member_id")
        .in("group_id", groupIds);

      if (allMemberError) {
        setError(allMemberError.message);
        setLoading(false);
        return;
      }
      allMembers = memberData ?? [];
    }

    // 画面で使う形に変換
    const groups = (myRows ?? [])
      .filter((row) => row.groups)
      .map((row) => ({
        groupId: row.group_id,
        title: row.groups.group_name ?? "",
        memberIds: allMembers
          .filter((m) => m.group_id === row.group_id)
          .map((m) => m.member_id),
      }));
    setMyGroups(groups);

    // 自分が完了したタスクから、累計ポイントと件数を計算
    const { data: doneTasks, error: taskError } = await supabase
      .from("task")
      .select("points")
      .eq("assignee_id", uid)
      .eq("status", "done");

    if (taskError) {
      setError(taskError.message);
      setLoading(false);
      return;
    }

    const list = doneTasks ?? [];
    setCompletedCount(list.length);
    setTotalPoints(
      list.reduce((total, task) => total + Number(task.points || 0), 0),
    );

    setLoading(false);
  };

  // 画面を開いたときに読み込む
  useEffect(() => {
    loadData();
  }, []);

  // プロフィールを保存
  const handleProfileSave = async (newProfile) => {
    const { error: updateError } = await supabase
      .from("member")
      .update({
        member_name: newProfile.userName,
        avatar_no: newProfile.avatarNo,
        introduction: newProfile.introduction,
      })
      .eq("member_id", userId);

    if (updateError) {
      window.alert(updateError.message);
      return;
    }

    // 保存した内容を画面に反映
    // 保存した内容を画面に反映
    setProfile({
      userName: newProfile.userName,
      avatarNo: newProfile.avatarNo,
      introduction: newProfile.introduction,
    });

    // 他の画面のプロフィール画像にも更新を通知
    window.dispatchEvent(
      new CustomEvent("member-profile-updated", {
        detail: { memberId: userId },
      }),
    );

    setIsEditOpen(false);
  };

  // 読み込み中・エラーの表示
  if (loading) {
    return <div className="mypage-page">読み込み中...</div>;
  }
  if (error) {
    return (
      <div className="mypage-page">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="mypage-page">
      {/* ページタイトル */}
      <header className="mypage-heading">
        <h1>マイページ</h1>
      </header>

      {/* プロフィール */}
      <section className="mypage-profile">
        <div className="mypage-avatar">
          <MemberAvatar
            className="mypage-profile-avatar"
            memberId={userId}
            name={profile.userName}
            avatarNo={profile.avatarNo}
          />
        </div>

        <div className="mypage-profile-info">
          <div className="mypage-name-row">
            <h2>{profile.userName}</h2>

            <button
              type="button"
              className="mypage-edit-link"
              onClick={() => setIsEditOpen(true)}
            >
              <span aria-hidden="true">✎</span>
              プロフィールを編集
            </button>
          </div>

          {profile.introduction && <p>{profile.introduction}</p>}

          <div className="mypage-stats-inline">
            <span>
              累計貢献：
              <strong>{totalPoints}pt</strong>
            </span>

            <span>
              達成件数：
              <strong>{completedCount}件</strong>
            </span>
          </div>
        </div>
      </section>

      {/* 参加グループ */}
      <section className="mypage-group-section">
        <div className="mypage-section-heading">
          <h2>参加グループ</h2>
          <span>{myGroups.length} groups</span>
        </div>

        {/* グループリストだけスクロール */}
        <div className="mypage-group-scroll">
          {myGroups.length === 0 ? (
            <div className="mypage-empty">
              <p>参加しているグループはありません。</p>
              <p>グループを作成するか、招待コードで参加しましょう。</p>
            </div>
          ) : (
            <div className="mypage-group-grid">
              {myGroups.map((group) => {
                const members = group.memberIds;

                return (
                  <button
                    type="button"
                    key={group.groupId}
                    className="mypage-group-card"
                    onClick={() => navigate(`/group/${group.groupId}`)}
                  >
                    <span
                      className="mypage-group-members"
                      aria-label={`所属メンバー ${members.length}人`}
                    >
                      {members.map((memberId, index) => (
                        <MemberAvatar
                          key={memberId}
                          memberId={memberId}
                          name={`メンバー ${index + 1}`}
                          className="room-card-avatar"
                        />
                      ))}
                    </span>

                    <span className="mypage-group-title">{group.title}</span>

                    <span className="mypage-group-enter">グループに入る →</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* グループ操作 */}
      <section className="mypage-actions">
        <button
          type="button"
          className="mypage-primary-button"
          onClick={() => navigate("/group/join")}
        >
          新しいグループに参加
        </button>

        <button
          type="button"
          className="mypage-secondary-button"
          onClick={() => navigate("/group/add")}
        >
          グループを作成
        </button>
      </section>

      {/* プロフィール編集ポップアップ */}
      {isEditOpen && (
        <MyPageEdit
          profile={profile}
          onSave={handleProfileSave}
          onClose={() => setIsEditOpen(false)}
        />
      )}
    </div>
  );
};

export default MyPage;
