<template>
  <v-row no-gutters>
    <v-col cols="12">
      <v-toolbar dark color="primary " class="pl-2 pr-2" density="compact">
        <v-toolbar-title>Task Type List Detail</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon dark @click="$emit('closeDialog')">
          <v-icon>mdi-close-circle</v-icon>
        </v-btn>
      </v-toolbar>
    </v-col>
    <v-col cols="12" md="12" class="pl-2 pt-1">
      <v-table fixed-header height="90vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>
              <th class="text-center white--text bg-primary">User Name</th>
              <th class="text-center white--text bg-primary">Time</th>
              <th class="text-center white--text bg-primary">Priority</th>
              <th class="text-center white--text bg-primary">Remark</th>
              <th class="text-center white--text bg-primary">Status</th>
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
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in taskTypeListDetail"
              :key="index"
              @click="selectedOne = index"
              :style="{
                backgroundColor:
                  index == selectedOne ? '#def3ff' : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">
                {{ item.assignBy?.userName }}
              </td>
              <td class="text-center">{{ item?.taskDuring }}</td>
              <td class="text-center">{{ item?.priority }}</td>
              <td class="text-center">{{ item?.remark }}</td>
              <td class="text-center">{{ item?.status }}</td>
              <td class="text-center">{{ item?.startTime }}</td>
              <td class="text-center">{{ item?.endTime }}</td>
              <td class="text-center">{{ item?.during }}</td>
              <td class="text-center">
                <span
                  :style="{
                    color:
                      item?.differenceDuring > item?.taskDuring
                        ? 'red'
                        : item?.differenceDuring < item?.taskDuring
                        ? 'green'
                        : 'inherit',
                    fontWeight: 'bold',
                  }"
                >
                  {{ item?.differenceDuring }}
                </span>
              </td>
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
              <td class="text-center">{{ item.userAccountDto?.userName }}</td>
            </tr>
          </tbody>
        </template>
      </v-table>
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
import commentDialog from "@/components/CommentDialog.vue";
import ratingDialog from "@/components/RatingDialog.vue";
import photoDialog from "@/components/PhotoDialog.vue";
import taskService from "../service/TaskService";
export default {
  data: () => ({
    dialogComment: false,
    dialogRating: false,
    dialogPhoto: false,
    selectedOne: -1,
    taskId: 0,
    taskTypeListDetail: [],
  }),
  props: { detailData: Object, status: String },
  mounted: function () {
    this.getTaskTypeListDetail();
  },
  methods: {
    getTaskTypeListDetail() {
      taskService
        .getTaskTypeDetail(
          this.detailData?.assignDate,
          this.detailData?.status,
          this.detailData?.taskTypeId
        )
        .then((response) => {
          this.taskTypeListDetail.splice(0);
          this.taskTypeListDetail.push(...response);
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
      this.getTaskTypeListDetail();
    },
    clickRating(item) {
      this.dialogRating = true;
      this.taskId = item.taskId;
    },
    closeRatingDialog() {
      this.dialogRating = false;
      this.getTaskTypeListDetail();
    },
    clickPhoto(item) {
      console.log("click photo");
      this.dialogPhoto = true;
      this.taskId = item.taskId;
    },
    closePhotoDialog() {
      this.dialogPhoto = false;
      this.getTaskTypeListDetail();
    },
  },
  watch: {},
  computed: {},
  components: { commentDialog, ratingDialog, photoDialog },
};
</script>
<style scoped>
table,
th,
td {
  border: 1px solid rgb(215, 215, 215);
  border-collapse: collapse;
  padding: 0 1px !important;
}

.login-full {
  height: 92vh;
}
.information-window-v-sheet {
  height: 100vh !important;
  overflow-x: scroll;
}
</style>
