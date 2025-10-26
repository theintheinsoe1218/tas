<template>
  <v-row no-gutters>
    <v-col cols="12" md="8" sm="12" class="mt-1">
      <v-table fixed-header height="91vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>
              <th class="text-center white--text bg-primary">Branch Name</th>
              <th class="text-center white--text bg-primary">
                Group Task Name
              </th>
              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in groupTaskList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.groupTaskId == selectedOne.groupTaskId
                    ? '#def3ff'
                    : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">{{ item.branchDto?.branchName }}</td>
              <td class="text-center">{{ item?.groupTaskName }}</td>
              <td class="text-center">
                <v-btn
                  class="ml-1"
                  small
                  icon
                  color="green"
                  @click="clickEdit(item)"
                  density="compact"
                >
                  <v-icon size="small">mdi-pencil</v-icon></v-btn
                >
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
    <v-col cols="12" md="4" sm="12" class="d-flex align-center justify-center">
      <v-row class="align-center" no-gutters>
        <v-col class="pa-2">
          <v-card variant="outlined" class="pl-2 pr-2">
            <v-form class="pt-2">
              <v-row no-gutters>
                <v-col cols="12" md="12" class="pt-2">
                  <v-autocomplete
                    v-model="groupTaskDto.branchDto"
                    item-text="branchName"
                    item-title="branchName"
                    :items="branchList"
                    label="Branch Name"
                    name="branchName"
                    return-object
                    density="compact"
                    variant="outlined"
                    filled
                  >
                  </v-autocomplete>
                </v-col>
                <v-col cols="12" md="12">
                  <v-text-field
                    v-model="groupTaskDto.groupTaskName"
                    label="Group Task Name"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Group Task Name is required']"
                  />
                </v-col>

                <v-col cols="12" md="12" class="text-right pb-2">
                  <v-btn
                    class="bg-primary mt-2"
                    :disabled="!isFormValid"
                    @click="saveGroupTask"
                  >
                    {{ saveOrUpdate }}</v-btn
                  >
                </v-col>
              </v-row>
            </v-form>
          </v-card>
        </v-col>
      </v-row>
    </v-col>
    <v-col>
      <v-dialog v-model="dialogDelete" width="500">
        <v-card>
          <v-card-title class="text-h5 white--text bg-red">
            Delete
          </v-card-title>

          <v-card-text class="text-h6">
            Are you sure to delete({{ selectedOne?.groupTaskName }})?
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
import grouptaskService from "../service/GroupTaskService";
import branchService from "../service/BranchService";

export default {
  data: () => ({
    saveOrUpdate: "SAVE",
    selectedOne: {},
    groupTaskDto: {},
    groupTaskList: [],
    branchList: [],
    dialogDelete: false,
  }),
  props: {},
  mounted: function () {
    this.getBranchList();
    this.getGroupTaskList();
  },
  methods: {
    getBranchList() {
      branchService
        .getBranchList()
        .then((response) => {
          this.branchList.splice(0);
          this.branchList.push(...response);
          this.groupTaskDto.branchDto = this.branchList[0];
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getGroupTaskList() {
      grouptaskService
        .getGroupTaskList()
        .then((response) => {
          this.groupTaskList.splice(0);
          this.groupTaskList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    saveGroupTask() {
      if (this.saveOrUpdate === "SAVE") {
        grouptaskService
          .addGroupTask(this.groupTaskDto)
          .then((response) => {
            this.getGroupTaskList();
            this.groupTaskDto = {};
            this.groupTaskDto.branchDto = this.branchList[0];
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      } else {
        grouptaskService
          .updateGroupTask(this.groupTaskDto)
          .then((response) => {
            this.getGroupTaskList();
            this.groupTaskDto = {};
            this.groupTaskDto.branchDto = this.branchList[0];
            this.saveOrUpdate = "SAVE";
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },
    clickEdit(item) {
      this.selectedOne = item;
      this.groupTaskDto = { ...item };
      this.saveOrUpdate = "UPDATE";
    },
    clickDelete(item) {
      this.selectedOne = item;
      this.dialogDelete = true;
    },
    clickDeleteDialog() {
      grouptaskService
        .deleteGroupTask(this.selectedOne.groupTaskId)
        .then(() => {
          this.dialogDelete = false;
          this.getGroupTaskList();
          this.selectedOne = {};
        })
        .catch((error) => {
          this.dialogDelete = false;
          this.$swal(
            "Fail!",
            error.response?.data?.message || "Delete Error!",
            "error"
          );
        });
    },
  },
  watch: {},
  components: {},
  computed: {
    isFormValid() {
      return (
        !!this.groupTaskDto.branchDto &&
        !!this.groupTaskDto.groupTaskName &&
        !!this.groupTaskDto.groupTaskName
      );
    },
  },
};
</script>

<style scoped></style>
