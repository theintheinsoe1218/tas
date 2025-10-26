<template>
  <v-row no-gutters>
    <v-col cols="12" md="12" sm="12" class="pt-3">
      <v-row no-gutters>
        <v-col cols="6" md="1" class="pl-2">
          <v-select
            v-model="selectedMonth"
            :items="monthList"
            label="Month"
            density="compact"
            variant="outlined"
          ></v-select>
        </v-col>

        <v-col cols="6" md="1" class="pl-2">
          <v-select
            v-model="selectedYear"
            :items="yearList"
            label="Year"
            density="compact"
            variant="outlined"
          ></v-select>
        </v-col>

        <v-col cols="2" md="1" class="pl-2">
          <v-btn
            density="compact"
            size="large"
            icon
            fab
            class="bg-primary ml-2"
            @click="getReport"
          >
            <v-icon>mdi-magnify</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <v-row no-gutters class="d-flex flex-wrap align-stretch">
        <!-- <v-col
          v-for="(item, index) in reportList"
          :key="index"
          cols="6"
          md="2"
          class="pb-2 pl-2"
        >
          <v-card class="pa-3" variant="outlined">
            <div class="text-caption text-grey-darken-1">Date</div>
            <div class="text-body-1 font-weight-medium">
              {{ item?.assignDate }}
            </div>

            <div class="text-caption text-grey-darken-1 mt-2">Groups</div>
            <div class="text-body-2 font-weight-medium">
              {{ item?.groupTaskName }}
            </div>

            <div class="text-caption text-grey-darken-1 mt-2">TaskType</div>
            <div class="pl-2">
              <v-btn
                density="comfortable"
                icon
                fab
                @click="clickRating(item)"
                color="primary"
              >
                <p>{{ item?.taskTypeCount }}</p></v-btn
              >
            </div>

            <div class="text-caption text-grey-darken-1 mt-2">Comments</div>
            <div class="pl-2">
              <v-btn
                density="comfortable"
                icon
                fab
                @click="clickRating(item)"
                color="primary"
              >
                <p>{{ item?.commentCount }}</p></v-btn
              >
            </div>

            <div class="text-caption text-grey-darken-1 mt-2">Ratings</div>
            <div class="pl-2">
              <v-btn
                density="comfortable"
                icon
                fab
                @click="clickRating(item)"
                color="primary"
              >
                <p>{{ item?.ratingCount }}</p></v-btn
              >
            </div>
          </v-card>
        </v-col> -->

        <v-col
          v-for="(item, index) in reportList"
          :key="index"
          cols="6"
          md="2"
          class="pb-2 pl-2"
        >
          <v-card
            class="pa-3"
            variant="outlined"
            style="
              height: 250px;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
            "
          >
            <v-row no-gutters class="mb-1">
              <v-col cols="6">
                <span class="text-caption text-grey-darken-1">Date</span>
              </v-col>
              <v-col cols="6">
                <span class="text-body-2 font-weight-medium">{{
                  item?.assignDate
                }}</span>
              </v-col>
            </v-row>

            <v-row no-gutters class="mt-1">
              <v-col cols="6">
                <span class="text-caption text-grey-darken-1">Groups</span>
              </v-col>
              <v-col cols="6">
                <span
                  class="text-body-2 font-weight-medium"
                  style="word-break: break-word"
                >
                  {{ item?.groupTaskName }}
                </span>
              </v-col>
            </v-row>

            <v-row no-gutters class="mt-1">
              <v-col cols="6">
                <span class="text-caption text-grey-darken-1">Task Type</span>
              </v-col>
              <v-col cols="6" class="text-center">
                <v-btn
                  density="comfortable"
                  size="small"
                  icon
                  fab
                  color="primary"
                  variant="elevated"
                  class="text-white font-weight-bold"
                  @click="clickDetail(item, (status = 'ALL'))"
                >
                  {{ item?.taskTypeCount }}
                </v-btn>
              </v-col>
            </v-row>

            <v-row no-gutters class="mt-1">
              <v-col cols="6">
                <span class="text-caption text-grey-darken-1">Comments</span>
              </v-col>
              <v-col cols="6" class="text-center">
                <v-btn
                  density="comfortable"
                  size="small"
                  icon
                  fab
                  color="primary"
                  variant="elevated"
                  class="text-white font-weight-bold"
                  readonly
                >
                  {{ item?.commentCount }}
                </v-btn>
              </v-col>
            </v-row>

            <v-row no-gutters class="mt-1">
              <v-col cols="6">
                <span class="text-caption text-grey-darken-1">Ratings</span>
              </v-col>
              <v-col cols="6" class="text-center">
                <v-btn
                  density="comfortable"
                  size="small"
                  icon
                  fab
                  color="primary"
                  variant="elevated"
                  class="text-white font-weight-bold"
                  readonly
                >
                  {{ item?.ratingCount }}
                </v-btn>
              </v-col>
            </v-row>
          </v-card>
        </v-col>
      </v-row>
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
import userTaskListDialog from "@/components/UserTaskListDialog.vue";
import reportService from "../service/ReportService";

export default {
  data: () => ({
    selectedMonth: "",
    selectedYear: "",
    reportList: [],
    taskSummaryList: [
      {
        date: "2025-10-23",
        groupTaskNames: ["Frontend", "Backend"],
        taskTypeCount: 12,
        commentCount: 8,
        ratingCount: 5,
      },
      {
        date: "2025-10-22",
        groupTaskNames: ["Design"],
        taskTypeCount: 9,
        commentCount: 4,
        ratingCount: 3,
      },
    ],
    dialogDetail: false,
    detailData: {},
    status: "",
  }),

  mounted() {
    this.selectedMonth = this.currentMonth;
    this.selectedYear = this.currentYear;
    // this.getReport();
  },
  methods: {
    getReport() {
      reportService
        .getMontlyTaskReport(
          this.fromDate,
          this.fromDate,
          this.loginUser.userId
        )
        .then((response) => {
          this.reportList.splice(0);
          this.reportList.push(...response);
        })
        .catch((error) => {
          this.$swal(
            "Fail!",
            error.response?.data?.message || error.message,
            "error"
          );
        });
    },

    clickDetail(item, status) {
      this.detailData = {
        assignDate: item.assignDate,
        status: status,
        userAccountId: item.assignBy,
      };

      this.dialogDetail = true;
    },
  },
  computed: {
    loginUser() {
      const user = JSON.parse(localStorage.getItem("loginUser"));
      return user ? user : {};
    },
    currentYear() {
      return new Date().getFullYear();
    },
    currentMonth() {
      return String(new Date().getMonth() + 1).padStart(2, "0");
    },

    monthList() {
      return Array.from({ length: 12 }, (_, i) => ({
        title: String(i + 1).padStart(2, "0"),
        value: String(i + 1).padStart(2, "0"),
      }));
    },

    yearList() {
      return Array.from({ length: this.currentYear - 2020 + 1 }, (_, i) => ({
        title: String(2020 + i),
        value: String(2020 + i),
      }));
    },
    fromDate() {
      return `${this.selectedMonth}-${this.selectedYear}`;
    },
  },
  components: { userTaskListDialog },
};
</script>

<style scoped></style>
