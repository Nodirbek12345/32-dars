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
        dis(setToken(res.data.accessToken));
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
      <div className="max-w-[450px] w-full h-[530px] px-[57px] bg-white  rounded-[24px] shadow">
        <h2 className="text-[32px] text-center font-bold mt-[90px]">
          Login to Account
        </h2>
        <p className="text-[16px] text-center">
          Please enter your email and password to continue
        </p>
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
            label="Email address:"
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input placeholder="qwerty@gmail.com" ref={inputRef} style={{ height: "40px" }} />
          </Form.Item>

          <Form.Item<FieldType>
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password placeholder="********" style={{ height: "40px" }} />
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
              Sign in
            </Button>
            <p className="text-center mt-[18px]">
              Don’t have an account?
              <Link className="text-blue-500 decoration-solid underline" to={"/register"}> Create Account</Link>
            </p>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default memo(Login);
