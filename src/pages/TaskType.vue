<template>
  <v-row no-gutters>
    <v-col cols="12" md="8" sm="12" class="mt-1">
      <v-table fixed-header height="91vh" density="compact">
        <template v-slot:default>
          <thead>
            <tr>
              <th class="text-center white--text bg-primary">No.</th>

              <th class="text-center white--text bg-primary">
                Group Task Name
              </th>
              <th class="text-center white--text bg-primary">Task Type Name</th>
              <th class="text-center white--text bg-primary">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(item, index) in taskTypeList"
              :key="index"
              @click="selectedOne = item"
              :style="{
                backgroundColor:
                  item.taskTypeId == selectedOne.taskTypeId
                    ? '#def3ff'
                    : 'transparent',
              }"
            >
              <td class="text-center">{{ index + 1 }}</td>
              <td class="text-center">
                {{ item.groupTaskDto?.groupTaskName }}
              </td>
              <td class="text-center">{{ item?.name }}</td>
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
                    v-model="taskTypeDto.groupTaskDto"
                    item-text="groupTaskName"
                    item-title="groupTaskName"
                    :items="groupTaskList"
                    label="Group Task Name"
                    name="groupTaskName"
                    return-object
                    density="compact"
                    variant="outlined"
                    filled
                  >
                  </v-autocomplete>
                </v-col>
                <v-col cols="12" md="12">
                  <v-text-field
                    v-model="taskTypeDto.name"
                    label="Task Type Name"
                    density="compact"
                    variant="outlined"
                    clearable
                    :rules="[(v) => !!v || 'Task Type Name is required']"
                  />
                </v-col>

                <v-col cols="12" md="12" class="text-right pb-2">
                  <v-btn
                    class="bg-primary mt-2"
                    :disabled="!isFormValid"
                    @click="saveTaskType"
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
            Are you sure to delete({{ selectedOne?.name }})?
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
import taskTypeService from "../service/TaskTypeService";
export default {
  data: () => ({
    saveOrUpdate: "SAVE",
    selectedOne: {},
    taskTypeDto: {},
    groupTaskList: [],
    taskTypeList: [],
    dialogDelete: false,
  }),
  props: {},
  mounted: function () {
    this.getGroupTaskList();
    this.getTaskTypeList();
  },
  methods: {
    getGroupTaskList() {
      grouptaskService
        .getGroupTaskList()
        .then((response) => {
          this.groupTaskList.splice(0);
          this.groupTaskList.push(...response);
          this.taskTypeDto.groupTaskDto = this.groupTaskList[0];
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    getTaskTypeList() {
      taskTypeService
        .getTaskTypeList()
        .then((response) => {
          this.taskTypeList.splice(0);
          this.taskTypeList.push(...response);
        })
        .catch((error) => {
          this.$swal("Fail!", error.response.data.message, "error");
        });
    },
    saveTaskType() {
      if (!this.taskTypeDto.name) {
        return;
      }
      if (this.saveOrUpdate === "SAVE") {
        taskTypeService
          .addTaskType(this.taskTypeDto)
          .then((response) => {
            this.getTaskTypeList();
            this.taskTypeDto = {};
            this.taskTypeDto.groupTaskDto = this.groupTaskList[0];
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      } else {
        taskTypeService
          .updateTaskType(this.taskTypeDto)
          .then((response) => {
            this.getTaskTypeList();
            this.taskTypeDto = {};
            this.saveOrUpdate = "SAVE";
            this.taskTypeDto.groupTaskDto = this.groupTaskList[0];
          })
          .catch((error) => {
            this.$swal("Fail!", error.response.data.message, "error");
          });
      }
    },
    clickEdit(item) {
      this.selectedOne = item;
      this.taskTypeDto = { ...item };
      this.saveOrUpdate = "UPDATE";
    },
    clickDelete(item) {
      this.selectedOne = item;
      this.dialogDelete = true;
    },
    clickDeleteDialog() {
      taskTypeService
        .deleteTaskType(this.selectedOne.taskTypeId)
        .then(() => {
          this.dialogDelete = false;
          this.getTaskTypeList();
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
      return !!this.taskTypeDto.name;
    },
  },
};
</script>
<style scoped></style>
