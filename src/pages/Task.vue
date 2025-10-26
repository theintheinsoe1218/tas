<template>
  <v-row no-gutters>
    <v-col cols="12" md="8" sm="12" class="mt-1">
      <v-row no-gutters>
        <v-col cols="12" md="12" v-if="loginUser.role == 'MANAGER'">
          <v-radio-group v-model="selectedUser" inline>
            <v-radio label="ADMIN" value="ADMIN"></v-radio>
            <v-radio label="NEW" value="NEW"></v-radio>
          </v-radio-group>
        </v-col>
        <v-col cols="12" md="12" v-if="loginUser.role == 'LEADER'">
          <v-radio-group v-model="selectedUser" inline>
            <v-radio label="ADMIN" value="ADMIN"></v-radio>
            <v-radio label="MANAGER" value="MANAGER"></v-radio>
            <v-radio label="New" value="NEW"></v-radio>
          </v-radio-group>
        </v-col>

        <v-col cols="12" md="12">
          <v-form class="pt-2">
            <v-row no-gutters>
              <v-col cols="4" class="pl-2">
                <v-autocomplete
                  v-model="taskDto.groupTaskDto"
                  :items="groupTaskList"
                  item-title="groupTaskName"
                  item-value="groupTaskId"
                  label="Group Task Name"
                  return-object
                  density="compact"
                  filled
                ></v-autocomplete>
              </v-col>
              <v-col cols="4" class="pl-2">
                <v-autocomplete
                  v-model="taskDto.taskTypeDto"
                  :items="taskTypeList"
                  item-title="name"
                  item-value="taskTypeId"
                  label="Task Type"
                  return-object
                  density="compact"
                  filled
                  :readonly="allStatus"
                  @update:modelValue="onTaskTypeSelected"
                ></v-autocomplete>
              </v-col>
              <v-col cols="3" class="pl-4">
                <v-btn
                  :class="{ 'bg-primary': !allStatus, 'bg-grey': allStatus }"
                  @click="clickAllStatus"
                >
                  All
                </v-btn>
              </v-col>
            </v-row>
          </v-form>
        </v-col>

        <v-col cols="12" md="12">
          <v-table
            fixed-header
            :height="
              loginUser.role === 'ADMIN' || loginUser.role === 'STAFF'
                ? '79vh'
                : '70vh'
            "
            density="compact"
            style="background-color: #d9d9d9"
          >
            <template v-slot:default>
              <tbody>
                <tr
                  v-for="(item, index) in taskList.taskDto"
                  :key="item.taskTypeDto.taskTypeId"
                  @click="selectedOne = item"
                >
                  <td class="text-center">{{ index + 1 }}</td>
                  <td class="text-start">{{ item.taskTypeDto?.name }}</td>
                  <td class="text-start">
                    <v-autocomplete
                      v-model="item.taskDuringDto"
                      :items="item.taskDuringList || []"
                      item-title="type"
                      item-value="taskDuring"
                      label="Task During"
                      density="compact"
                      filled
                      hide-details
                      solo
                      return-object
                      @update:modelValue="
                        (val) => {
                          if (val)
                            item.taskDuring = Number(val.taskDuring) || 0;
                        }
                      "
                    />
                  </td>
                  <td class="text-start">
                    <v-text-field
                      v-model="item.taskDuring"
                      density="compact"
                      hide-details
                      solo
                      label="During Minutes"
                    ></v-text-field>
                  </td>
                  <td class="text-start">
                    <v-autocomplete
                      v-model="item.priority"
                      item-text="priorityType"
                      item-title="priorityType"
                      item-value="priorityType"
                      :items="priorityList"
                      density="compact"
                      hide-details
                      solo
                      label="Priority"
                    >
                    </v-autocomplete>
                  </td>
                  <td class="text-start">
                    <v-text-field
                      v-model="item.remark"
                      density="compact"
                      hide-details
                      solo
                      label="Remark"
                    ></v-text-field>
                  </td>
                  <td class="text-center">
                    <v-btn
                      class="ml-1"
                      small
                      icon
                      color="red"
                      @click="clickDelete(item)"
                      density="compact"
                    >
                      <v-icon size="small">mdi-window-close</v-icon>
                    </v-btn>
                  </td>
                </tr>
                <v-divider />
              </tbody>
            </template>
          </v-table>
        </v-col>
      </v-row>
    </v-col>

    <v-col cols="12" md="4" sm="12">
      <v-row class="align-center pa-2" no-gutters>
        <v-col>
          <v-form class="pt-2">
            <v-row no-gutters>
              <v-col cols="12">
                <v-date-picker
                  v-model="taskDto.assignDate"
                  elevation="1"
                  show-adjacent-months
                  hide-header
                  width="100%"
                  multiple
                ></v-date-picker>
              </v-col>
              <v-col cols="12" md="6" class="pt-4">
                <v-autocomplete
                  v-model="taskDto.branchDto"
                  :items="branchList"
                  item-title="branchName"
                  item-value="branchId"
                  label="Branch Name"
                  return-object
                  density="compact"
                  filled
                  @update:modelValue="getUserListByType"
                ></v-autocomplete>
              </v-col>
              <v-col cols="12" md="6" class="pt-4 pl-2">
                <v-autocomplete
                  v-model="taskDto.userType"
                  :items="userTypeList"
                  label="User Type"
                  density="compact"
                  filled
                  @update:modelValue="getUserListByType"
                ></v-autocomplete>
              </v-col>

              <v-col cols="12" class="pt-2">
                <v-autocomplete
                  v-model="taskDto.assignBy"
                  :items="userList"
                  item-title="profileName"
                  label="User Name"
                  return-object
                  density="compact"
                  filled
                ></v-autocomplete>
              </v-col>
              <v-col cols="12" class="text-right pb-2">
                <v-btn class="bg-primary mt-2 rounded-lg" @click="saveTask">
                  {{ saveOrUpdate }}
                </v-btn>
              </v-col>
            </v-row>
          </v-form>
        </v-col>
      </v-row>
    </v-col>
  </v-row>
</template>

<script>
import grouptaskService from "../service/GroupTaskService";
import taskTypeService from "../service/TaskTypeService";
import branchService from "../service/BranchService";
import userService from "../service/UserAccountService";
import taskService from "../service/TaskService";
import { format } from "date-fns";

export default {
  data: () => ({
    height: "70vh",
    selectedRadio: "",
    saveOrUpdate: "SAVE",
    selectedOne: null,
    taskList: {
      taskDto: [],
    },
    taskDto: {
      groupTaskDto: null,
      taskTypeDto: null,
      assignDate: [],
      branchDto: null,
      userType: "ADMIN",
      assignBy: null,
    },
    groupTaskList: [],
    taskTypeList: [],
    branchList: [],
    userList: [],
    userTypeList: ["ADMIN", "MANAGER", "LEADER", "STAFF"],
    allStatus: false,
    taskDuringList: [],
    priorityList: ["HIGHEST", "HIGH", "MEDIUM", "LOW", "LOWEST"],
    priorityType: "HIGHEST",
    taskIdCounter: 1,
    loginUser: {},
    selectedUser: "ADMIN",
  }),

  mounted() {
    this.loginUser = JSON.parse(localStorage.getItem("loginUser"));

    if (this.loginUser.role == "ADMIN" || this.selectedUser == "NEW") {
      this.getGroupTaskList();
    } else {
      this.getGroupTaskListByRole();
    }

    if (this.loginUser.role == "ADMIN") {
      this.getBranchList();
    } else {
      this.getBranchListByLoginUser();
    }
  },

  methods: {
    formatDate(date) {
      return format(new Date(date), "dd-MM-yyyy");
    },

    getGroupTaskList() {
      grouptaskService
        .getGroupTaskList(this.loginUser.branchId)
        .then((response) => {
          this.groupTaskList = [...response];
          this.taskDto.groupTaskDto = this.groupTaskList[0];
          this.getTaskTypeList();
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    getGroupTaskListByRole() {
      const currentDate = this.formatDate(new Date());
      grouptaskService
        .getGroupTaskListByRole(
          this.selectedUser,
          this.loginUser?.userId,
          currentDate
        )
        .then((response) => {
          this.groupTaskList.splice(0, this.getGroupTaskList.length);
          this.groupTaskList = [...response];
          this.taskDto.groupTaskDto = this.groupTaskList[0];
          this.getTaskTypeListByRole();
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },

    getTaskTypeList() {
      if (this.taskDto.groupTaskDto?.groupTaskId > 0) {
        this.allStatus = false;
      }
      taskTypeService
        .getTaskTypeListByGroupTaskd(this.taskDto.groupTaskDto?.groupTaskId)
        .then((response) => {
          this.taskTypeList = [...response];

          if (this.allStatus) {
            const formattedDates = this.taskDto.assignDate.map((d) =>
              this.formatDate(d)
            );
            this.taskList.taskDto = response.map((taskType) => ({
              taskId: this.taskIdCounter++,
              taskTypeDto: taskType,
              taskDuringList: taskType.taskDuringList || [],
              taskDuringDto: null,
              priority: this.priorityType,
              remark: "",
              assignDate: formattedDates,
              assignBy: this.taskDto.assignBy,
            }));
          }
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    getTaskTypeListByRole() {
      const currentDate = this.formatDate(new Date());
      if (this.taskDto.groupTaskDto?.groupTaskId > 0) {
        this.allStatus = false;
      }
      taskTypeService
        .getTaskTypeListByRow(
          this.taskDto.groupTaskDto?.taskTypeId,
          this.selectedUser,
          this.loginUser?.userId,
          currentDate,
          this.taskDto.groupTaskDto?.taskId
        )
        .then((response) => {
          this.taskTypeList = [...response];

          if (this.allStatus) {
            const formattedDates = this.taskDto.assignDate.map((d) =>
              this.formatDate(d)
            );

            this.taskList.taskDto = response.map((taskType) => ({
              taskId: this.taskIdCounter++,
              taskTypeDto: taskType,
              taskDuringList: taskType.taskDuringList || [],
              taskDuringDto: null,
              taskDuring: taskType.duringTask,
              priority: taskType.priority,
              remark: taskType.remark,
              assignDate: formattedDates,
              assignBy: this.taskDto.assignBy,
            }));
          }
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },

    getBranchList() {
      branchService
        .getBranchList()
        .then((response) => {
          this.branchList = [...response];
          if (this.branchList.length > 0) {
            this.taskDto.branchDto = this.branchList[0];
          }

          this.getUserListByType();
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    getBranchListByLoginUser() {
      branchService
        .getBranchListByLoginUser(this.loginUser?.userId)
        .then((response) => {
          this.branchList = [...response];
          if (this.branchList.length > 0) {
            this.taskDto.branchDto = this.branchList[0];
          }

          this.getUserListByType();
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },

    getUserListByType() {
      userService
        .getUserList(this.taskDto?.userType, this.taskDto.branchDto?.branchId)
        .then((response) => {
          this.userList.splice(0);
          this.userList = [...response];
          this.taskDto.assignBy = this.userList[0];
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },

    onTaskTypeSelected(selectedTaskType) {
      if (!selectedTaskType) return;

      const formattedDates = this.taskDto.assignDate.map((d) =>
        this.formatDate(d)
      );

      if (this.selectedUser == "NEW") {
        this.taskList.taskDto.push({
          taskId: this.taskIdCounter++,
          taskTypeDto: selectedTaskType,
          taskDuringList: selectedTaskType.taskDuringList || [],
          taskDuringDto: null,
          priority: this.priorityType,
          remark: "",
          assignDate: formattedDates,
          assignBy: this.taskDto.assignBy,
          status: "PENDING",
        });
      } else if (this.loginUser.role == "ADMIN") {
        this.taskList.taskDto.push({
          taskId: this.taskIdCounter++,
          taskTypeDto: selectedTaskType,
          taskDuringList: selectedTaskType.taskDuringList || [],
          taskDuringDto: null,
          priority: this.priorityType,
          remark: "",
          assignDate: formattedDates,
          assignBy: this.taskDto.assignBy,
          status: "PENDING",
        });
      } else {
        this.taskTypeList.forEach((taskType) => {
          this.taskList.taskDto.push({
            taskId: this.taskIdCounter++,
            taskTypeDto: taskType,
            taskDuringDto: null,
            taskDuringList: selectedTaskType.taskDuringList || [],
            taskDuring: taskType.duringTask,
            priority: taskType.priority,
            remark: taskType.remark || "",
            assignDate: formattedDates,
            assignBy: this.taskDto.assignBy,
            status: "PENDING",
          });
        });
      }

      this.taskDto.taskTypeDto = null;
    },
    saveTask() {
      const newTaskDto = [];

      this.taskDto.assignDate.forEach((d) => {
        const formattedDate = this.formatDate(d);
        this.taskList.taskDto.forEach((task) => {
          newTaskDto.push({
            taskId: task.taskId,
            taskTypeDto: task.taskTypeDto,
            taskDuring: task.taskDuring,
            priority: task.priority,
            remark: task.remark,
            assignDate: formattedDate,
            assignBy: this.taskDto.assignBy,
            branchDto: this.taskDto.branchDto,
            status: "PENDING",
          });
        });
      });

      const payload = {
        taskDto: newTaskDto,
      };

      if (this.saveOrUpdate === "SAVE") {
        taskService
          .addTask(payload)
          .then((response) => {})
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },

    clickDelete(item) {
      this.taskList.taskDto = this.taskList.taskDto.filter(
        (row) => row.taskId !== item.taskId
      );
    },

    clickAllStatus() {
      this.allStatus = !this.allStatus;

      if (this.allStatus) {
        this.taskDto.groupTaskDto = { groupTaskId: 0, groupTaskName: "All" };
      } else {
        this.taskDto.groupTaskDto =
          this.groupTaskList.length > 0 ? this.groupTaskList[0] : null;
      }
      if (this.selectedUser != "NEW") {
        this.getTaskTypeListByRole();
      } else {
        this.getTaskTypeList();
      }
    },
  },
  computed: {
    isFormValid() {
      return !!this.taskDto.name;
    },
    loginUser() {
      const user = JSON.parse(localStorage.getItem("loginUser"));

      if (user.role == "STAFF") {
        this.selectedUser = "ALL";
        this.userTypeList = ["STAFF"];

        this.taskDto.userType = this.userTypeList[0];
      } else if (user.role == "MANAGER") {
        this.userTypeList = ["MANAGER", "LEADER", "STAFF"];

        this.taskDto.userType = this.userTypeList[0];
      } else if (user.role == "LEADER") {
        this.userTypeList = ["LEADER", "STAFF"];

        this.taskDto.userType = this.userTypeList[0];
      }
      return user ? user : {};
    },
  },

  watch: {
    userType(newVal) {
      this.taskDto.userType = newVal;
    },

    "taskDto.assignDate"(newDates) {
      if (!this.taskList.taskDto || this.taskList.taskDto.length === 0) return;

      const formattedDates = newDates.map((d) => this.formatDate(d));
      this.taskList.taskDto.forEach((row) => {
        row.assignDate = [...formattedDates];
      });
    },
    "taskDto.assignBy"(newUser) {
      if (!this.taskList.taskDto || this.taskList.taskDto.length === 0) return;
      this.taskList.taskDto.forEach((row) => {
        row.assignBy = newUser;
      });
    },

    "taskDto.groupTaskDto"() {
      if (this.selectedUser == "NEW") {
        this.getTaskTypeList();
      } else if (this.loginUser.role == "ADMIN") {
        this.getTaskTypeList();
      } else if (this.selectedUser == "MANAGER") {
        this.getTaskTypeListByRole();
      } else if (this.loginUser.role == "STAFF") {
        this.getTaskTypeListByRole();
      } else {
        this.getTaskTypeListByRole();
      }
    },
    selectedUser(newVal) {
      if (newVal == "NEW" || this.loginUser.role == "ADMIN") {
        this.getGroupTaskList();
      } else if (newVal == "MANAGER" || newVal == "ADMIN") {
        this.getGroupTaskListByRole();
      } else if (newVal == "ALL") {
        this.getGroupTaskListByRole();
      } else {
        this.getGroupTaskListByRole();
      }
    },
  },
};
</script>

<style scoped>
table,
.th {
  border-collapse: collapse;
}

td {
  border: none !important;
  padding: 0 1px !important;
}
</style>
