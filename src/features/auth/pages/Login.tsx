import { memo, useEffect, useRef } from "react";
import type { FormProps, InputRef } from "antd";
import { Alert, Button, Form, Input } from "antd";
import { useAuth } from "../service/useAuth";
import { useDispatch, useSelector } from "react-redux";
import { removeUser, setToken } from "../store/authSlice";
import { Link, useNavigate } from "react-router-dom";
import type { RootState } from "../../../app/store";

type FieldType = {
  email: string;
  password: string;
};

const Login = () => {
  const { signIn } = useAuth();
  const dis = useDispatch();
  const nav = useNavigate();
  const { user } = useSelector((state: RootState) => state.auth);
  const inputRef = useRef<InputRef>(null);

  useEffect(() => {
    inputRef.current!.focus();
  }, []);

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    signIn.mutate(values, {
      onSuccess: (res) => {
        console.log(res);
        dis(setToken(res.data));
        dis(removeUser());
        nav("/");
      },
    });
  };

  const message = signIn.error?.response?.data?.message;
  const errorMessage =
    typeof message === "string"
      ? message
      : message?.map((item: string, inx: number) => <p key={inx}>{item}</p>);

  return (
    <div className="bg-slate-100 h-screen grid place-items-center">
      <div className="max-w-[450px] w-full bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4">Sign in</h2>
        <Form
          name="basic"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
          initialValues={
            user ? { email: user.email, password: user.password } : {}
          }
        >
         <Form.Item<FieldType>
            label="Email"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input ref={inputRef} style={{ height: "40px" }} />
          </Form.Item>

          <Form.Item<FieldType>
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password style={{ height: "40px" }} />
          </Form.Item>

          {signIn.isError && (
            <div className="mb-5">
              <Alert message={errorMessage} type="error" />
            </div>
          )}
          <Form.Item label={null}>
            <Button
              loading={signIn.isPending}
              style={{ width: "100%", height: "40px" }}
              type="primary"
              htmlType="submit"
            >
              Submit
            </Button>
          <Link to={"/register"}>Register</Link>
            </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default memo(Login);
