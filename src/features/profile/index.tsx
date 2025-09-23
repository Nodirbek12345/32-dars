import { memo } from "react";
// import { useAuth } from "../auth/service/useAuth";

const Profile = () => {
  // const { getAuthMe } = useAuth();
  // const { data: user } = getAuthMe();
  // interface IUser {
  //   fname: string;
  //   lname: string;
  //   adress: string;
  //   role: string;
  // }
  const handleSubmit = (e: any) => {
    e.preventDefault();
  };
  return (
    <div className="Profile">
      <form
        action=""
        onSubmit={handleSubmit}
        className="flex flex-col w-[150px]"
      >
        <input
          onChange={(e) => e.target.value}
          className="border"
          type="text"
        />
        <input
          onChange={(e) => e.target.value}
          className="border"
          type="text"
        />
        <input
          onChange={(e) => e.target.value}
          className="border"
          type="text"
        />
        <button>submit</button>
      </form>
    </div>
  );
};

export default memo(Profile);
