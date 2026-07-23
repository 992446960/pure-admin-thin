import { defineFakeRoute } from "vite-plugin-fake-server/client";

export default defineFakeRoute([
  // 账户设置-个人信息
  {
    url: "/mine",
    method: "get",
    response: () => {
      return {
        code: 0,
        message: "操作成功",
        data: {
          avatar: "",
          username: "admin",
          nickname: "Admin",
          email: "",
          phone: "",
          description: ""
        }
      };
    }
  },
  {
    url: "/mine/avatar",
    method: "post",
    response: () => {
      return {
        code: 0,
        message: "操作成功",
        data: null
      };
    }
  },
  // 账户设置-个人安全日志
  {
    url: "/mine-logs",
    method: "get",
    response: () => {
      const list = [];
      return {
        code: 0,
        message: "操作成功",
        data: {
          list,
          total: list.length, // 总条目数
          pageSize: 10, // 每页显示条目个数
          currentPage: 1 // 当前页数
        }
      };
    }
  }
]);
