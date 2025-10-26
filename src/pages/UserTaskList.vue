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

        <v-col cols="5" md="2" class="pl-2">
          <v-autocomplete
            v-model="assignBy"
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
            @click="getUserTaskList()"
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
              <th class="text-center white--text bg-primary">User Name</th>
              <th class="text-center white--text bg-primary">Group Task</th>
              <th class="text-center white--text bg-primary">All</th>
              <th class="text-center white--text bg-primary">Pending</th>
              <th class="text-center white--text bg-primary">In Progress</th>
              <th class="text-center white--text bg-primary">Done</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in userTaskList"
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
              <td class="text-center">{{ item?.groupTaskName }}</td>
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
          <userTaskListDialog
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
import userService from "../service/UserAccountService";
import taskService from "../service/TaskService";
import userTaskListDialog from "@/components/UserTaskListDialog.vue";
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
    userTypeList: ["ADMIN", "MANAGER", "LEADER", "STAFF"],
    userType: "ADMIN",
    userList: [],
    assignBy: {},
    userTaskList: [],
    dialogDetail: false,
    userTaskListDetail: [],
    status: "",

    detailData: {},
  }),
  props: {},
  mounted: function () {
    this.fromDate = format(this.fromPicker, "dd-MM-yyyy");
    this.toDate = format(this.toPicker, "dd-MM-yyyy");
    this.getUserListByType();
  },
  methods: {
    getUserListByType() {
      userService
        .getUserByRole(this.userType, 0)
        .then((response) => {
          this.userList.splice(0);
          this.userList = [...response];
          this.assignBy = this.userList[0];
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },
    getUserTaskList() {
      taskService
        .getUserTaskList(
          this.fromDate,
          this.toDate,
          this.assignBy?.userAccountId
        )
        .then((response) => {
          this.userTaskList.splice(0);
          this.userTaskList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    clickDetail(item, status) {
      this.detailData = {
        assignDate: item.assignDate,
        status: status,
        userAccountId: item.assignBy.userAccountId,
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
  components: { userTaskListDialog },
};
</script>
<style scoped></style>
