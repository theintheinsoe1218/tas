import { createRouter, createWebHistory } from "vue-router/auto";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: () =>
        import(/* webpackChunkName: "home" */ "../pages/Home.vue"),
    },
    {
      path: "/login",
      name: "login",
      component: () =>
        import(/* webpackChunkName: "login" */ "../pages/login.vue"),
    },
    {
      path: "/useraccount",
      name: "useraccount",
      component: () =>
        import(/* webpackChunkName: "useraccount" */ "../pages/UserAcc.vue"),
    },
    {
      path: "/company",
      name: "company",
      component: () =>
        import(/* webpackChunkName: "company" */ "../pages/Company.vue"),
    },
    {
      path: "/branch",
      name: "branch",
      component: () =>
        import(/* webpackChunkName: "branch" */ "../pages/Branch.vue"),
    },
    {
      path: "/grouptask",
      name: "grouptask",
      component: () =>
        import(/* webpackChunkName: "grouptask" */ "../pages/GroupTask.vue"),
    },
    {
      path: "/tasktype",
      name: "tasktype",
      component: () =>
        import(/* webpackChunkName: "tasktype" */ "../pages/TaskType.vue"),
    },
    {
      path: "/task",
      name: "task",
      component: () =>
        import(/* webpackChunkName: "task" */ "../pages/Task.vue"),
    },
    {
      path: "/taskduring",
      name: "taskduring",
      component: () =>
        import(/* webpackChunkName: "taskduring" */ "../pages/TaskDuring.vue"),
    },
    {
      path: "/usertasklist",
      name: "usertasklist",
      component: () =>
        import(
          /* webpackChunkName: "usertasklist" */ "../pages/UserTaskList.vue"
        ),
    },
    {
      path: "/tasktypelist",
      name: "tasktypelist",
      component: () =>
        import(
          /* webpackChunkName: "tasktypelist" */ "../pages/TaskTypeList.vue"
        ),
    },
    {
      path: "/trackinglist",
      name: "trackinglist",
      component: () =>
        import(
          /* webpackChunkName: "trackinglist" */ "../pages/TrackingList.vue"
        ),
    },
    {
      path: "/mtreport",
      name: "montlytaskreport",
      component: () =>
        import(
          /* webpackChunkName: "montlytaskreport" */ "../pages/MontlyTaskReport.vue"
        ),
    },
  ],
});

// Workaround for https://github.com/vitejs/vite/issues/11804
router.onError((err, to) => {
  if (err?.message?.includes?.("Failed to fetch dynamically imported module")) {
    if (localStorage.getItem("vuetify:dynamic-reload")) {
      console.error("Dynamic import error, reloading page did not fix it", err);
    } else {
      console.log("Reloading page to fix dynamic import error");
      localStorage.setItem("vuetify:dynamic-reload", "true");
      location.assign(to.fullPath);
    }
  } else {
    console.error(err);
  }
});

router.isReady().then(() => {
  localStorage.removeItem("vuetify:dynamic-reload");
});

export default router;
