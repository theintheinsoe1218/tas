<template>
  <v-row no-gutters>
    <v-col cols="12" md="12" sm="12" class="pt-3">
      <v-row no-gutters>
        <v-col cols="6" md="2" class="pl-2">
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
        <v-col cols="6" md="2" class="pl-2">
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
        <v-col cols="5" md="2" class="pl-2">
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

        <v-col cols="5" md="2" class="pl-2">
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

        <v-col cols="2" md="1" class="pl-2">
          <v-btn
            density="compact"
            size="large"
            icon
            fab
            class="bg-primary ml-2"
            @click="getTaskTypeList()"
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
              <th class="text-center white--text bg-primary">Task Type</th>
              <th class="text-center white--text bg-primary">User Name</th>
              <th class="text-center white--text bg-primary">All</th>
              <th class="text-center white--text bg-primary">Pending</th>
              <th class="text-center white--text bg-primary">In Progress</th>
              <th class="text-center white--text bg-primary">Done</th>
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
              <td class="text-center">{{ item?.taskTypeDto?.name }}</td>
              <td class="text-center">{{ item?.assignByName }}</td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickDetail(item, (status = 'ALL'))"
                  color="primary"
                >
                  <p>{{ item?.totalCount }}</p></v-btn
                >
              </td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickDetail(item, (status = 'PENDING'))"
                  color="primary"
                >
                  <p>{{ item?.pendingCount }}</p></v-btn
                >
              </td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickDetail(item, (status = 'INPROGRESS'))"
                  color="primary"
                >
                  <p>{{ item?.inProgressCount }}</p></v-btn
                >
              </td>
              <td class="text-center">
                <v-btn
                  density="comfortable"
                  icon
                  fab
                  @click="clickDetail(item, (status = 'DONE'))"
                  color="primary"
                >
                  <p>{{ item?.doneCount }}</p></v-btn
                >
              </td>
            </tr>
            <v-divider />
          </tbody>
        </template>
      </v-table>
    </v-col>
    <v-col>
      <v-bottom-sheet v-model="dialogDetail" fullscreen scrollable>
        <v-sheet class="information-window-v-sheet colorGrey">
          <taskTypeListDialog
            @closeDialog="dialogDetail = false"
            :detailData="detailData"
            :status="status"
          />
        </v-sheet>
      </v-bottom-sheet>
    </v-col>
  </v-row>
</template>
<script>
import taskService from "../service/TaskService";
import groupTaskService from "../service/GroupTaskService";
import taskTypeService from "../service/TaskTypeService";
import taskTypeListDialog from "@/components/TaskTypeListDialog.vue";
import { format } from "date-fns";
export default {
  data: () => ({
    saveOrUpdate: "SAVE",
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

    detailData: {},
  }),
  props: {},
  mounted: function () {
    this.fromDate = format(this.fromPicker, "dd-MM-yyyy");
    this.toDate = format(this.toPicker, "dd-MM-yyyy");
    this.getGroupTaskList();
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
    getTaskTypeList() {
      taskService
        .getTaskTypeList(
          this.fromDate,
          this.toDate,
          this.taskTypeDto?.taskTypeId
        )
        .then((response) => {
          this.taskList.splice(0);
          this.taskList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickDetail(item, status) {
      this.detailData = {
        assignDate: item.assignDate,
        status: status,
        taskTypeId: item.taskTypeDto.taskTypeId,
      };

      this.dialogDetail = true;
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
  components: { taskTypeListDialog },
};
</script>
<style scoped></style>
