import { Button, Form, Input } from "antd";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { hideLoading, showLoading } from "../redux/alertsSlice";

// ... (previous imports)

function ForgotPassword() {
  const { id, token } = useParams();
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async () => {
    try {
      // Check if the password is empty
      if (!password) {
        toast.error("Please enter a new password.");
        return;
      }

      dispatch(showLoading());
      const response = await axios.post(`/reset-password/${id}/${token}`, {
        password,
      });
      dispatch(hideLoading());

      if (response.data.success) {
        toast.success(response.data.message);
        navigate("/login");
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      toast.error("Something went wrong.");
    }
  };

  // ... (remaining code)

  return (
    <div className="authentication">
      <div className="authentication-form card p-3">
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Password" name="password">
            <Input
              type="password"
              placeholder="New Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Form.Item>

          <Button
            className="primary-button my-2 full-width-button"
            htmlType="submit"
          >
            Send
          </Button>
        </Form>
      </div>
    </div>
  );
}

export default ForgotPassword;
