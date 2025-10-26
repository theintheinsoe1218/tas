<template>
  <v-app>
    <v-toolbar
      fixed
      app
      density="compact"
      color="primary"
      v-show="!hiddenToolbar"
    >
      <div class="flex-grow-1"></div>

      <v-btn
        size="small"
        @focus="selectedComputer = 'home'"
        :style="{
          backgroundColor: selectedComputer == 'home' ? 'white' : 'transparent',
          color: selectedComputer == 'home' ? 'black' : 'white',
        }"
        text
        @click="changeRouter('/', 'Home')"
        class="btnBorder"
        style="text-transform: none"
        prepend-icon="mdi-home-outline"
        stacked
      >
        Home
      </v-btn>
      <v-btn
        size="small"
        @focus="selectedComputer = 'task'"
        :style="{
          backgroundColor: selectedComputer == 'task' ? 'white' : 'transparent',
          color: selectedComputer == 'task' ? 'black' : 'white',
        }"
        text
        @click="changeRouter('/task', 'New Task')"
        class="btnBorder"
        style="text-transform: none"
        prepend-icon="mdi-new-box"
        stacked
      >
        New Task
      </v-btn>
      <!-- <v-btn
        size="small"
        @focus="selectedComputer = 'tasklist'"
        :style="{
          backgroundColor:
            selectedComputer == 'tasklist' ? 'white' : 'transparent',
          color: selectedComputer == 'tasklist' ? 'black' : 'white',
        }"
        text
        @click="changeRouter('/tasklist', 'Task List')"
        class="btnBorder"
        style="text-transform: none"
        prepend-icon="mdi-clipboard-list-outline"
        stacked
      >
        Task List
      </v-btn> -->
      <v-menu open-on-hover>
        <template v-slot:activator="{ props }">
          <v-btn
            class="btnBorder"
            size="small"
            v-bind="props"
            :style="{
              backgroundColor:
                selectedComputer == 'tasklist' ? 'white' : 'transparent',
              color: selectedComputer == 'tasklist' ? 'black' : 'white',
            }"
            stacked
            prepend-icon="mdi-clipboard-list-outline"
          >
            <span class="ml-2" style="text-transform: none">Task List</span>
            <!-- <v-icon>mdi-menu-down-outline</v-icon> -->
          </v-btn>
        </template>

        <v-list density="compact">
          <v-list-item
            v-for="(item, i) in taskList"
            :key="i"
            :value="item"
            @click="changeRouter(item.value, item.clickPath)"
            @click-once="selectedComputer = 'tasklist'"
          >
            <template v-slot:prepend>
              <v-icon :icon="item.icon"></v-icon>
            </template>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
      <v-btn
        size="small"
        @focus="selectedComputer = 'meeting'"
        :style="{
          backgroundColor:
            selectedComputer == 'meeting' ? 'white' : 'transparent',
          color: selectedComputer == 'meeting' ? 'black' : 'white',
        }"
        text
        @click="changeRouter('/meeting', 'Meeting')"
        class="btnBorder"
        style="text-transform: none"
        prepend-icon="mdi-clipboard-list-outline"
        stacked
      >
        meeting
      </v-btn>
      <v-btn
        size="small"
        @focus="selectedComputer = 'emotion'"
        :style="{
          backgroundColor:
            selectedComputer == 'emotion' ? 'white' : 'transparent',
          color: selectedComputer == 'emotion' ? 'black' : 'white',
        }"
        text
        @click="changeRouter('/emotion', 'Emotion')"
        class="btnBorder"
        style="text-transform: none"
        prepend-icon="mdi-clipboard-list-outline"
        stacked
      >
        Emotion
      </v-btn>

      <v-menu open-on-hover>
        <template v-slot:activator="{ props }">
          <v-btn
            class="btnBorder"
            size="small"
            v-bind="props"
            :style="{
              backgroundColor:
                selectedComputer == 'report' ? 'white' : 'transparent',
              color: selectedComputer == 'report' ? 'black' : 'white',
            }"
            stacked
            prepend-icon="mdi-clipboard-text-clock-outline"
          >
            <span class="ml-2" style="text-transform: none">Report</span>
          </v-btn>
        </template>

        <v-list density="compact">
          <v-list-item
            v-for="(item, i) in reportList"
            :key="i"
            :value="item"
            @click="changeRouter(item.value, item.clickPath)"
            @click-once="selectedComputer = 'report'"
          >
            <template v-slot:prepend>
              <v-icon :icon="item.icon"></v-icon>
            </template>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>

      <v-menu open-on-hover>
        <template v-slot:activator="{ props }">
          <v-btn
            class="btnBorder"
            size="small"
            v-bind="props"
            :style="{
              backgroundColor:
                selectedComputer == 'setting' ? 'white' : 'transparent',
              color: selectedComputer == 'setting' ? 'black' : 'white',
            }"
            stacked
            prepend-icon="mdi-table-cog"
          >
            <span class="ml-2" style="text-transform: none">Setting</span>
          </v-btn>
        </template>

        <v-list density="compact">
          <v-list-item
            v-for="(item, i) in settingList"
            :key="i"
            :value="item"
            @click="changeRouter(item.value, item.clickPath)"
            @click-once="selectedComputer = 'setting'"
          >
            <template v-slot:prepend>
              <v-icon :icon="item.icon"></v-icon>
            </template>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
      <div class="flex-grow-1"></div>
      <v-menu open-on-hover>
        <template v-slot:activator="{ props }">
          <v-btn v-bind="props">
            <span class="ml-2" style="text-transform: none">{{
              loginUser.profileName
            }}</span>
          </v-btn>
        </template>

        <v-list nav density="compact">
          <v-list-item
            v-for="(item, i) in profileListMenu"
            :key="i"
            :value="item"
            @click="changeRouter(item.value, item.clickPath)"
          >
            <template v-slot:prepend>
              <v-icon :icon="item.icon"></v-icon>
            </template>
            <v-list-item-title>{{ item.title }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
      <!-- </v-app-bar> -->
    </v-toolbar>
    <router-view :hideToolbar="hideToolbar" />
    <div>
      <v-dialog v-model="logoutModel" persistent max-width="350">
        <v-card>
          <v-card-title class="title">ထွက်ရန် သေချာပြီလား?</v-card-title>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="error" text @click="logoutModel = false"
              >မလုပ်ပါ</v-btn
            >
            <v-btn color="primary" depressed @click="logout">ထွက်မည်</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </div>
  </v-app>
</template>

<script>
import axios from "./config";
export default {
  data: () => ({
    hiddenToolbar: true,
    selectedComputer: "home",
    logoutModel: false,
    settingList: [
      {
        title: "Task During",
        icon: "mdi-clipboard-text-outline",
        value: "/taskduring",
        clickPath: "Task During",
      },
      {
        title: "Task Type",
        icon: "mdi-clipboard-text-outline",
        value: "/tasktype",
        clickPath: "Task Type",
      },
      {
        title: "Group Task",
        icon: "mdi-format-list-bulleted",
        value: "/grouptask",
        clickPath: "Group Task",
      },
      {
        title: "Branch",
        icon: "mdi-home-analytics",
        value: "/branch",
        clickPath: "Branch",
      },
      {
        title: "Company",
        icon: "mdi-office-building",
        value: "/company",
        clickPath: "Company",
      },
      {
        title: "UserAccount",
        icon: "mdi-account",
        value: "/useraccount",
        clickPath: "UserAccount",
      },
    ],
    taskList: [
      {
        title: "User Task List",
        icon: "mdi-table-account",
        value: "/usertasklist",
        clickPath: "User Task List",
      },
      {
        title: "Task Type List",
        icon: "mdi-format-list-bulleted",
        value: "/tasktypelist",
        clickPath: "Task Type List",
      },
      {
        title: "Tracking List",
        icon: "mdi-timeline-clock-outline",
        value: "/trackinglist",
        clickPath: "Tracking List",
      },
    ],
    loginUser: {},
    profileListMenu: [
      {
        title: "Change Password",
        icon: "mdi-lock",
        value: "/change_password",
        clickPath: "Change Password",
      },
      {
        title: "Logout",
        icon: "mdi-logout",
        value: "/logout",
        clickPath: "LogOut",
      },
    ],
    clickPath: "Home",
    reportList: [
      {
        title: "Montly Task Report",
        icon: "mdi-chart-box-outline",
        value: "/mtreport",
        clickPath: "Montly Task Report",
      },
    ],
  }),
  props: {},
  mounted: function () {
    this.loginMounted();
  },
  methods: {
    hideToolbar: function () {
      this.loginMounted();
    },
    changeRouter: function (path, clickPath) {
      if (path == "/logout") {
        this.logoutModel = true;
      } else if (path == "/change_password") {
        this.passwordModel = true;
      } else {
        this.clickPath = clickPath;
        this.$router
          .push({
            path: path,
          })
          .catch(() => {});
      }
    },
    logout: function () {
      localStorage.setItem(
        "loginUser",
        JSON.stringify({
          userName: "",
          password: "",
          role: "",
        })
      );
      this.changeRouter("/login");
      this.logoutModel = false;
      this.hiddenToolbar = true;
    },
    loginMounted() {
      if (this.isLogin) {
        this.selectedComputer = JSON.parse(
          localStorage.getItem("selectedComputer")
        );
        this.hiddenToolbar = false;
      } else {
        this.hiddenToolbar = true;
        this.$router.push("/login").catch(() => {});
      }
    },
  },
  computed: {
    showComputer() {
      switch (this.$vuetify.display.name) {
        case "xs":
          return false;
        case "sm":
          return false;
        case "md":
          return true;
        case "lg":
          return true;
        case "xl":
          return true;
      }
    },
    isLogin: function () {
      this.loginUser = JSON.parse(localStorage.getItem("loginUser"));
      if (
        this.loginUser?.password != "" &&
        this.loginUser?.password != undefined
      ) {
        axios.defaults.headers.common[
          "Authorization"
        ] = `${this.loginUser.password}`;
        return true;
      } else {
        return false;
      }
    },
  },
  watch: {
    selectedComputer() {
      localStorage.setItem(
        "selectedComputer",
        JSON.stringify(this.selectedComputer)
      );
    },
  },
  components: {},
};
</script>
<style scoped>
.btnBorder {
  border-radius: 30px 30px 0px 0px;
}
</style>
<style>
html::-webkit-scrollbar {
  width: 0px;
}

html::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0.699);
  border-radius: 3px;
}

html::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #4caf50;
  padding: 3px;
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0.5);
}

div::-webkit-scrollbar {
  width: 10px;
  height: 0px;
}

div::-webkit-scrollbar-track {
  -webkit-box-shadow: inset 0 0 1px rgba(0, 0, 0, 0.699);

  border-radius: 3px;
}

div::-webkit-scrollbar-thumb {
  border-radius: 3px;
  background: #1867c0;
  -webkit-box-shadow: inset 0 0 0px rgba(0, 0, 0, 0.5);
}
</style>
<style>
table,
.th {
  border-collapse: collapse;
}

td,
th {
  border: 1px solid rgb(215, 215, 215);
  padding: 0 1px !important;
}

.swal2-confirm {
  color: #ffffff !important;
}
.swal2-cancel {
  color: #000000 !important;
}
</style>
