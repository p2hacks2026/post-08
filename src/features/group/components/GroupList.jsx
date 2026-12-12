import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../../../lib/supabase";
import Grid from "@mui/material/Grid";
import GroupCard from "./GroupCard";
import "./GroupList.css";

const GroupList = () => {
  const navigate = useNavigate();

  //自分が参加しているグループの一覧を表示する
  const [groups, setGroups] = useState([]); // [{ groupId, title }]
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //自分が参加しているグループを読み込む
  const loadGroups = async () => {
    setLoading(true);
    setError("");

    const { data: userData } = await supabase.auth.getUser();
    const uid = userData?.user?.id;

    if (!uid) {
      setLoading(false);
      navigate("/auth/login");
      return;
    }

    //自分が参加しているグループを取得
    const { data, error: loadError } = await supabase
      .from("group_members")
      .select("groups(group_id, group_name)")
      .eq("member_id", uid);

    if (loadError) {
      setError(loadError.message);
      setLoading(false);
      return;
    }

    //画面で使う形に変換
    // グループID一覧
    const groupIds = (data ?? [])
      .filter((row) => row.groups)
      .map((row) => row.groups.group_id);

    // グループのメンバーを取得
    let allMembers = [];

    if (groupIds.length > 0) {
      const { data: memberData, error: memberError } = await supabase
        .from("group_members")
        .select("group_id, member_id")
        .in("group_id", groupIds);

      if (memberError) {
        setError(memberError.message);
        setLoading(false);
        return;
      }

      allMembers = memberData ?? [];
    }

    // 画面で使う形に変換
    const list = (data ?? [])
      .filter((row) => row.groups)
      .map((row) => ({
        groupId: row.groups.group_id,
        title: row.groups.group_name,
        memberIds: allMembers
          .filter((member) => member.group_id === row.groups.group_id)
          .map((member) => member.member_id),
      }));

    setGroups(list);
    setLoading(false);
  };

  useEffect(() => {
    loadGroups();
  }, []);

  const changePage = () => {
    navigate("/");
  };

  //読み込み中・エラーの表示
  if (loading) {
    return <div>読み込み中...</div>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <h1>ルーム一覧</h1>

      <div className="group-grid">
        <Grid container rowSpacing={1} columnSpacing={2}>
          {groups.map((group) => (
            <Grid size={6} key={group.groupId}>
              <GroupCard
                id={group.groupId}
                title={group.title}
                memberIds={group.memberIds}
              />
            </Grid>
          ))}

          <Grid size={6}>
            <div className="group-add" onClick={() => navigate("/group/add")}>
              <span>＋</span>
              <p>新しいグループ</p>
            </div>
          </Grid>
        </Grid>
      </div>

      <button onClick={changePage}>戻る</button>
    </div>
  );
};

export default GroupList;
