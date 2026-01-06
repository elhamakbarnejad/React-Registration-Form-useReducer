import { useReducer } from "react";
import BgOverlay from "./components/BgOverlay";
import FormHeader from "./components/FormHeader";

const userReducer = (user, action) => {
  switch (action.type) {
    case "firstName":
      return { ...user, firstName: action.value };
    case "lastName":
      return { ...user, lastName: action.value };
    case "date":
      return { ...user, date: action.value };
    case "gender":
      return { ...user, gender: action.value };
    case "maritalStatus":
      return { ...user, maritalStatus: action.value };
    case "religion":
      return { ...user, religion: action.value };
    case "nationality":
      return { ...user, nationality: action.value };
    case "zipCode":
      return { ...user, zipCode: action.value };
    case "address":
      return { ...user, address: action.value };
    case "phoneNumber":
      return { ...user, phoneNumber: action.value };
    case "email":
      return { ...user, email: action.value };
    default: {
      return user;
    }
  }
};

function App() {
  const [user, dispatch] = useReducer(userReducer, {
    firstName: "",
    lastName: "",
    date: "",
    gender: "",
    maritalStatus: "",
    religion: "",
    nationality: "",
    zipCode: "",
    address: "",
    phoneNumber: "",
    email: "",
  });

  return (
    <>
      <main className="w-dvw">
        <form className="w-[80%] mx-auto rounded-lg my-10 p-10 overflow-y-auto shadow-2xl  bg-white">
          <section id="content" className="w-[90%] mx-auto">
            <FormHeader />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-15 mb-15">
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  نام
                </label>
                <input
                  value={user.firstName}
                  onChange={(e) =>
                    dispatch({ type: "firstName", value: e.target.value })
                  }
                  type="text"
                  placeholder="نام خود را وارد نمایید ...."
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  نام خانوادگی
                </label>
                <input
                  value={user.lastName}
                  onChange={(e) =>
                    dispatch({ type: "lastName", value: e.target.value })
                  }
                  type="text"
                  placeholder="نام خانوادگی خود را وارد نمایید ...."
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>

              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  جنسیت
                </label>
                <select
                  value={user.gender}
                  onChange={(e) =>
                    dispatch({ type: "gender", value: e.target.value })
                  }
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                >
                  <option value="">جنسیت را انتخاب نمایید</option>
                  <option value="Female">زن</option>
                  <option value="Male">مرد</option>
                </select>
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  وضعیت تأهل
                </label>
                <select
                  value={user.maritalStatus}
                  onChange={(e) =>
                    dispatch({ type: "maritalStatus", value: e.target.value })
                  }
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                >
                  <option value="">وضعیت تأهل را انتخاب نمایید</option>
                  <option value="Married">متأهل</option>
                  <option value="Single">مجرد</option>
                </select>
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  تاریخ تولد
                </label>
                <input
                  value={user.age}
                  onChange={(e) =>
                    dispatch({ type: "date", value: e.target.value })
                  }
                  type="date"
                  dir="ltr"
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  مذهب
                </label>
                <input
                  value={user.religion}
                  onChange={(e) =>
                    dispatch({ type: "religion", value: e.target.value })
                  }
                  type="text"
                  placeholder=" مذهب  خود را وارد نمایید ...."
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  کد پستی
                </label>
                <input
                  value={user.zipCode}
                  onChange={(e) => {
                    dispatch({ type: "zipCode", value: e.target.value });
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  placeholder=" کد پستی 10 رقمی خود را وارد نمایید ...."
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200 "
                />
                {user.zipCode &&
                  (!/^\d{10}$/.test(user.zipCode) ||
                    /^(\d)\1{9}$/.test(user.zipCode)) && (
                    <p className="text-red-500 text-sm mt-1">
                      {!/^\d{10}$/.test(user.zipCode)
                        ? "فقط اعداد ۱۰ رقمی مجاز است"
                        : "همه ارقام یکسان مجاز نیست"}{" "}
                    </p>
                  )}
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  ملیت
                </label>
                <input
                  value={user.nationality}
                  onChange={(e) =>
                    dispatch({ type: "nationality", value: e.target.value })
                  }
                  type="text"
                  placeholder=" ملیت  خود را وارد نمایید ...."
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  شماره موبایل{" "}
                </label>
                <input
                  value={user.phoneNumber}
                  onChange={(e) =>
                    dispatch({ type: "phoneNumber", value: e.target.value })
                  }
                  type="text"
                  inputMode="numeric"
                  placeholder=" 19123456789"
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
                {user.phoneNumber &&
                  !/^(?:\+98|0098|0)?9\d{9}$/.test(user.phoneNumber) && (
                    <p className="text-red-500 text-sm mt-1">
                      شماره موبایل معتبر نیست
                    </p>
                  )}
              </div>
              <div>
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  آدرس ایمیل
                </label>
                <input
                  value={user.email}
                  onChange={(e) => {
                    dispatch({ type: "email", value: e.target.value });
                  }}
                  type="email"
                  placeholder="example@gmail.com"
                  className="w-full px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
                {user.email &&
                  !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(user.email) && (
                    <p className="text-red-500 text-sm mt-1">
                      ایمیل معتبر نیست
                    </p>
                  )}
              </div>
              <div className="col-span-full flex flex-col items-center justify-center">
                <label className="block text-zinc-700 font-medium mb-2 mr-2">
                  آدرس
                </label>
                <textarea
                  value={user.address}
                  onChange={(e) =>
                    dispatch({ type: "address", value: e.target.value })
                  }
                  type="text"
                  placeholder=" آدرس  خود را وارد نمایید ...."
                  className="w-[80%] h-full min-h-37.5 px-4 py-2 border primary-border rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-200 resize-none"
                />
              </div>
            </div>
          </section>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="flex-justify w-[15%] bg-[rgba(15,15,128,0.85)] text-2xl rounded-lg py-1.5 text-amber-50 hover:bg-[rgba(15,15,128,1)] duration-150"
            >
              ثبت
            </button>
          </div>
        </form>
      </main>
      <BgOverlay />
    </>
  );
}

export default App;
