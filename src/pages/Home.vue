<template>
  <v-row no-gutters>
    <v-col
      cols="6"
      md="2"
      class="pt-3 pl-2"
      v-if="selectedAction == 'TASK'"
      style="height: 30px"
    >
      <v-autocomplete
        v-model="userAccountDto"
        :items="userList"
        item-text="profileName"
        item-title="profileName"
        label="User Name"
        density="compact"
        variant="outlined"
        return-object
        filled
        @update:modelValue="getTaskListByTask"
      ></v-autocomplete>
    </v-col>
    <v-col cols="12" md="12" class="pl-2 pt-1">
      <v-row no-gutters class="align-center">
        <v-col
          v-for="(status, index) in statusList"
          :key="index"
          cols="6"
          md="1"
          class="px-2 pt-3"
        >
          <v-btn
            :color="selectedStatus === status ? 'primary' : 'grey-lighten-2'"
            :variant="selectedStatus === status ? 'elevated' : 'flat'"
            class="status-btn text-none mb-2"
            @click="selectedStatus = status"
          >
            <span style="font-size: 11px">{{ status }}</span>
          </v-btn>
        </v-col>
      </v-row>
    </v-col>

    <v-col
      cols="12"
      md="12"
      class="px-2"
      :style="{
        height: selectedAction === 'TASK' ? '400px' : '470px',
        overflowY: 'auto',
        paddingBottom: '60px',
        scrollbarWidth: 'none',
      }"
    >
      <v-row dense>
        <v-col v-for="(task, index) in taskList" :key="index" cols="12" md="4">
          <v-card class="pa-4 rounded-lg" variant="outlined">
            <v-row dense>
              <v-col cols="6">
                <div class="text-subtitle-2 text-grey">Task Type</div>
                <div class="text-body-1">
                  {{ task.taskTypeDto?.name }}
                </div>
              </v-col>
              <v-col cols="6">
                <div class="text-subtitle-2 text-grey">Date</div>
                <div class="text-body-1 font-weight-medium">
                  {{ task?.assignDate }}
                </div>
              </v-col>
            </v-row>

            <v-row dense>
              <v-col cols="6">
                <div class="text-subtitle-2 text-grey">Time</div>
                <div class="text-body-1 font-weight-medium">
                  {{ task?.taskDuring }}
                </div>
              </v-col>
              <v-col cols="6">
                <div class="text-subtitle-2 text-grey">Priority</div>
                <div
                  class="text-body-1 font-weight-medium"
                  :class="{
                    'text-blue-darken-2': task?.priority === 'LOWEST',
                    'text-success': task?.priority === 'LOW',
                    'text-warning': task?.priority === 'MEDIUM',
                    'text-error': task?.priority === 'HIGH',
                    'text-red-darken-4': task?.priority === 'HIGHEST',
                  }"
                >
                  {{ task?.priority }}
                </div>
              </v-col>
            </v-row>

            <v-row dense>
              <v-col cols="12">
                <div class="text-subtitle-2 text-grey">Remark</div>
                <div class="text-body-1 font-weight-medium">
                  {{ task?.remark }}
                </div>
              </v-col>
            </v-row>
            <div class="text-center my-2">
              <v-btn
                size="small"
                :color="
                  task.status === 'PENDING' ? 'warning' : 'grey-lighten-2'
                "
                class="mx-1 rounded-pill"
                :variant="task.status === 'PENDING' ? 'elevated' : 'flat'"
                :outlined="task.status === 'PENDING'"
                :class="{
                  'font-weight-bold': task.status === 'PENDING',
                }"
                @click="isCurrentUserSame && updateTaskStatus(task, 'PENDING')"
              >
                Pending
              </v-btn>

              <v-btn
                size="small"
                :color="
                  task.status === 'INPROGRESS' ? 'info' : 'grey-lighten-2'
                "
                class="mx-1 rounded-pill"
                :variant="task.status === 'INPROGRESS' ? 'elevated' : 'flat'"
                :outlined="task.status === 'INPROGRESS'"
                :class="{
                  'font-weight-bold': task.status === 'IN PROGRESS',
                }"
                @click="
                  isCurrentUserSame && updateTaskStatus(task, 'INPROGRESS')
                "
              >
                In Progress
              </v-btn>

              <v-btn
                size="small"
                :color="task.status === 'DONE' ? 'success' : 'grey-lighten-2'"
                class="mx-1 rounded-pill"
                :variant="task.status === 'DONE' ? 'elevated' : 'flat'"
                :outlined="task.status === 'DONE'"
                :class="{
                  'font-weight-bold': task.status === 'DONE',
                }"
                @click="isCurrentUserSame && updateTaskStatus(task, 'DONE')"
              >
                Done
              </v-btn>
            </div>

            <v-divider class="my-2"></v-divider>

            <v-row dense>
              <v-col cols="6" class="pl-5">
                <div class="text-caption text-grey">Comments</div>
                <div class="">
                  <v-btn
                    density="comfortable"
                    icon
                    fab
                    @click="clickComment(task)"
                    color="primary"
                    class="ml-3"
                  >
                    <p>{{ task.commentCount }}</p></v-btn
                  >
                </div>
              </v-col>
              <v-col cols="6" class="text-center">
                <div class="text-caption text-grey">Ratings</div>
                <div>
                  <v-btn
                    density="comfortable"
                    icon
                    fab
                    @click="clickRating(task)"
                    color="primary"
                    class="ml-3"
                  >
                    <p>{{ task.ratingCount }}</p></v-btn
                  >
                </div>
              </v-col>
              <v-col cols="6" class="pl-5">
                <div class="text-caption text-grey">Photos</div>
                <div class="">
                  <v-btn
                    density="comfortable"
                    icon
                    fab
                    @click="clickPhoto(task)"
                    color="primary"
                    class="ml-3"
                  >
                    <p>
                      {{ task.photoCount }}
                    </p></v-btn
                  >
                </div>
              </v-col>
              <v-col cols="6" class="text-center">
                <div class="text-caption text-grey">Created By</div>
                <div class="text-body-1 font-weight-bold">
                  {{ task.userAccountDto?.userName }}
                </div>
              </v-col>
            </v-row>

            <v-divider class="my-2"></v-divider>
          </v-card>
        </v-col>
      </v-row>
    </v-col>

    <v-col cols="12" md="12" class="message">
      <v-row no-gutters>
        <v-col cols="6" class="text-center">
          <v-btn
            block
            size="large"
            class="rounded-0"
            @click="onTaskClick"
            :color="selectedAction === 'TASK' ? 'primary' : 'grey-lighten-2'"
          >
            Task
          </v-btn>
        </v-col>
        <v-col cols="6" class="text-center">
          <v-btn
            block
            size="large"
            class="rounded-0"
            @click="onOwnClick"
            :color="selectedAction === 'OWN' ? 'primary' : 'grey-lighten-2'"
          >
            Own
          </v-btn>
        </v-col>
      </v-row>
    </v-col>

    <v-col>
      <v-bottom-sheet v-model="dialogComment" fullscreen scrollable>
        <v-sheet class="information-window-v-sheet colorGrey">
          <commentDialog @closeDialog="closeCommentDialog" :taskId="taskId" />
        </v-sheet>
      </v-bottom-sheet>
    </v-col>
    <v-col>
      <v-bottom-sheet v-model="dialogRating" fullscreen scrollable>
        <v-sheet class="information-window-v-sheet colorGrey">
          <ratingDialog @closeDialog="closeRatingDialog" :taskId="taskId" />
        </v-sheet>
      </v-bottom-sheet>
    </v-col>
    <v-col>
      <v-bottom-sheet v-model="dialogPhoto" fullscreen scrollable>
        <v-sheet class="information-window-v-sheet colorGrey">
          <photoDialog @closeDialog="closePhotoDialog" :taskId="taskId" />
        </v-sheet>
      </v-bottom-sheet>
    </v-col>
  </v-row>
</template>

<script>
import userService from "../service/UserAccountService";
import taskService from "../service/TaskService";
import commentDialog from "@/components/CommentDialog.vue";
import ratingDialog from "@/components/RatingDialog.vue";
import photoDialog from "@/components/PhotoDialog.vue";

export default {
  data: () => ({
    userList: [],
    userAccountDto: {},
    statusList: ["ALL", "PENDING", "INPROGRESS", "DONE"],
    selectedStatus: "ALL",
    selectedAction: "OWN",
    ratingList: [],
    taskList: [],
    dialogComment: false,
    taskId: 0,
    dialogRating: false,
    dialogPhoto: false,
  }),
  mounted: function () {
    this.getUserList();
    this.getTaskListByOwn();
  },
  methods: {
    getUserList() {
      userService
        .getUserListByRole(
          this.loginUser?.userId,
          this.loginUser?.branchId,
          this.loginUser?.role
        )
        .then((response) => {
          this.userList.splice(0);
          this.userList.push(...response);
          this.userAccountDto = this.userList[0];
          if (this.selectedAction == "TASK") {
            this.getTaskListByTask();
          }
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getTaskListByOwn() {
      taskService
        .getTaskListByOwn(this.loginUser?.userId, this.selectedStatus)
        .then((response) => {
          this.taskList.splice(0);
          this.taskList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getTaskListByTask() {
      taskService
        .getTaskListByTask(
          this.loginUser?.userId,
          this.userAccountDto?.userAccountId,
          this.selectedStatus
        )
        .then((response) => {
          this.taskList.splice(0);
          this.taskList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    onTaskClick() {
      this.selectedAction = "TASK";
      this.taskList = [];
      this.getTaskListByTask();
    },
    onOwnClick() {
      this.selectedAction = "OWN";
      this.getTaskListByOwn();
    },
    updateTaskStatus(task, status) {
      const taskDto = {
        taskId: task.taskId,
        status: status,
      };

      taskService
        .updateTaskStatus(taskDto)
        .then((response) => {
          if (this.selectedAction == "OWN") {
            this.getTaskListByOwn();
          } else {
            this.getTaskListByTask();
          }
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickComment(item) {
      this.dialogComment = true;
      this.taskId = item.taskId;
    },
    closeCommentDialog() {
      this.dialogComment = false;
      if (this.selectedAction == "OWN") {
        this.getTaskListByOwn();
      } else {
        this.getTaskListByTask();
      }
    },
    clickRating(item) {
      this.dialogRating = true;
      this.taskId = item.taskId;
    },
    closeRatingDialog() {
      this.dialogRating = false;
      if (this.selectedAction == "OWN") {
        this.getTaskListByOwn();
      } else {
        this.getTaskListByTask();
      }
    },
    clickPhoto(item) {
      this.dialogPhoto = true;
      this.taskId = item.taskId;
    },
    closePhotoDialog() {
      this.dialogPhoto = false;
      if (this.selectedAction == "OWN") {
        this.getTaskListByOwn();
      } else {
        this.getTaskListByTask();
      }
    },
  },
  computed: {
    loginUser() {
      const user = JSON.parse(localStorage.getItem("loginUser"));
      return user ? user : {};
    },
    isCurrentUserSame() {
      return this.loginUser?.userId === this.userAccountDto?.userAccountId;
    },
  },
  watch: {
    selectedStatus(newVal) {
      if (newVal) {
        this.selectedAction == "OWN"
          ? this.getTaskListByOwn()
          : this.getTaskListByTask();
      }
    },
  },
  components: {
    commentDialog,
    ratingDialog,
    photoDialog,
  },
};
</script>

<style scoped>
.message {
  position: absolute !important;
  left: 0 !important;
  right: 0 !important;
  bottom: 0 !important;
  background: #fff !important;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04) !important;
}

.status-btn {
  width: 100%;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.3px;
  border-radius: 30px;
  transition: all 0.2s ease-in-out;
}

.status-btn:hover {
  transform: scale(1.05);
}

.v-row[dense] {
  row-gap: 12px !important;
  column-gap: 12px !important;
}

.v-col {
  scroll-behavior: smooth;
}
</style>
