import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

const PasswordInput = ({ value, onChange }) => {
    const [visible,setVisible] = useState(false);
    return (
        <div className="Password">
            <input
                type={visible ? "text" : "password"}
                value={value}
                onChange={onChange}
                placeholder="パスワード"
            />
            {visible ? (
                <VisibilityIcon onClick={() => setVisible(false)} />
            ) : (
                <VisibilityOffIcon onClick={() => setVisible(true)} />
            )}
        </div>
    );
};
export default PasswordInput;