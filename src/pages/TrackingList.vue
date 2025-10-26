<template>
  <v-row no-gutters>
    <v-col cols="12" md="12" sm="12" class="pt-3">
      <v-row no-gutters>
        <v-col cols="6" md="1" class="pl-2">
          <v-menu
            v-model="fromMenu"
            full-width
            max-width="290px"
            min-width="290px"
            v-bind:close-on-content-click="false"
          >
            <template v-slot:activator="{ props }">
              <v-text-field
                v-model="fromDate"
                density="compact"
                variant="outlined"
                label="From Date"
                readonly
                v-bind="props"
              ></v-text-field>
            </template>
            <v-date-picker
              v-model="fromPicker"
              color="primary"
              hide-header
            ></v-date-picker>
          </v-menu>
        </v-col>
        <v-col cols="6" md="1" class="pl-2">
          <v-menu
            v-model="toMenu"
            full-width
            max-width="290px"
            min-width="290px"
            v-bind:close-on-content-click="false"
          >
            <template v-slot:activator="{ props }">
              <v-text-field
                v-model="toDate"
                density="compact"
                variant="outlined"
                label="To Date"
                readonly
                v-bind="props"
              ></v-text-field>
            </template>
            <v-date-picker
              v-model="toPicker"
              color="primary"
              hide-header
            ></v-date-picker>
          </v-menu>
        </v-col>
        <v-col cols="6" md="2" class="pl-2">
          <v-autocomplete
            v-model="groupTaskDto"
            :items="groupTaskList"
            item-title="groupTaskName"
            label="Group Task"
            density="compact"
            filled
            return-object
            variant="outlined"
            @update:modelValue="getTaskListByGroupTask"
          ></v-autocomplete>
        </v-col>

        <v-col cols="6" md="2" class="pl-2">
          <v-autocomplete
            v-model="taskTypeDto"
            :items="taskTypeList"
            item-text="name"
            item-title="name"
            label="Task Type"
            return-object
            density="compact"
            filled
            variant="outlined"
          ></v-autocomplete>
        </v-col>
        <v-col cols="6" md="2" class="pl-2">
          <v-autocomplete
            v-model="userType"
            :items="userTypeList"
            item-title="userType"
            label="User Type"
            density="compact"
            filled
            variant="outlined"
            @update:modelValue="getUserListByType"
          ></v-autocomplete>
        </v-col>

        <v-col cols="6" md="2" class="pl-2">
          <v-autocomplete
            v-model="userAccountDto"
            :items="userList"
            item-text="profileName"
            item-title="profileName"
            label="User Name"
            return-object
            density="compact"
            filled
            variant="outlined"
          ></v-autocomplete>
        </v-col>

        <v-col cols="2" md="1" class="pl-2">
          <v-btn
            density="compact"
            size="large"
            icon
            fab
            class="bg-primary ml-2"
            @click="getTrackingList()"
          >
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
      </v-row>
    </v-col>
    <v-col cols="12" md="12" sm="12" class="mt-1">
      <v-table fixed-header height="80vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>
              <th class="text-center white--text bg-primary">Date</th>
              <th class="text-center white--text bg-primary">Assign By</th>
              <th class="text-center white--text bg-primary">Group Task</th>
              <th class="text-center white--text bg-primary">Task Type</th>
              <th class="text-center white--text bg-primary">Time</th>
              <th class="text-center white--text bg-primary">Priority</th>
              <th class="text-center white--text bg-primary">Remark</th>
              <th class="text-center white--text bg-primary">Start Time</th>
              <th class="text-center white--text bg-primary">End Time</th>
              <th class="text-center white--text bg-primary">During Minute</th>
              <th class="text-center white--text bg-primary">
                Different Minute
              </th>
              <th class="text-center white--text bg-primary">Photo Count</th>
              <th class="text-center white--text bg-primary">Comment Count</th>
              <th class="text-center white--text bg-primary">Rating Count</th>
              <th class="text-center white--text bg-primary">Created By</th>
              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in taskList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.taskId == selectedOne.taskId ? '#def3ff' : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">
                {{ item?.assignDate }}
              </td>
              <td class="text-center">{{ item?.assignBy?.profileName }}</td>
              <td class="text-start">
                {{ item.groupTaskDto?.groupTaskName }}
              </td>
              <td class="text-start">{{ item.taskTypeDto?.name }}</td>
              <td class="text-center">{{ item?.taskDuring }}</td>
              <td class="text-start">{{ item?.priority }}</td>
              <td class="text-start">{{ item?.remark }}</td>
              <td class="text-center">{{ item?.startTime }}</td>
              <td class="text-center">{{ item?.endTime }}</td>
              <td class="text-center">{{ item?.during }}</td>
              <td class="text-center">{{ item?.differenceDuring }}</td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickPhoto(item)"
                  color="primary"
                >
                  <p>{{ item?.photoCount }}</p></v-btn
                >
              </td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickComment(item)"
                  color="primary"
                >
                  <p>{{ item?.commentCount }}</p></v-btn
                >
              </td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickRating(item)"
                  color="primary"
                >
                  <p>{{ item?.ratingCount }}</p></v-btn
                >
              </td>
              <td class="text-start">
                {{ item.userAccountDto?.profileName }}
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
                  <v-icon size="small">mdi-delete</v-icon></v-btn
                >
              </td>
            </tr>
            <v-divider />
          </tbody>
        </template>
      </v-table>
    </v-col>

    <v-col>
      <v-bottom-sheet v-model="dialogPhoto" fullscreen scrollable>
        <v-sheet class="information-window-v-sheet colorGrey">
          <photoDialog @closeDialog="closePhotoDialog" :taskId="taskId" />
        </v-sheet>
      </v-bottom-sheet>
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
      <v-dialog v-model="dialogDelete" width="500">
        <v-card>
          <v-card-title class="text-h5 white--text bg-red">
            Delete
          </v-card-title>

          <v-card-text class="text-h6">
            Are you sure to delete({{ selectedOne.taskTypeDto?.name }})?
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn class="black" text @click="dialogDelete = false">
              CANCEL
            </v-btn>
            <v-btn dark class="bg-red" text @click="clickDeleteDialog">
              DELETE
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>
<script>
import taskService from "../service/TaskService";
import groupTaskService from "../service/GroupTaskService";
import taskTypeService from "../service/TaskTypeService";
import userService from "../service/UserAccountService";
import photoDialog from "@/components/PhotoDialog.vue";
import commentDialog from "@/components/CommentDialog.vue";
import ratingDialog from "@/components/RatingDialog.vue";

import { format } from "date-fns";
export default {
  data: () => ({
    selectedOne: {},
    fromPicker: new Date(),
    fromMenu: false,
    toPicker: new Date(),
    toMenu: false,
    fromDate: "",
    toDate: "",

    groupTaskDto: {},
    groupTaskList: [],
    taskTypeList: [],
    taskTypeDto: {},
    assignBy: {},
    taskList: [],
    dialogDetail: false,
    userTaskListDetail: [],
    status: "",
    userTypeList: ["ADMIN", "MANAGER", "LEADER", "STAFF"],
    userType: "ADMIN",
    userList: [],
    userAccountDto: {},
    dialogPhoto: false,
    taskId: 0,
    dialogComment: false,
    dialogRating: false,
    dialogDelete: false,
  }),
  props: {},
  mounted: function () {
    this.fromDate = format(this.fromPicker, "dd-MM-yyyy");
    this.toDate = format(this.toPicker, "dd-MM-yyyy");
    this.getGroupTaskList();
    this.getUserListByType();
  },
  methods: {
    getGroupTaskList() {
      groupTaskService
        .getGroupTaskList()
        .then((response) => {
          this.groupTaskList.splice(0);
          this.groupTaskList = [...response];
          this.groupTaskDto = this.groupTaskList[0];
          this.getTaskListByGroupTask();
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    getTaskListByGroupTask() {
      taskTypeService
        .getTaskTypeListByGroupTask(this.groupTaskDto?.groupTaskId)
        .then((response) => {
          this.taskTypeList.splice(0, this.taskTypeList.length);
          this.taskTypeList.push(...response);
          this.taskTypeDto = this.taskTypeList[0];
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
        .getUserByRole(this.userType, 0)
        .then((response) => {
          this.userList.splice(0);
          this.userList = [...response];
          this.userAccountDto = this.userList[0];
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    getTrackingList() {
      taskService
        .getTrackingList(
          this.fromDate,
          this.toDate,
          this.taskTypeDto?.taskTypeId,
          this.userAccountDto?.userAccountId
        )
        .then((response) => {
          this.taskList.splice(0);
          this.taskList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickPhoto(item) {
      this.dialogPhoto = true;
      this.taskId = item.taskId;
    },
    closePhotoDialog() {
      this.dialogPhoto = false;
      this.getTrackingList();
    },
    clickComment(item) {
      this.dialogComment = true;
      this.taskId = item.taskId;
    },
    closeCommentDialog() {
      this.dialogComment = false;
      this.getTrackingList();
    },
    clickRating(item) {
      this.dialogRating = true;
      this.taskId = item.taskId;
    },
    closeRatingDialog() {
      this.dialogRating = false;
      this.getTrackingList();
    },
    clickDelete(item) {
      this.selectedOne = item;
      this.dialogDelete = true;
    },
    clickDeleteDialog() {
      taskService
        .deleteTask(this.selectedOne.taskId)
        .then((response) => {
          this.dialogDelete = false;
          this.getTrackingList();
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
  },
  watch: {
    fromPicker() {
      this.fromMenu = false;
      this.fromDate = format(this.fromPicker, "dd-MM-yyyy");
    },

    toPicker() {
      this.toMenu = false;
      this.toDate = format(this.toPicker, "dd-MM-yyyy");
    },
  },
  components: { photoDialog, commentDialog, ratingDialog },
};
</script>
<style scoped></style>
